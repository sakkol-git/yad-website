/** "Jane Mary Doe" -> "Jane D." */
export function maskName(name: string | null | undefined): string {
  const parts = (name ?? "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "";
  if (parts.length === 1) return parts[0];
  return `${parts[0]} ${parts[parts.length - 1].charAt(0).toUpperCase()}.`;
}

/** "jane.doe@example.com" -> "j***@example.com" */
export function maskEmail(email: string | null | undefined): string {
  const [local, domain] = (email ?? "").split("@");
  if (!local || !domain) return "";
  return `${local.charAt(0)}***@${domain}`;
}
