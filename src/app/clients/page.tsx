import Image from "next/image";

import { CtaBand } from "@/components/blocks";
import { Breadcrumbs } from "@/components/seo";
import { Badge, Card, Container, PageHeader, Section, Text } from "@/components/ui";
import { caseStudies, clients, isPlaceholder } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Clients & partners",
  description: "The organisations DezignAm works with as clients and partners.",
  path: "/clients",
});

export default function ClientsPage() {
  const testimonials = caseStudies.flatMap((c) => (c.testimonial ? [c.testimonial] : []));
  return (
    <>
      <PageHeader title="Clients & partners" intro="The organisations we build with, and what we have done together.">
        <Breadcrumbs items={[{ name: "Clients & partners", path: "/clients" }]} />
      </PageHeader>

      <Container className="py-14">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {clients.map((client, i) => (
            <li key={`${client.name}-${i}`}>
              <Card className="h-full">
                <div className="flex min-h-12 items-center">
                  {/* Logos only with confirmed permission; otherwise the name as text. */}
                  {client.logo && client.logoPermissionConfirmed ? (
                    <Image src={client.logo} alt={client.name} width={160} height={48} className="h-10 w-auto" />
                  ) : (
                    <h2 className="font-display text-lg font-bold">
                      <Text>{client.name}</Text>
                    </h2>
                  )}
                </div>
                <div className="mt-3">
                  <Badge tone={client.relationship === "client" ? "brand" : "neutral"}>
                    {client.relationship === "client" ? "Client" : "Partner"}
                  </Badge>
                </div>
                <p className="mt-3 text-fg-muted">
                  <Text>{client.description}</Text>
                </p>
                {client.website && !isPlaceholder(client.website) && (
                  <a href={client.website} rel="noopener" className="mt-4 inline-block text-sm font-semibold text-link hover:underline">
                    Visit website
                  </a>
                )}
              </Card>
            </li>
          ))}
        </ul>
      </Container>

      {testimonials.length > 0 && (
        <Section id="testimonials" subtle title="What clients say">
          <div className="grid gap-6 md:grid-cols-2">
            {testimonials.map((t, i) => (
              <figure key={i} className="rounded-2xl border border-line bg-surface p-6">
                <blockquote className="text-lg">
                  <p>
                    “<Text>{t.quote}</Text>”
                  </p>
                </blockquote>
                <figcaption className="mt-4 text-sm text-fg-muted">
                  <span className="font-semibold text-fg">
                    <Text>{t.name}</Text>
                  </span>
                  {", "}
                  <Text>{t.title}</Text>
                </figcaption>
              </figure>
            ))}
          </div>
        </Section>
      )}
      <CtaBand />
    </>
  );
}
