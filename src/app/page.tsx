import Image from "next/image";
import Link from "next/link";

import {
  CaseStudyCard,
  ClientStrip,
  CtaBand,
  ProcessSteps,
  ProductCard,
  ServiceCard,
  StatGrid,
} from "@/components/blocks";
import { Icon } from "@/components/icons";
import { ButtonLink, Container, Section, Text } from "@/components/ui";
import { caseStudies, clients, products, services, site } from "@/lib/content";

function PhoneFrame({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-[2rem] border-[6px] border-brand-950 bg-brand-950 shadow-2xl shadow-brand-950/25 ${className}`}>
      {/* Above the fold: load eagerly with high priority (LCP candidate). */}
      <Image src={src} alt={alt} width={1170} height={2532} sizes="(min-width: 1024px) 240px, (min-width: 640px) 45vw, 60vw" loading="eager" fetchPriority="high" className="h-auto w-full" />
    </div>
  );
}

export default function HomePage() {
  const featured = products[0];
  const study = caseStudies[0];
  return (
    <>
      {/* Hero */}
      <section aria-labelledby="hero-title" className="relative overflow-hidden border-b border-line">
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 size-[34rem] rounded-full border-[56px] border-brand-800/[0.06] dark:border-brand-300/[0.06]" />
        <Container className="relative grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-line bg-bg-subtle px-3 py-1 text-sm text-fg-muted">
              <span className="size-2 rounded-full bg-brand-500" aria-hidden="true" />
              Software development · {site.location.country} · Since {site.founded}
            </p>
            <h1 id="hero-title" className="font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              {site.tagline}
            </h1>
            <p className="mt-6 max-w-xl text-lg text-fg-muted">
              We design and build mobile apps, web applications and cloud systems for businesses and organisations,
              from the first conversation to launch and beyond.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/products">View our products</ButtonLink>
              <ButtonLink href="/contact" variant="secondary">
                Start a project <Icon name="arrow" className="size-4" />
              </ButtonLink>
            </div>
          </div>
          {featured && (
            <div className="relative mx-auto flex w-full max-w-md items-end justify-center gap-4" aria-label={`${featured.name} app screenshots`} role="group">
              <PhoneFrame src={featured.screenshots[0].src} alt={featured.screenshots[0].alt} className="w-[60%] sm:w-[46%] sm:translate-y-6" />
              {/* Second phone from small tablets up only: less to load and paint on phones. */}
              <PhoneFrame src={featured.screenshots[2].src} alt={featured.screenshots[2].alt} className="hidden w-[46%] sm:block" />
            </div>
          )}
        </Container>
      </section>

      {/* Clients */}
      <section aria-labelledby="clients-title" className="border-b border-line py-10">
        <Container>
          <h2 id="clients-title" className="mb-6 text-center text-sm font-semibold uppercase tracking-wider text-fg-muted">
            Organisations we work with
          </h2>
          <ClientStrip items={clients} />
          <p className="mt-6 text-center">
            <Link href="/clients" className="text-sm font-semibold text-link hover:underline">
              See clients and partners
            </Link>
          </p>
        </Container>
      </section>

      {/* Products */}
      <Section
        id="products"
        eyebrow="Products"
        title="Software we build and run ourselves"
        intro="Alongside client work, we design and publish our own products, with the same care applied end to end."
      >
        {products.length === 1 ? (
          <ProductCard product={products[0]} wide />
        ) : (
          <div className={`grid gap-6 md:grid-cols-2 ${products.length > 2 ? "lg:grid-cols-3" : ""}`}>
            {products.slice(0, 3).map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        )}
        <ButtonLink href="/products" variant="ghost" className="mt-6">
          All products <Icon name="arrow" className="size-4" />
        </ButtonLink>
      </Section>

      {/* Services */}
      <Section
        id="services"
        subtle
        eyebrow="Services"
        title="Everything you need to ship dependable software"
        intro="Engage us for a single capability or the whole journey, from product strategy to long-term support."
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 6).map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
        <ButtonLink href="/services" variant="ghost" className="mt-6">
          All services <Icon name="arrow" className="size-4" />
        </ButtonLink>
      </Section>

      {/* Stats */}
      <Section id="stats" eyebrow="At a glance" title="DezignAm in numbers">
        <StatGrid />
      </Section>

      {/* Featured work */}
      {study && (
        <Section id="work" subtle eyebrow="Featured work" title="From problem to product">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
            <CaseStudyCard study={study} />
            {study.testimonial && (
              <figure className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-6">
                <blockquote className="text-lg">
                  <p>
                    “<Text>{study.testimonial.quote}</Text>”
                  </p>
                </blockquote>
                <figcaption className="mt-6 text-sm text-fg-muted">
                  <span className="font-semibold text-fg">
                    <Text>{study.testimonial.name}</Text>
                  </span>
                  {", "}
                  <Text>{study.testimonial.title}</Text>
                </figcaption>
              </figure>
            )}
          </div>
        </Section>
      )}

      {/* Process */}
      <Section
        id="process"
        eyebrow="How we work"
        title="A clear process, from discovery to support"
        intro="Six stages, with working software to review at every step and no surprises on scope or cost."
      >
        <ProcessSteps />
        <ButtonLink href="/process" variant="ghost" className="mt-6">
          More about our process <Icon name="arrow" className="size-4" />
        </ButtonLink>
      </Section>

      <CtaBand />
    </>
  );
}
