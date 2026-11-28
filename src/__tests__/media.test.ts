import sharp from "sharp";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { checkFileForKind } from "@/shared/constants/media";
import { detectType, processImage, checkPdf } from "@/server/media/process";
import { isOwnIncomingPath, mediaPathFromUrl } from "@/server/media/storage";
import { imageChangeField, photoListField, readPhotos } from "@/server/validators/media.schema";
import { isPrivateAddress } from "@/server/media/legacy";
import { newReportSchema } from "@/server/validators/report.schema";

vi.mock("@/lib/logger", () => ({ logger: { warn: vi.fn(), error: vi.fn(), info: vi.fn() } }));

const USER = "aaaaaaaa-0000-4000-8000-000000000001";
const OTHER = "aaaaaaaa-0000-4000-8000-000000000002";
const FILE = "bbbbbbbb-0000-4000-8000-000000000003";

async function photo(width: number, height: number, withGps = false) {
  let image = sharp({
    create: { width, height, channels: 3, background: { r: 200, g: 120, b: 40 } },
  }).jpeg();
  if (withGps) {
    image = image.withExif({
      IFD0: { Make: "TestCamera", Orientation: "6" },
      IFD3: { GPSLatitudeRef: "N", GPSLatitude: "11/1 33/1 0/1" },
    });
  }
  return new Uint8Array(await image.toBuffer());
}

describe("file type detection", () => {
  it("reads the real type from the first bytes", async () => {
    expect(detectType(await photo(10, 10))).toBe("image/jpeg");
    const png = await sharp({ create: { width: 4, height: 4, channels: 4, background: "#fff0" } })
      .png()
      .toBuffer();
    expect(detectType(new Uint8Array(png))).toBe("image/png");
    expect(detectType(new TextEncoder().encode("%PDF-1.7\n"))).toBe("application/pdf");
  });

  it("refuses scripts and SVG whatever they are called", () => {
    expect(detectType(new TextEncoder().encode("<svg onload=alert(1)>"))).toBeNull();
    expect(detectType(new TextEncoder().encode("<html>"))).toBeNull();
    expect(() => checkPdf(new TextEncoder().encode("<html>"))).toThrow(/isn't a PDF/);
  });

  it("checks type and size in the browser before uploading", () => {
    expect(checkFileForKind("member", { type: "image/svg+xml", size: 10 })).toMatch(/JPEG/);
    expect(checkFileForKind("member", { type: "image/jpeg", size: 16 * 1024 * 1024 })).toMatch(
      /under 15 MB/,
    );
    expect(checkFileForKind("report", { type: "image/jpeg", size: 10 })).toMatch(/PDF/);
    expect(checkFileForKind("report", { type: "application/pdf", size: 10 })).toBeNull();
  });
});

describe("image processing", () => {
  it("removes camera and location data and outputs WebP", async () => {
    const input = await photo(1200, 900, true);
    expect((await sharp(input).metadata()).exif).toBeDefined();

    const { buffer } = await processImage(input, "portrait");
    const meta = await sharp(buffer).metadata();
    expect(meta.format).toBe("webp");
    expect(meta.exif).toBeUndefined();
    expect(Buffer.from(buffer).includes(Buffer.from("TestCamera"))).toBe(false);
  });

  it("applies the camera orientation and crops people to a square", async () => {
    // Orientation 6 = rotate 90°: a 1200×900 landscape file shows as 900×1200 portrait.
    const { width, height } = await processImage(await photo(1200, 900, true), "portrait");
    expect([width, height]).toEqual([900, 900]);
  });

  it("keeps the whole logo and limits wide images", async () => {
    const logo = await processImage(await photo(1000, 250), "logo");
    expect([logo.width, logo.height]).toEqual([600, 150]);
    const wide = await processImage(await photo(4000, 2000), "wide");
    expect([wide.width, wide.height]).toEqual([1920, 960]);
  });

  it("never enlarges and refuses tiny images", async () => {
    const small = await processImage(await photo(500, 400), "room");
    expect(small.width).toBe(500);
    await expect(processImage(await photo(100, 100), "portrait")).rejects.toThrow(/too small/);
  });

  it("refuses files that aren't images", async () => {
    await expect(processImage(new TextEncoder().encode("%PDF-1.7"), "wide")).rejects.toThrow(
      /isn't a JPEG/,
    );
  });
});

describe("pending upload paths", () => {
  it("accepts only the person's own upload of the right kind", () => {
    const path = `incoming/member/${USER}/${FILE}`;
    expect(isOwnIncomingPath(path, "member", USER)).toBe(true);
    expect(isOwnIncomingPath(path, "member", OTHER)).toBe(false);
    expect(isOwnIncomingPath(path, "donor", USER)).toBe(false);
    expect(isOwnIncomingPath(`incoming/member/${USER}/../../media/x`, "member", USER)).toBe(false);
    expect(isOwnIncomingPath(path, "member", ".*")).toBe(false);
  });

  it("recognises only our own stored images", () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://proj.supabase.co");
    const ours = `https://proj.supabase.co/storage/v1/object/public/media/member/${FILE}.webp`;
    expect(mediaPathFromUrl(ours)).toBe(`member/${FILE}.webp`);
    expect(mediaPathFromUrl("https://scontent.fbcdn.net/x.jpg")).toBeNull();
    expect(
      mediaPathFromUrl("https://proj.supabase.co/storage/v1/object/public/media/../reports/a.pdf"),
    ).toBeNull();
    vi.unstubAllEnvs();
  });
});

describe("form values", () => {
  it("reads single image changes and blocks saving mid-upload", () => {
    expect(imageChangeField.parse("")).toEqual({ type: "keep" });
    expect(imageChangeField.parse(undefined)).toEqual({ type: "keep" });
    expect(imageChangeField.parse("remove")).toEqual({ type: "remove" });
    expect(imageChangeField.parse(`upload:incoming/donor/${USER}/${FILE}`)).toEqual({
      type: "upload",
      path: `incoming/donor/${USER}/${FILE}`,
    });
    expect(imageChangeField.safeParse("uploading").error?.issues[0].message).toMatch(/Wait/);
    expect(imageChangeField.safeParse("https://evil.example/x.jpg").success).toBe(false);
  });

  it("reads photo lists and enforces the limit", () => {
    const list = photoListField(5);
    const item = { upload: `incoming/member/${USER}/${FILE}`, alt: "Smiling" };
    expect(list.parse(JSON.stringify([item]))).toEqual([item]);
    expect(list.parse(undefined)).toEqual([]);
    expect(list.safeParse(JSON.stringify(Array(6).fill(item))).success).toBe(false);
    expect(list.safeParse(JSON.stringify([{ uploading: true }])).error?.issues[0].message).toMatch(
      /Wait/,
    );
    expect(list.safeParse("not json").success).toBe(false);
  });

  it("reads stored photos defensively", () => {
    expect(readPhotos([{ url: "a" }, { nope: 1 }, null, { url: "b", alt: "x" }])).toEqual([
      { url: "a", alt: "" },
      { url: "b", alt: "x" },
    ]);
    expect(readPhotos("x")).toEqual([]);
  });

  it("requires a finished PDF upload for a new report", () => {
    const base = { title: "Report", year: 2025 };
    expect(newReportSchema.safeParse({ ...base, file: "uploading" }).success).toBe(false);
    expect(
      newReportSchema.parse({ ...base, file: `upload:incoming/report/${USER}/${FILE}` }).file,
    ).toBe(`incoming/report/${USER}/${FILE}`);
    expect(
      newReportSchema.safeParse({ ...base, file: `upload:incoming/member/${USER}/${FILE}` })
        .success,
    ).toBe(false);
  });
});

describe("copying old linked images", () => {
  it.each([
    "127.0.0.1",
    "10.1.2.3",
    "172.20.0.1",
    "192.168.1.1",
    "169.254.169.254",
    "100.64.0.1",
    "::1",
    "fd00::1",
    "fe80::1",
    "::ffff:127.0.0.1",
    "0.0.0.0",
  ])("refuses the internal address %s", (address) => expect(isPrivateAddress(address)).toBe(true));
  it.each(["157.240.1.1", "8.8.8.8", "2a03:2880::1"])("allows the public address %s", (address) =>
    expect(isPrivateAddress(address)).toBe(false),
  );
});

describe("saving photo lists", () => {
  const remove = vi.fn(async () => ({ error: null }));
  const admin = { storage: { from: () => ({ remove }) } } as never;
  beforeEach(() => remove.mockClear());

  it("refuses links that the record didn't already have", async () => {
    const { planPhotos } = await import("@/server/media/apply");
    await expect(
      planPhotos(admin, [{ url: "https://evil.example/a.jpg", alt: "" }], [], "member", USER),
    ).rejects.toThrow(/uploaded, not linked/);
  });

  it("keeps, reorders and drops existing photos, deleting only after saving", async () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://proj.supabase.co");
    const { planPhotos, saveWithMedia } = await import("@/server/media/apply");
    const url = (n: number) =>
      `https://proj.supabase.co/storage/v1/object/public/media/member/${FILE.slice(0, -1)}${n}.webp`;
    const current = [1, 2, 3].map((n) => ({ url: url(n), alt: `p${n}` }));
    const plan = await planPhotos(
      admin,
      [
        { url: url(3), alt: "now first" },
        { url: url(1), alt: "p1" },
      ],
      current,
      "member",
      USER,
    );
    expect(plan.value.map((p) => p.url)).toEqual([url(3), url(1)]);
    expect(remove).not.toHaveBeenCalled();

    await expect(
      saveWithMedia([plan], async () => {
        throw new Error("db down");
      }),
    ).rejects.toThrow("db down");
    expect(remove).not.toHaveBeenCalled(); // nothing new was uploaded, nothing to roll back

    await saveWithMedia([plan], async () => true);
    expect(remove).toHaveBeenCalledWith([`member/${FILE.slice(0, -1)}2.webp`]);
    vi.unstubAllEnvs();
  });
});
