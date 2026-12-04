import { Suspense } from "react";

import { ContactForm } from "@/components/contact-form";
import { Icon } from "@/components/icons";
import { Breadcrumbs } from "@/components/seo";
import { Container, PageHeader } from "@/components/ui";
import { isPlaceholder, site } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Start a project with DezignAm. Tell us about your idea or problem and we'll reply within two working days.",
  path: "/contact",
});

export default function ContactPage() {
  const socials = site.socials.filter((s) => !isPlaceholder(s.url));
  return (
    <>
      <PageHeader title="Start a project" intro="Tell us what you're working on. We'll reply within two working days with questions, ideas and next steps.">
        <Breadcrumbs items={[{ name: "Contact", path: "/contact" }]} />
      </PageHeader>
      <Container className="grid gap-12 py-14 lg:grid-cols-[1fr_320px]">
        <div className="relative">
          {/* useSearchParams (service pre-selection) needs a Suspense boundary on static pages. */}
          <Suspense fallback={<div className="h-[36rem] rounded-2xl bg-bg-subtle" aria-hidden="true" />}>
            <ContactForm email={site.email} />
          </Suspense>
        </div>
        <aside className="space-y-6">
          <div className="rounded-2xl border border-line bg-bg-subtle p-6">
            <h2 className="font-display text-lg font-bold">Other ways to reach us</h2>
            <ul className="mt-4 space-y-4 text-sm">
              <li className="flex gap-3">
                <Icon name="mail" className="size-5 shrink-0 text-brand-600 dark:text-brand-300" />
                <a href={`mailto:${site.email}`} className="hover:underline">{site.email}</a>
              </li>
              <li className="flex gap-3">
                <Icon name="phone" className="size-5 shrink-0 text-brand-600 dark:text-brand-300" />
                <a href={`tel:${site.phoneE164}`} className="hover:underline">{site.phone}</a>
              </li>
              <li className="flex gap-3">
                <Icon name="chat" className="size-5 shrink-0 text-brand-600 dark:text-brand-300" />
                <a href={site.whatsapp} rel="noopener" className="hover:underline">Chat on WhatsApp</a>
              </li>
              <li className="flex gap-3">
                <Icon name="pin" className="size-5 shrink-0 text-brand-600 dark:text-brand-300" />
                <span>{site.location.country}</span>
              </li>
            </ul>
          </div>
          {socials.length > 0 && (
            <div className="rounded-2xl border border-line p-6">
              <h2 className="font-display text-lg font-bold">Follow us</h2>
              <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                {socials.map((s) => (
                  <li key={s.name}>
                    <a href={s.url} rel="noopener me" className="text-link hover:underline">{s.name}</a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </Container>
    </>
  );
}
