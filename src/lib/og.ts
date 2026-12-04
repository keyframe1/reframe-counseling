import { site } from "@/content/site";

// Link previews (Open Graph and Twitter cards).
// Canonical and og:url always use site.url. The image has to load wherever the
// link is shared from, and until the domain points at Vercel only the Vercel
// address serves it, so the image URL uses the project's production address
// that Vercel sets at build time. Once the domain is added in Vercel, that
// address becomes the domain on its own.
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const assetOrigin = productionHost ? `https://${productionHost}` : site.url;

export const og = {
  image: new URL("/og/default.png", assetOrigin).href,
  width: 1200,
  height: 630,
  alt: "Re-Frame Counseling, therapy in Metairie and across Louisiana",
  locale: "en_US",
} as const;
