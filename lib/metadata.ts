import type { Metadata } from "next";

export const SITE_URL = "https://paramountintelligence.co";
export const SITE_NAME = "Paramount Intelligence";

// Link preview image (LinkedIn, Slack, X, WhatsApp): 1200 x 630, the logo centred on the hero background with wide margins,
// so the logo stays whole however a platform crops the preview (wide box, square thumbnail).
const SHARE_IMAGE = { url: "/images/og-image.jpg", width: 1200, height: 630, alt: SITE_NAME };

/** A route's title, description, canonical URL, Open Graph and Twitter card (relative to metadataBase). */
export function pageMetadata({ title, description, path }: { title: string; description?: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: SITE_NAME, locale: "en_US", url: path, title, description, images: [SHARE_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [SHARE_IMAGE.url] },
  };
}
