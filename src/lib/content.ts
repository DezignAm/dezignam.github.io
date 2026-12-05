import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";

import siteData from "@/content/site.json";
import productsData from "@/content/products.json";
import servicesData from "@/content/services.json";
import clientsData from "@/content/clients.json";
import caseStudiesData from "@/content/case-studies.json";
import teamData from "@/content/team.json";
import jobsData from "@/content/jobs.json";

// ---------------------------------------------------------------- types ----

export type Site = typeof siteData;

export type ProductStatus = "Live" | "Beta" | "Coming soon";

export type Product = {
  slug: string;
  name: string;
  categories: string[];
  platforms: string[];
  status: ProductStatus;
  short: string;
  long: string[];
  features: { title: string; text: string }[];
  links: { googlePlay: string | null; appStore: string | null; web: string | null };
  screenshots: { src: string; alt: string }[];
  faqs: { q: string; a: string }[];
  /** App privacy policy at /legal/privacy/<slug> (store apps); null if none. */
  privacyPolicySlug: string | null;
  /** schema.org applicationCategory, e.g. "LifestyleApplication". */
  applicationCategory?: string;
  /** Free to use (adds a zero-price offer to structured data). */
  free?: boolean;
  /** Who the product is for. */
  audience?: string;
  /** What each organisation can configure or have tailored. */
  customisation?: string[];
  /** Heading and intro for the customisation section (sensible defaults). */
  customisationTitle?: string;
  customisationIntro?: string;
  /** Further capabilities beyond the headline features. */
  highlights?: string[];
  /** Illustration used instead of a screenshot (e.g. no public screenshots yet). */
  cover?: { src: string; alt: string };
  /** Main call to action when there are no store or web links. */
  cta?: { label: string; href: string };
};

export type Service = {
  slug: string;
  title: string;
  icon: string;
  summary: string;
  description: string;
  included: string[];
  deliverables: string[];
};

export type Client = {
  name: string;
  relationship: "client" | "partner";
  website: string | null;
  logo: string | null;
  /** Logos are only shown when DezignAm has confirmed permission. */
  logoPermissionConfirmed: boolean;
  description: string;
};

export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  productSlug?: string;
  summary: string;
  problem: string;
  approach: string[];
  results: string[];
  tech: string[];
  testimonial?: { quote: string; name: string; title: string };
};

export type TeamMember = {
  name: string;
  role: string;
  photo: string | null;
  linkedin: string | null;
};

export type Job = {
  slug: string;
  title: string;
  location: string;
  type: string;
  summary: string;
};

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  tags: string[];
  draft: boolean;
  html: string;
};

// --------------------------------------------------------- placeholders ----

import { PLACEHOLDER_RE } from "@/lib/placeholder";
export { isPlaceholder, PLACEHOLDER_RE, stripPlaceholders } from "@/lib/placeholder";

// -------------------------------------------------------------- getters ----

export const site: Site = siteData;
export const products = productsData as Product[];
export const services = servicesData as Service[];
export const clients = clientsData as Client[];
export const caseStudies = caseStudiesData as CaseStudy[];
export const team = teamData as TeamMember[];
export const jobs = jobsData as Job[];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);

/** Base URL for canonical links, sitemap and structured data. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || site.url).replace(/\/$/, "");

// ----------------------------------------------------------------- blog ----

const BLOG_DIR = path.join(process.cwd(), "src", "content", "blog");

/** Minimal front matter parser: `key: value`, `[a, b]` lists, booleans. */
function parseFrontMatter(raw: string): { data: Record<string, unknown>; body: string } {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) return { data: {}, body: raw };
  const data: Record<string, unknown> = {};
  for (const line of match[1].split("\n")) {
    const kv = line.match(/^(\w+):\s*(.*)$/);
    if (!kv) continue;
    let value: unknown = kv[2].trim();
    const s = value as string;
    if (s.startsWith("[") && s.endsWith("]")) {
      value = s.slice(1, -1).split(",").map((v) => v.trim().replace(/^["']|["']$/g, "")).filter(Boolean);
    } else if (s === "true" || s === "false") {
      value = s === "true";
    } else {
      value = s.replace(/^["']|["']$/g, "");
    }
    data[kv[1]] = value;
  }
  return { data, body: match[2] };
}

function renderMarkdown(body: string): string {
  const html = marked.parse(body, { async: false }) as string;
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  return html
    .replace(PLACEHOLDER_RE, '<mark class="ph">$1</mark>')
    // Root-relative links and images in Markdown need the site's base path.
    .replace(/(href|src)="\/(?!\/)/g, `$1="${basePath}/`);
}

let postsCache: Post[] | null = null;

export function getPosts(): Post[] {
  if (postsCache) return postsCache;
  const files = fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith(".md"));
  postsCache = files
    .map((file) => {
      const { data, body } = parseFrontMatter(fs.readFileSync(path.join(BLOG_DIR, file), "utf8"));
      return {
        slug: file.replace(/\.md$/, ""),
        title: String(data.title ?? "Untitled"),
        description: String(data.description ?? ""),
        date: String(data.date ?? ""),
        author: String(data.author ?? ""),
        tags: (data.tags as string[]) ?? [],
        draft: data.draft === true,
        html: renderMarkdown(body),
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
  return postsCache;
}

export const getPost = (slug: string) => getPosts().find((p) => p.slug === slug);

// ---------------------------------------------------------------- legal ----

export type LegalDoc = { title: string; description: string; updated: string; reviewed: boolean; html: string };

const LEGAL_DIR = path.join(process.cwd(), "src", "content", "legal");

/** Reads a legal page, e.g. "privacy" or "apps/life-in-the-spirit-seminar". */
export function getLegal(name: string): LegalDoc | undefined {
  const file = path.join(LEGAL_DIR, `${name}.md`);
  if (!file.startsWith(LEGAL_DIR) || !fs.existsSync(file)) return undefined;
  const { data, body } = parseFrontMatter(fs.readFileSync(file, "utf8"));
  return {
    title: String(data.title ?? ""),
    description: String(data.description ?? ""),
    updated: String(data.updated ?? ""),
    // Final, reviewed documents set `reviewed: true` to drop the template notice.
    reviewed: data.reviewed === true,
    html: renderMarkdown(body),
  };
}
