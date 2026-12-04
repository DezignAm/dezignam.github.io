import type { Metadata } from "next";

import { isPlaceholder, site, siteUrl } from "@/lib/content";

/** Metadata for a page: unique title/description, canonical URL, OG + Twitter. */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  noindex = false,
}: {
  title?: string;
  description: string;
  path: string;
  type?: "website" | "article";
  noindex?: boolean;
}): Metadata {
  const fullTitle = title ? `${title} | ${site.name}` : `${site.name} | ${site.tagline}`;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: site.name,
      type,
      locale: "en_NG",
      // Page-level openGraph replaces the inherited one, so the
      // share image (public/og.png) is referenced explicitly.
      images: [{ url: "/og.png", width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: ["/og.png"] },
    robots: noindex ? { index: false, follow: true } : undefined,
  };
}

/** schema.org Organization, included on every page. */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: siteUrl,
    logo: `${siteUrl}/brand/icon-primary.svg`,
    description: site.metaDescription,
    foundingDate: String(site.founded),
    email: site.email,
    telephone: site.phoneE164,
    address: { "@type": "PostalAddress", addressCountry: "NG" },
    sameAs: site.socials.filter((s) => !isPlaceholder(s.url)).map((s) => s.url),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}
