import { readPhotos } from "@/server/validators/media.schema";
import type { TeamMember } from "./types/member.types";

/** Turns a public member row into what the team pages show. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function mapToTeamMember(row: any): TeamMember {
  const photos = readPhotos(row.photos);
  return {
    id: row.id,
    slug: row.slug || "",
    category: row.type.toLowerCase(),
    name: `${row.first_name} ${row.last_name}`.trim(),
    role: row.role || "",
    description: row.bio || "",
    image: photos[0]?.url || row.avatar_url || "",
    photos,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    profile: row.profile as any,
  };
}
