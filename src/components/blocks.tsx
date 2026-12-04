import Image from "next/image";
import Link from "next/link";

import { Icon } from "@/components/icons";
import { Badge, Card, Container, Text } from "@/components/ui";
import type { CaseStudy, Client, Post, Product, Service } from "@/lib/content";
import { isPlaceholder, site } from "@/lib/content";
import { processSteps } from "@/lib/nav";

export function StatusBadge({ status }: { status: Product["status"] }) {
  return <Badge tone={status === "Live" ? "brand" : "accent"}>{status}</Badge>;
}

export function ProductCard({ product, wide = false }: { product: Product; wide?: boolean }) {
  // An illustration (cover) takes precedence over the first screenshot.
  const shot = product.cover ?? product.screenshots[0];
  const isCover = Boolean(product.cover);
  return (
    <Card padded={false} className={`group relative flex w-full flex-col overflow-hidden ${wide ? "md:flex-row" : ""}`}>
      {shot && (
        <div className={`relative overflow-hidden bg-brand-50 dark:bg-brand-950 ${wide ? "aspect-[4/3] md:aspect-auto md:w-2/5" : "aspect-[4/3]"}`}>
          <Image
            src={shot.src}
            alt=""
            fill
            sizes={wide ? "(min-width: 768px) 460px, 100vw" : "(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"}
            className={`object-cover transition-transform duration-300 group-hover:scale-[1.02] ${isCover ? "object-center" : "object-top"}`}
          />
        </div>
      )}
      <div className={`flex flex-1 flex-col p-6 ${wide ? "md:p-10" : ""}`}>
        <div className="mb-3 flex flex-wrap gap-2">
          <StatusBadge status={product.status} />
          {product.categories.map((c) => (
            <Badge key={c}>{c}</Badge>
          ))}
        </div>
        <h3 className={`font-display font-bold ${wide ? "text-2xl md:text-3xl" : "text-xl"}`}>
          <Link href={`/products/${product.slug}`} className="after:absolute after:inset-0">
            {product.name}
          </Link>
        </h3>
        <p className={`mt-2 flex-1 text-fg-muted ${wide ? "text-lg" : ""}`}>{product.short}</p>
        {wide && (
          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {product.features.slice(0, 4).map((f) => (
              <li key={f.title} className="flex items-center gap-2 text-sm">
                <Icon name="check" className="size-4 shrink-0 text-brand-600 dark:text-brand-300" />
                {f.title}
              </li>
            ))}
          </ul>
        )}
        <p className="mt-6 text-sm text-fg-muted">{product.platforms.join(" · ")}</p>
      </div>
    </Card>
  );
}

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Card className="relative h-full transition-colors hover:border-brand-400">
      <span className="mb-4 inline-flex size-11 items-center justify-center rounded-xl bg-brand-50 text-brand-800 dark:bg-brand-950 dark:text-brand-300">
        <Icon name={service.icon} className="size-6" />
      </span>
      <h3 className="font-display text-lg font-bold">
        <Link href={`/services/${service.slug}`} className="after:absolute after:inset-0">
          {service.title}
        </Link>
      </h3>
      <p className="mt-2 text-fg-muted">{service.summary}</p>
    </Card>
  );
}

export function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <Card className="relative h-full transition-colors hover:border-brand-400">
      <p className="text-sm font-medium text-brand-700 dark:text-brand-300">
        <Text>{study.client}</Text>
      </p>
      <h3 className="mt-2 font-display text-xl font-bold">
        <Link href={`/work/${study.slug}`} className="after:absolute after:inset-0">
          {study.title}
        </Link>
      </h3>
      <p className="mt-3 text-fg-muted">{study.summary}</p>
      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technology used">
        {study.tech.map((t) => (
          <li key={t}>
            <Badge>{t}</Badge>
          </li>
        ))}
      </ul>
    </Card>
  );
}

export function formatDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function PostCard({ post }: { post: Post }) {
  return (
    <Card className="relative flex h-full flex-col transition-colors hover:border-brand-400">
      <div className="mb-3 flex flex-wrap items-center gap-2 text-sm text-fg-muted">
        {post.draft && <Badge tone="accent">Draft</Badge>}
        <time dateTime={post.date}>{formatDate(post.date)}</time>
      </div>
      <h3 className="font-display text-lg font-bold">
        <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
          {post.title}
        </Link>
      </h3>
      <p className="mt-2 flex-1 text-fg-muted">{post.description}</p>
    </Card>
  );
}

export function StatGrid() {
  return (
    <dl className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
      {site.stats.map((stat) => (
        <div key={stat.label} className="min-w-0 rounded-2xl border border-line bg-surface p-4 sm:p-6">
          <dt className="text-sm text-fg-muted">{stat.label}</dt>
          <dd className="mt-2 break-words font-display text-2xl font-bold text-brand-800 sm:text-3xl dark:text-brand-300">
            <Text>{stat.value}</Text>
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function ProcessSteps({ detailed = false }: { detailed?: boolean }) {
  return (
    <ol className={`grid gap-6 ${detailed ? "md:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
      {processSteps.map((step, i) => (
        <li key={step.title} className="rounded-2xl border border-line bg-surface p-6">
          <div className="flex items-center gap-3">
            <span className="inline-flex size-10 items-center justify-center rounded-full bg-brand-800 font-display text-sm font-bold text-white dark:bg-brand-300 dark:text-brand-950">
              {i + 1}
            </span>
            <h3 className="font-display text-lg font-bold">{step.title}</h3>
            <Icon name={step.icon} className="ml-auto size-5 text-brand-600 dark:text-brand-300" />
          </div>
          <p className="mt-3 text-fg-muted">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}

/**
 * Client/partner names. Logos are only shown when permission to display them
 * is confirmed in clients.json; otherwise the name is shown as text.
 */
export function ClientStrip({ items }: { items: Client[] }) {
  return (
    <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
      {items.map((client, i) => (
        <li key={`${client.name}-${i}`} className="text-lg font-semibold text-fg-muted">
          {client.logo && client.logoPermissionConfirmed ? (
            <Image src={client.logo} alt={client.name} width={140} height={48} className="h-10 w-auto opacity-80 grayscale" />
          ) : (
            <Text>{client.name}</Text>
          )}
        </li>
      ))}
    </ul>
  );
}

/**
 * Store links. Replace the text buttons with the official Google Play and
 * App Store badge artwork (see README → "Store badges") before launch.
 */
export function StoreButtons({ product }: { product: Product }) {
  const stores = [
    { label: "Google Play", href: product.links.googlePlay, platform: "Android" },
    { label: "App Store", href: product.links.appStore, platform: "iOS" },
  ].filter((s) => product.platforms.includes(s.platform));
  return (
    <div className="flex flex-wrap gap-3">
      {stores.map((store) =>
        store.href && !isPlaceholder(store.href) ? (
          <a key={store.label} href={store.href} rel="noopener" className="inline-flex min-h-11 items-center rounded-lg bg-black px-5 text-sm font-semibold text-white">
            Get it on {store.label}
          </a>
        ) : (
          <span key={store.label} className="inline-flex min-h-11 items-center rounded-lg border border-dashed border-line px-5 text-sm text-fg-muted">
            {store.label}: coming soon
          </span>
        ),
      )}
      {product.cta && (
        <Link href={product.cta.href} className="inline-flex min-h-11 items-center rounded-lg bg-brand-800 px-5 text-sm font-semibold text-white hover:bg-brand-900 dark:bg-brand-300 dark:text-brand-950 dark:hover:bg-brand-200">
          {product.cta.label}
        </Link>
      )}
      {product.links.web && !isPlaceholder(product.links.web) && (
        <a href={product.links.web} rel="noopener" className="inline-flex min-h-11 items-center rounded-lg border border-line px-5 text-sm font-semibold">
          Open the web app
        </a>
      )}
    </div>
  );
}

export function CtaBand({
  title = "Have a problem software could solve?",
  text = "Tell us about it. We'll reply within two working days with questions, ideas and next steps.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section aria-labelledby="cta-title" className="py-16 sm:py-20">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-brand-800 px-6 py-12 text-white sm:px-12 sm:py-16">
          {/* Decorative shapes echoing the "D" mark. */}
          <div aria-hidden="true" className="absolute -right-16 -top-16 size-64 rounded-full border-[28px] border-white/10" />
          <div aria-hidden="true" className="absolute -bottom-24 right-24 size-48 rounded-full bg-white/5" />
          <h2 id="cta-title" className="relative max-w-xl font-display text-3xl font-bold sm:text-4xl">
            {title}
          </h2>
          <p className="relative mt-4 max-w-xl text-lg text-brand-100">{text}</p>
          <div className="relative mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="inline-flex min-h-11 items-center rounded-lg bg-white px-5 text-sm font-semibold text-brand-900 hover:bg-brand-50">
              Start a project
            </Link>
            <a href={site.whatsapp} rel="noopener" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/40 px-5 text-sm font-semibold text-white hover:bg-white/10">
              <Icon name="chat" className="size-5" /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
