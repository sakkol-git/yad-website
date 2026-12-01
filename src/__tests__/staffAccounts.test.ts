import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/logger", () => ({ logger: { info: vi.fn(), warn: vi.fn(), error: vi.fn() } }));

import { UsersService } from "@/server/services/users.service";
import { addStaffSchema, changeStaffRoleSchema } from "@/server/validators/user.schema";

const A = "admin-a";
const B = "admin-b";
const EMAIL = "person@example.com";
const service = new UsersService();

/** An in-memory stand-in for the parts of the Supabase admin client the service uses. */
function fixture({
  roles = {} as Record<string, string>,
  accounts = [] as { id: string; email: string }[],
  createError = null as null | { code?: string; message: string },
  passwordError = null as null | { message: string },
  roleError = null as null | { message: string },
} = {}) {
  const auth = {
    createUser: vi.fn(async () =>
      createError
        ? { data: { user: null }, error: createError }
        : { data: { user: { id: "new-id" } }, error: null },
    ),
    updateUserById: vi.fn(async () => ({ error: passwordError })),
    deleteUser: vi.fn(async () => ({ error: null })),
    listUsers: vi.fn(async () => ({
      data: {
        users: accounts.map((a) => ({ ...a, created_at: "2026-01-01T00:00:00Z" })),
      },
      error: null,
    })),
  };
  const upsert = vi.fn(async () => ({ error: roleError }));
  const rows = Object.entries(roles).map(([user_id, role]) => ({ user_id, role }));
  const supabase = {
    from: () => ({
      select: () => ({
        in: async (_: string, wanted: string[]) => ({
          data: rows.filter((r) => wanted.includes(r.role)),
          error: null,
        }),
        eq: (column: "user_id" | "role", value: string) => {
          const matches = rows.filter((r) => r[column] === value);
          return Object.assign(Promise.resolve({ data: matches, error: null }), {
            maybeSingle: async () => ({ data: matches[0] ?? null, error: null }),
          });
        },
      }),
      upsert,
    }),
    auth: { admin: auth },
  };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return { supabase: supabase as any, auth, upsert };
}

const exists = { code: "email_exists", message: "User already registered" };

describe("adding staff by email", () => {
  it("creates a confirmed account with no password", async () => {
    const { supabase, auth, upsert } = fixture();
    expect(await service.addStaff(supabase, EMAIL, "manager")).toEqual({
      id: "new-id",
      existingAccount: false,
    });
    expect(auth.createUser).toHaveBeenCalledWith({ email: EMAIL, email_confirm: true });
    expect(upsert).toHaveBeenCalledWith({ user_id: "new-id", role: "manager" });
  });

  it("removes the new account if its role cannot be saved", async () => {
    const { supabase, auth } = fixture({ roleError: { message: "unavailable" } });
    await expect(service.addStaff(supabase, EMAIL, "admin")).rejects.toThrow(/Try again/);
    expect(auth.deleteUser).toHaveBeenCalledWith("new-id");
  });

  it("replaces an older account's password before granting access", async () => {
    const { supabase, auth, upsert } = fixture({
      createError: exists,
      accounts: [{ id: "old-id", email: "Person@Example.com" }],
      roles: { "old-id": "user" },
    });
    expect(await service.addStaff(supabase, EMAIL, "manager")).toEqual({
      id: "old-id",
      existingAccount: true,
    });
    expect(auth.updateUserById).toHaveBeenCalledWith("old-id", {
      password: expect.stringMatching(/^.{40,72}$/),
      email_confirm: true,
    });
    expect(auth.updateUserById.mock.invocationCallOrder[0]).toBeLessThan(
      upsert.mock.invocationCallOrder[0],
    );
    expect(upsert).toHaveBeenCalledWith({ user_id: "old-id", role: "manager" });
    expect(auth.deleteUser).not.toHaveBeenCalled();
  });

  it("grants nothing if the old password cannot be replaced", async () => {
    const { supabase, upsert } = fixture({
      createError: exists,
      accounts: [{ id: "old-id", email: EMAIL }],
      passwordError: { message: "unavailable" },
    });
    await expect(service.addStaff(supabase, EMAIL, "admin")).rejects.toThrow(/Try again/);
    expect(upsert).not.toHaveBeenCalled();
  });

  it("leaves current staff unchanged", async () => {
    const { supabase, auth, upsert } = fixture({
      createError: exists,
      accounts: [{ id: B, email: EMAIL }],
      roles: { [B]: "admin" },
    });
    await expect(service.addStaff(supabase, EMAIL, "manager")).rejects.toThrow(
      /already has access/,
    );
    expect(auth.updateUserById).not.toHaveBeenCalled();
    expect(upsert).not.toHaveBeenCalled();
  });

  it("does not treat other failures as an existing account", async () => {
    const { supabase, auth, upsert } = fixture({ createError: { message: "unavailable" } });
    await expect(service.addStaff(supabase, EMAIL, "admin")).rejects.toThrow(/Try again/);
    expect(auth.listUsers).not.toHaveBeenCalled();
    expect(upsert).not.toHaveBeenCalled();
  });
});

describe("staff list", () => {
  it("shows only accounts with staff access", async () => {
    const { supabase } = fixture({
      accounts: [
        { id: A, email: "a@example.com" },
        { id: B, email: "b@example.com" },
        { id: "removed", email: "c@example.com" },
        { id: "no-role", email: "d@example.com" },
      ],
      roles: { [A]: "admin", [B]: "manager", removed: "user" },
    });
    const result = await service.getStaffAccounts(supabase);
    expect(result.count).toBe(2);
    expect(result.data.map((u) => u.id).sort()).toEqual([A, B]);
  });
});

describe("administrator safeguards", () => {
  const admins = { [A]: "admin", [B]: "admin" };

  it("stops admins removing their own access", async () => {
    const { supabase, upsert } = fixture({ roles: admins });
    await expect(service.removeAccess(supabase, A, A)).rejects.toThrow(/your own/);
    await expect(service.changeStaffRole(supabase, A, A, "manager")).rejects.toThrow(/your own/);
    expect(upsert).not.toHaveBeenCalled();
  });

  it("keeps the last administrator", async () => {
    const { supabase, upsert } = fixture({ roles: { [B]: "admin" } });
    await expect(service.removeAccess(supabase, A, B)).rejects.toThrow(/last administrator/);
    expect(upsert).not.toHaveBeenCalled();
  });

  it("removes access without deleting the account", async () => {
    const { supabase, auth, upsert } = fixture({ roles: admins });
    await service.removeAccess(supabase, A, B);
    expect(upsert).toHaveBeenCalledWith({ user_id: B, role: "user" });
    expect(auth.deleteUser).not.toHaveBeenCalled();
  });

  it("cannot grant access by changing the role of a non-staff account", async () => {
    const { supabase, upsert } = fixture({ roles: { [A]: "admin", old: "user" } });
    await expect(service.changeStaffRole(supabase, A, "old", "admin")).rejects.toThrow(
      /no longer has access/,
    );
    expect(upsert).not.toHaveBeenCalled();
  });
});

describe("staff form validation", () => {
  const input = { email: " Person@Example.com ", confirmEmail: EMAIL, role: "manager" };

  it("normalises the address", () => {
    expect(addStaffSchema.parse(input).email).toBe(EMAIL);
  });

  it("requires the two addresses to match", () => {
    const result = addStaffSchema.safeParse({ ...input, confirmEmail: "persom@example.com" });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0].path).toEqual(["confirmEmail"]);
  });

  it("accepts only staff roles", () => {
    expect(addStaffSchema.safeParse({ ...input, role: "user" }).success).toBe(false);
    expect(
      changeStaffRoleSchema.safeParse({
        userId: "aaaaaaaa-0000-4000-8000-000000000001",
        role: "user",
      }).success,
    ).toBe(false);
  });
});
