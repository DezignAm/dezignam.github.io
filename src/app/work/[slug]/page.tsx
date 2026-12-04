import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CtaBand } from "@/components/blocks";
import { Icon } from "@/components/icons";
import { Breadcrumbs } from "@/components/seo";
import { Badge, Container, PageHeader, Text } from "@/components/ui";
import { caseStudies, getCaseStudy, getProduct } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const study = getCaseStudy((await params).slug);
  if (!study) return {};
  return pageMetadata({ title: study.title, description: study.summary, path: `/work/${study.slug}` });
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const study = getCaseStudy((await params).slug);
  if (!study) notFound();
  const product = study.productSlug ? getProduct(study.productSlug) : undefined;

  return (
    <>
      <PageHeader title={study.title} intro={study.summary}>
        <Breadcrumbs
          items={[
            { name: "Work", path: "/work" },
            { name: "Case study", path: `/work/${study.slug}` },
          ]}
        />
        <p className="mb-3 font-medium text-brand-700 dark:text-brand-300">
          Client: <Text>{study.client}</Text>
        </p>
      </PageHeader>

      <Container className="grid gap-12 py-14 lg:grid-cols-[1fr_280px]">
        <article className="max-w-3xl">
          <h2 className="font-display text-2xl font-bold">The problem</h2>
          <p className="mt-4 text-lg text-fg-muted">{study.problem}</p>

          <h2 className="mt-12 font-display text-2xl font-bold">Our approach</h2>
          <ul className="mt-5 space-y-4">
            {study.approach.map((step) => (
              <li key={step.slice(0, 32)} className="flex gap-3">
                <Icon name="check" className="mt-1 size-5 shrink-0 text-brand-600 dark:text-brand-300" />
                <span>{step}</span>
              </li>
            ))}
          </ul>

          <h2 className="mt-12 font-display text-2xl font-bold">Results</h2>
          <ul className="mt-5 space-y-3">
            {study.results.map((r, i) => (
              <li key={i} className="rounded-xl border border-line bg-bg-subtle p-4">
                <Text>{r}</Text>
              </li>
            ))}
          </ul>

          {study.testimonial && (
            <figure className="mt-12 rounded-2xl border border-line bg-surface p-6">
              <blockquote className="text-lg">
                <p>
                  “<Text>{study.testimonial.quote}</Text>”
                </p>
              </blockquote>
              <figcaption className="mt-4 text-sm text-fg-muted">
                <span className="font-semibold text-fg">
                  <Text>{study.testimonial.name}</Text>
                </span>
                {", "}
                <Text>{study.testimonial.title}</Text>
              </figcaption>
            </figure>
          )}
        </article>

        <aside className="space-y-8">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-fg-muted">Tech stack</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {study.tech.map((t) => (
                <li key={t}>
                  <Badge tone="brand">{t}</Badge>
                </li>
              ))}
            </ul>
          </div>
          {product && (
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-fg-muted">The product</h2>
              <Link href={`/products/${product.slug}`} className="mt-3 inline-flex items-center gap-2 font-semibold text-link hover:underline">
                {product.name} <Icon name="arrow" className="size-4" />
              </Link>
            </div>
          )}
        </aside>
      </Container>
      <CtaBand />
    </>
  );
}
