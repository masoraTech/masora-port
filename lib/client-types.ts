export type ClientSummary = {
  id: number;
  name: string;
  slug: string;
  logoUrl: string;
  tagline: string;
};

export type ClientDetails = ClientSummary & {
  description: string;
  services: string[];
  website: string | null;
  active: boolean;
};

// Formats que /api/files sait servir (le SVG est exclu : il peut contenir du script).
export const LOGO_EXTENSIONS = [".png", ".jpg", ".jpeg", ".webp", ".gif", ".avif"];
export const LOGO_MAX_BYTES = 4 * 1024 * 1024;
