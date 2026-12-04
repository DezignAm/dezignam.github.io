import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CtaBand } from "@/components/blocks";
import { Icon } from "@/components/icons";
import { Breadcrumbs } from "@/components/seo";
import { ButtonLink, Container, PageHeader } from "@/components/ui";
import { getService, services } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return pageMetadata({ title: service.title, description: service.summary, path: `/services/${service.slug}` });
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const service = getService((await params).slug);
  if (!service) notFound();
  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <PageHeader title={service.title} intro={service.summary}>
        <Breadcrumbs
          items={[
            { name: "Services", path: "/services" },
            { name: service.title, path: `/services/${service.slug}` },
          ]}
        />
      </PageHeader>
      <Container className="grid gap-12 py-14 lg:grid-cols-[1fr_300px]">
        <div>
          <p className="max-w-2xl text-lg text-fg-muted">{service.description}</p>

          <h2 className="mt-12 font-display text-2xl font-bold">What&apos;s included</h2>
          <ul className="mt-5 space-y-3">
            {service.included.map((item) => (
              <li key={item} className="flex gap-3">
                <Icon name="check" className="mt-0.5 size-5 shrink-0 text-brand-600 dark:text-brand-300" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <h2 className="mt-12 font-display text-2xl font-bold">Typical deliverables</h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-3">
            {service.deliverables.map((d) => (
              <li key={d} className="rounded-xl border border-line bg-bg-subtle p-4 font-medium">
                {d}
              </li>
            ))}
          </ul>

          <div className="mt-12 flex flex-wrap gap-3">
            <ButtonLink href={`/contact?service=${encodeURIComponent(service.title)}`}>Discuss your project</ButtonLink>
            <ButtonLink href="/process" variant="secondary">How we work</ButtonLink>
          </div>
        </div>

        <aside aria-labelledby="other-services">
          <h2 id="other-services" className="text-sm font-semibold uppercase tracking-wider text-fg-muted">
            Other services
          </h2>
          <ul className="mt-4 space-y-1">
            {others.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-bg-subtle">
                  <Icon name={s.icon} className="size-5 text-brand-600 dark:text-brand-300" />
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </Container>
      <CtaBand />
    </>
  );
}
