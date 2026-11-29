export interface SocialLinks {
  linkedin?: string;
  twitter?: string;
  facebook?: string;
  github?: string;
}

export interface ProfileData {
  biography?: string;
  khmerBiography?: string;
  quote?: string;
  vision?: string;
  education?: string[];
  experience?: string[];
  achievements?: string[];
  socialLinks?: SocialLinks;
}

export type MemberCategory = "founder" | "co-founder" | "resident" | "alumni";

export interface TeamMember {
  id: string;
  slug: string;
  category: MemberCategory;
  name: string;
  role: string;
  description?: string;
  image: string;
  /** All photos in order; the first is `image`. */
  photos?: { url: string; alt: string; width?: number; height?: number }[];
  href?: string;
  profile?: ProfileData;
}

export interface TeamMemberCardProps extends TeamMember {
  extra?: string;
  headingLevel?: "h2" | "h3" | "h4";
}
