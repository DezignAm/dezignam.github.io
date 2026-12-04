import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CtaBand, formatDate } from "@/components/blocks";
import { Breadcrumbs, JsonLd } from "@/components/seo";
import { Badge, Container, Text } from "@/components/ui";
import { getPost, getPosts, siteUrl, stripPlaceholders } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  // Drafts are reachable for review but kept out of search results.
  return pageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    type: "article",
    noindex: post.draft,
  });
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  const author = stripPlaceholders(post.author);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    url: `${siteUrl}/blog/${post.slug}`,
    author: author ? { "@type": "Person", name: author } : { "@type": "Organization", name: "DezignAm" },
    publisher: { "@type": "Organization", name: "DezignAm", logo: { "@type": "ImageObject", url: `${siteUrl}/brand/icon-primary.svg` } },
  };

  return (
    <>
      <Container className="max-w-3xl py-12 sm:py-16">
        <Breadcrumbs
          items={[
            { name: "Insights", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]}
        />
        {post.draft && (
          <p role="note" className="mb-6 rounded-lg border border-dashed border-accent-500 bg-accent-400/10 px-4 py-3 text-sm">
            <strong>Draft.</strong> This post is placeholder content and is hidden from search engines until it is reviewed and published.
          </p>
        )}
        <div className="mb-4 flex flex-wrap items-center gap-2 text-sm text-fg-muted">
          {post.tags.map((t) => (
            <Badge key={t}>{t}</Badge>
          ))}
        </div>
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">{post.title}</h1>
        <p className="mt-4 text-lg text-fg-muted">{post.description}</p>
        <p className="mt-6 text-sm text-fg-muted">
          <Text>{post.author}</Text> · <time dateTime={post.date}>{formatDate(post.date)}</time>
        </p>
        <div className="prose-content mt-10 border-t border-line pt-8" dangerouslySetInnerHTML={{ __html: post.html }} />
      </Container>
      <CtaBand />
      <JsonLd data={jsonLd} />
    </>
  );
}
