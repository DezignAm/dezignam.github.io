import type { MetadataRoute } from "next";

import { caseStudies, getPosts, products, services, siteUrl } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/products",
    "/services",
    "/work",
    "/clients",
    "/about",
    "/process",
    "/careers",
    "/blog",
    "/contact",
    "/legal/privacy",
    "/legal/terms",
    "/legal/cookies",
  ];
  return [
    ...pages.map((p) => ({ url: `${siteUrl}${p}/`, priority: p === "" ? 1 : 0.7 })),
    ...products.map((p) => ({ url: `${siteUrl}/products/${p.slug}/`, priority: 0.8 })),
    ...products
      .filter((p) => p.privacyPolicySlug)
      .map((p) => ({ url: `${siteUrl}/legal/privacy/${p.privacyPolicySlug}/`, priority: 0.3 })),
    ...services.map((s) => ({ url: `${siteUrl}/services/${s.slug}/`, priority: 0.6 })),
    ...caseStudies.map((c) => ({ url: `${siteUrl}/work/${c.slug}/`, priority: 0.6 })),
    // Draft posts are kept out of the sitemap (they are also noindex).
    ...getPosts()
      .filter((p) => !p.draft)
      .map((p) => ({ url: `${siteUrl}/blog/${p.slug}/`, lastModified: p.date, priority: 0.5 })),
  ];
}
