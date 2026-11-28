"use client";

import { createMember, updateMember } from "@/server/actions/member.actions";
import { memberDataSchema } from "@/server/validators/member.schema";
import { FormField, FormSection } from "@/shared/components/admin/forms/FormField";
import { StaffFormDialog } from "@/shared/components/admin/forms/StaffFormDialog";
import { useStaffForm } from "@/shared/components/admin/forms/useStaffForm";
import { PhotoListField } from "@/shared/components/admin/forms/MediaFields";
import { PHOTO_LIMITS } from "@/shared/constants/media";
import { FormInput } from "@/shared/components/ui/FormInput";
import { FormSelect } from "@/shared/components/ui/FormSelect";
import { FormTextarea } from "@/shared/components/ui/FormTextarea";

interface Member {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  type: string;
  status: string;
  bio: string | null;
  avatar_url?: string | null;
  photos?: { url: string; alt: string }[] | null;
  role?: string | null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  profile?: any | null;
}

interface MemberFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: "create" | "edit";
  initialData?: Member | null;
}

const LABELS = {
  first_name: "First name",
  last_name: "Last name",
  email: "Email",
  type: "Member type",
  status: "Status",
  role: "Role shown on the card",
  bio: "Short bio",
  biography: "Story in English",
  khmer_biography: "Story in Khmer",
  photos: "Photos",
  quote: "Quote",
  vision: "Vision",
  education: "Education",
  experience: "Experience",
  achievements: "Achievements",
  linkedin: "LinkedIn",
  twitter: "X (Twitter)",
  facebook: "Facebook",
  github: "GitHub",
};

const arrayToCsv = (arr?: string[]) => arr?.join(", ") || "";

export function MemberFormModal({ isOpen, onClose, mode, initialData }: MemberFormModalProps) {
  const editing = mode === "edit" && initialData ? initialData : null;
  const profile = initialData?.profile;
  const form = useStaffForm({
    schema: memberDataSchema,
    successMessage: editing ? "Changes saved" : "Member added",
    onSuccess: onClose,
    onSubmit: (values) =>
      editing
        ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
          updateMember({ id: editing.id, data: values as any })
        : createMember(values),
  });
  const id = form.fieldId;
  const field = (name: keyof typeof LABELS) => ({
    label: LABELS[name],
    htmlFor: id(name),
    error: form.errors[name],
  });
  const url = (name: "linkedin" | "twitter" | "facebook" | "github") => (
    <FormField {...field(name)}>
      <FormInput
        inputSize="md"
        name={name}
        type="url"
        placeholder="https://"
        defaultValue={profile?.socialLinks?.[name] || ""}
      />
    </FormField>
  );

  return (
    <StaffFormDialog
      open={isOpen}
      onClose={onClose}
      size="lg"
      title={editing ? `Edit ${editing.first_name} ${editing.last_name}` : "Add member"}
      submitLabel={editing ? "Save changes" : "Add member"}
      form={form}
      labels={LABELS}
    >
      <FormSection title="Basic details">
        <div className="grid gap-5 md:grid-cols-2">
          <FormField {...field("first_name")} required>
            <FormInput
              inputSize="md"
              name="first_name"
              required
              defaultValue={initialData?.first_name ?? ""}
            />
          </FormField>
          <FormField {...field("last_name")} required>
            <FormInput
              inputSize="md"
              name="last_name"
              required
              defaultValue={initialData?.last_name ?? ""}
            />
          </FormField>
        </div>
        <FormField {...field("email")}>
          <FormInput
            inputSize="md"
            name="email"
            type="email"
            autoComplete="off"
            defaultValue={initialData?.email ?? ""}
          />
        </FormField>
        <div className="grid gap-5 md:grid-cols-2">
          <FormField {...field("type")}>
            <FormSelect inputSize="md" name="type" defaultValue={initialData?.type ?? "Resident"}>
              <option value="Founder">Founder</option>
              <option value="Resident">Resident</option>
              <option value="Alumni">Alumni</option>
            </FormSelect>
          </FormField>
          <FormField {...field("status")}>
            <FormSelect
              inputSize="md"
              name="status"
              defaultValue={initialData?.status ?? "Pending"}
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
              <option value="Pending">Pending</option>
              <option value="Archived">Archived</option>
            </FormSelect>
          </FormField>
        </div>
        <FormField {...field("role")} description="For example: board member, program lead">
          <FormInput inputSize="md" name="role" defaultValue={initialData?.role ?? ""} />
        </FormField>
        <PhotoListField
          name="photos"
          kind="member"
          max={PHOTO_LIMITS.member}
          label={LABELS.photos}
          id={id("photos")}
          error={form.errors.photos}
          description="The first photo is shown on the member card and at the top of the profile. The others appear through the story."
          initial={
            initialData?.photos?.length
              ? initialData.photos
              : initialData?.avatar_url
                ? [{ url: initialData.avatar_url, alt: "" }]
                : []
          }
        />
      </FormSection>

      <FormSection title="Profile" className="border-t border-outline-variant/60 pt-5">
        <FormField {...field("bio")} description="One or two sentences for the member card.">
          <FormTextarea inputSize="md" name="bio" rows={2} defaultValue={initialData?.bio ?? ""} />
        </FormField>
        <FormField
          {...field("biography")}
          description="Leave a blank line between paragraphs. To place a photo, write [photo 2] (or 3, 4, 5) on its own line; other photos are placed automatically."
        >
          <FormTextarea
            inputSize="md"
            name="biography"
            rows={12}
            defaultValue={profile?.biography || ""}
          />
        </FormField>
        <FormField {...field("khmer_biography")} description="The same photo markers work here.">
          <FormTextarea
            inputSize="md"
            name="khmer_biography"
            rows={12}
            lang="km"
            defaultValue={profile?.khmerBiography || profile?.khmer_biography || ""}
          />
        </FormField>
        <FormField {...field("quote")}>
          <FormInput inputSize="md" name="quote" defaultValue={profile?.quote || ""} />
        </FormField>
        <FormField {...field("vision")}>
          <FormTextarea
            inputSize="md"
            name="vision"
            rows={2}
            defaultValue={profile?.vision || ""}
          />
        </FormField>
        <FormField {...field("education")} description="Separate entries with commas.">
          <FormInput
            inputSize="md"
            name="education"
            defaultValue={arrayToCsv(profile?.education)}
          />
        </FormField>
        <FormField {...field("experience")} description="Separate entries with commas.">
          <FormInput
            inputSize="md"
            name="experience"
            defaultValue={arrayToCsv(profile?.experience)}
          />
        </FormField>
        <FormField {...field("achievements")} description="Separate entries with commas.">
          <FormInput
            inputSize="md"
            name="achievements"
            defaultValue={arrayToCsv(profile?.achievements)}
          />
        </FormField>
      </FormSection>

      <FormSection title="Social links" className="border-t border-outline-variant/60 pt-5">
        <div className="grid gap-5 md:grid-cols-2">
          {url("linkedin")}
          {url("twitter")}
          {url("facebook")}
          {url("github")}
        </div>
      </FormSection>
    </StaffFormDialog>
  );
}
