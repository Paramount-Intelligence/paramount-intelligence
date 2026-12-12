import type { Metadata } from "next";

// The site's real address: Vercel serves the site on www and redirects the bare domain to it. Canonical links, the sitemap
// and the link preview tags (og:url, og:image) must use it, or LinkedIn and Slack go through a redirect on every fetch.
export const SITE_URL = "https://www.paramountintelligence.co";
export const SITE_NAME = "Paramount Intelligence";

// Link preview image (LinkedIn, Slack, X, WhatsApp): the logo mark alone, centred on a white 640 x 640 square with wide
// margins, so the logo stays whole however a platform crops the preview (even LinkedIn's wide 1.91:1 box).
const SHARE_IMAGE = { url: "/images/og-logo.png", width: 640, height: 640, alt: SITE_NAME };

/** A route's title, description, canonical URL, Open Graph and Twitter card (relative to metadataBase). */
export function pageMetadata({ title, description, path }: { title: string; description?: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: SITE_NAME, locale: "en_US", url: path, title, description, images: [SHARE_IMAGE] },
    twitter: { card: "summary", title, description, images: [SHARE_IMAGE.url] },
  };
}
