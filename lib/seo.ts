import type { Metadata } from "next";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://mexelenergysustain.com"
).replace(/\/$/u, "");

export const SITE_NAME = "Mexel Energy Sustain";

export interface SocialImage {
  url: string;
  width: number;
  height: number;
  alt: string;
}

export const DEFAULT_SOCIAL_IMAGE: SocialImage = {
  url: "/og/site.png",
  width: 1200,
  height: 630,
  alt: "Mexel Energy Sustain social preview card",
};

export interface PageMetadataInput {
  /** Full document title shown in the browser and search results. */
  title: string;
  description: string;
  /** Route path with a leading slash, for example "/about/". */
  path: string;
  /** Optional Open Graph title when a shorter or more specific title is wanted. */
  socialTitle?: string;
  /** Optional Open Graph description when a shorter description is wanted. */
  socialDescription?: string;
  image?: SocialImage;
  type?: "website" | "article";
  keywords?: string[];
}

function normalisePath(path: string): string {
  if (path === "/" || path === "") {
    return "/";
  }

  const withLeadingSlash = path.startsWith("/") ? path : `/${path}`;
  return withLeadingSlash.endsWith("/")
    ? withLeadingSlash
    : `${withLeadingSlash}/`;
}

/**
 * Builds a complete metadata object so every page gets its own canonical URL,
 * Open Graph image and Twitter card. Without this, pages inherit the root
 * layout's canonical value and point search engines at the homepage.
 */
export function buildMetadata({
  title,
  description,
  path,
  socialTitle,
  socialDescription,
  image = DEFAULT_SOCIAL_IMAGE,
  type = "website",
  keywords,
}: PageMetadataInput): Metadata {
  const canonical = normalisePath(path);
  const openGraphTitle = socialTitle ?? title;
  const openGraphDescription = socialDescription ?? description;

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical,
    },
    ...(keywords ? { keywords } : {}),
    openGraph: {
      type,
      locale: "en_ZA",
      url: canonical,
      siteName: SITE_NAME,
      title: openGraphTitle,
      description: openGraphDescription,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: openGraphTitle,
      description: openGraphDescription,
      images: [image.url],
    },
  };
}
