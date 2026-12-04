import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CtaBand, StatusBadge, StoreButtons } from "@/components/blocks";
import { Icon } from "@/components/icons";
import { Breadcrumbs, JsonLd } from "@/components/seo";
import { Badge, Container, Section } from "@/components/ui";
import { getProduct, products, siteUrl } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const product = getProduct((await params).slug);
  if (!product) return {};
  return pageMetadata({ title: product.name, description: product.short, path: `/products/${product.slug}` });
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const product = getProduct((await params).slug);
  if (!product) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: product.name,
    description: product.short,
    applicationCategory: product.applicationCategory ?? "BusinessApplication",
    operatingSystem: product.platforms.join(", "),
    url: `${siteUrl}/products/${product.slug}`,
    ...(product.screenshots.length > 0 && { screenshot: product.screenshots.map((s) => `${siteUrl}${s.src}`) }),
    ...(product.free && { offers: { "@type": "Offer", price: "0", priceCurrency: "NGN" } }),
    author: { "@type": "Organization", name: "DezignAm", url: siteUrl },
  };

  // Alternate section backgrounds, whichever optional sections are present.
  let band = 0;
  const nextSubtle = () => band++ % 2 === 1;
  const hero = product.cover ?? product.screenshots[0];

  return (
    <>
      <div className="border-b border-line bg-bg-subtle">
        <Container className="grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <Breadcrumbs
              items={[
                { name: "Products", path: "/products" },
                { name: product.name, path: `/products/${product.slug}` },
              ]}
            />
            <div className="mb-4 flex flex-wrap gap-2">
              <StatusBadge status={product.status} />
              {product.categories.map((c) => (
                <Badge key={c}>{c}</Badge>
              ))}
            </div>
            <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">{product.name}</h1>
            <p className="mt-4 max-w-xl text-lg text-fg-muted">{product.short}</p>
            <p className="mt-3 text-sm text-fg-muted">
              {product.platforms.length === 1 && product.platforms[0] === "Web"
                ? "Runs in any modern web browser on desktop, tablet or phone"
                : `Available for ${product.platforms.join(", ")}`}
            </p>
            <div className="mt-8">
              <StoreButtons product={product} />
            </div>
          </div>
          {product.cover ? (
            <div className="overflow-hidden rounded-3xl border border-line shadow-xl shadow-brand-950/10">
              <Image src={product.cover.src} alt={product.cover.alt} width={1200} height={900} loading="eager" fetchPriority="high" className="h-auto w-full" />
            </div>
          ) : (
            hero && (
              <div className="mx-auto w-56 overflow-hidden rounded-[2rem] border-[6px] border-brand-950 bg-brand-950 shadow-2xl shadow-brand-950/25 sm:w-64">
                <Image src={hero.src} alt={hero.alt} width={1170} height={2532} sizes="256px" loading="eager" fetchPriority="high" className="h-auto w-full" />
              </div>
            )
          )}
        </Container>
      </div>

      <Section id="overview" subtle={nextSubtle()} title="Overview">
        <div className="max-w-3xl space-y-4 text-lg text-fg-muted">
          {product.long.map((para) => (
            <p key={para.slice(0, 24)}>{para}</p>
          ))}
        </div>
        {product.audience && (
          <p className="mt-8 max-w-3xl rounded-2xl border border-line bg-bg-subtle p-5">
            <span className="font-semibold">Built for: </span>
            <span className="text-fg-muted">{product.audience}</span>
          </p>
        )}
      </Section>

      <Section id="features" subtle={nextSubtle()} title="Key features">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {product.features.map((f) => (
            <li key={f.title} className="rounded-2xl border border-line bg-surface p-6">
              <Icon name="check" className="mb-3 size-6 text-brand-600 dark:text-brand-300" />
              <h3 className="font-display text-lg font-bold">{f.title}</h3>
              <p className="mt-2 text-fg-muted">{f.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      {product.customisation && product.customisation.length > 0 && (
        <Section
          id="customisation"
          subtle={nextSubtle()}
          eyebrow="Customisable"
          title={product.customisationTitle ?? "Configured for your organisation"}
          intro={product.customisationIntro ?? "Set it up to match how your organisation works. Where you need more, we tailor it for you."}
        >
          <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {product.customisation.map((item) => (
              <li key={item} className="flex gap-3">
                <Icon name="check" className="mt-0.5 size-5 shrink-0 text-brand-600 dark:text-brand-300" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          {product.highlights && product.highlights.length > 0 && (
            <>
              <h3 className="mt-12 font-display text-xl font-bold">Also included</h3>
              <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                {product.highlights.map((item) => (
                  <li key={item} className="rounded-xl border border-line bg-surface p-4 text-fg-muted">
                    {item}
                  </li>
                ))}
              </ul>
            </>
          )}
        </Section>
      )}

      {product.screenshots.length > 0 && (
      <Section id="screenshots" subtle={nextSubtle()} title="Screenshots">
        <ul className="flex snap-x gap-6 overflow-x-auto pb-4 sm:grid sm:grid-cols-3 sm:overflow-visible">
          {product.screenshots.map((shot) => (
            <li key={shot.src} className="w-56 shrink-0 snap-start sm:w-auto">
              <figure>
                <div className="overflow-hidden rounded-[1.75rem] border-[5px] border-brand-950 bg-brand-950">
                  {/* The figcaption describes the screenshot, so the image itself has empty alt (avoids repetition for screen readers). */}
                  <Image src={shot.src} alt="" width={1170} height={2532} sizes="(min-width: 640px) 30vw, 224px" className="h-auto w-full" />
                </div>
                <figcaption className="mt-3 text-sm text-fg-muted">{shot.alt}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Section>
      )}

      <Section id="faq" subtle={nextSubtle()} title="Frequently asked questions">
        <div className="max-w-3xl divide-y divide-line rounded-2xl border border-line bg-surface">
          {product.faqs.map((faq) => (
            <details key={faq.q} className="group p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                {faq.q}
                <span aria-hidden="true" className="text-xl text-fg-muted transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-fg-muted">{faq.a}</p>
            </details>
          ))}
        </div>
        {product.privacyPolicySlug && (
          <p className="mt-6 text-sm text-fg-muted">
            Read the{" "}
            <Link href={`/legal/privacy/${product.privacyPolicySlug}`} className="font-semibold text-link underline underline-offset-4">
              {product.name} privacy policy
            </Link>
            .
          </p>
        )}
      </Section>

      {product.cta ? (
        <CtaBand title={`Interested in the ${product.name}?`} text="Tell us about your institution and we'll arrange a demo and show how it can be configured for you." />
      ) : (
        <CtaBand />
      )}
      <JsonLd data={jsonLd} />
    </>
  );
}
