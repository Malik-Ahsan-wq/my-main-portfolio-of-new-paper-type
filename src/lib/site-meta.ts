/** Absolute site origin — scrapers (WhatsApp, X, Facebook, Slack…) require absolute og:image URLs. */
export const SITE_URL = "https://ahsanbashir.dev";

/** 1200×630 social share image — “The Ahsan Bashir Times” newspaper card. */
export const OG_IMAGE_PATH = "/og-image.png";
export const OG_IMAGE_URL = `${SITE_URL}${OG_IMAGE_PATH}`;
export const OG_IMAGE_WIDTH = "1200";
export const OG_IMAGE_HEIGHT = "630";
export const OG_IMAGE_ALT =
  "Ahsan Bashir — Full-Stack & Shopify Developer | The Ahsan Bashir Times";

/** 512×512 square crop of the newspaper card for platforms that prefer a square thumbnail. */
export const OG_IMAGE_SQUARE_URL = `${SITE_URL}/og-image-square.png`;

export function absoluteUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
