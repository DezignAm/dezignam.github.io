import { CtaBand, ServiceCard } from "@/components/blocks";
import { Breadcrumbs } from "@/components/seo";
import { Container, PageHeader } from "@/components/ui";
import { services } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Services",
  description:
    "Custom software, mobile and web apps, backend and cloud engineering, UI/UX design, consulting and support from DezignAm.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Services"
        intro="From a first idea to software in daily use. Choose a single capability or a full-cycle team."
      >
        <Breadcrumbs items={[{ name: "Services", path: "/services" }]} />
      </PageHeader>
      <Container className="py-14">
        <h2 className="sr-only">All services</h2>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <li key={s.slug}>
              <ServiceCard service={s} />
            </li>
          ))}
        </ul>
      </Container>
      <CtaBand />
    </>
  );
}
