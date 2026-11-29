export interface PartnerItem {
  id: string;
  name: string;
  icon: string;
  type: string | null;
  websiteUrl: string;
  featured?: boolean;
  logoUrl?: string | null;
}
