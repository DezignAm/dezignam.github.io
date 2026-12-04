import { Breadcrumbs } from "@/components/seo";
import { buttonClass, Card, PageHeader, Section, Text } from "@/components/ui";
import { jobs, site } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Careers",
  description: "Work at DezignAm: our culture, benefits and open roles.",
  path: "/careers",
});

export default function CareersPage() {
  const applyHref = `mailto:${site.careers.email}?subject=${encodeURIComponent(site.careers.subject)}`;
  return (
    <>
      <PageHeader title="Careers" intro="Help us build software that solves real problems.">
        <Breadcrumbs items={[{ name: "Careers", path: "/careers" }]} />
      </PageHeader>

      <Section id="culture" title="How we work together">
        <p className="max-w-3xl text-lg text-fg-muted">
          <Text>{site.careers.culture}</Text>
        </p>
      </Section>

      <Section id="benefits" subtle title="Benefits">
        <ul className="grid gap-4 sm:grid-cols-3">
          {site.careers.benefits.map((b, i) => (
            <li key={i} className="rounded-2xl border border-line bg-surface p-5">
              <Text>{b}</Text>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="roles" title="Open roles">
        {jobs.length > 0 ? (
          <ul className="space-y-4">
            {jobs.map((job) => (
              <li key={job.slug}>
                <Card>
                  <h3 className="font-display text-lg font-bold">{job.title}</h3>
                  <p className="mt-1 text-sm text-fg-muted">
                    {job.location} · {job.type}
                  </p>
                  <p className="mt-3 text-fg-muted">{job.summary}</p>
                  <a href={`${applyHref}${encodeURIComponent(`: ${job.title}`)}`} className={buttonClass("primary", "mt-4")}>
                    Apply
                  </a>
                </Card>
              </li>
            ))}
          </ul>
        ) : (
          <Card className="max-w-2xl">
            <h3 className="font-display text-lg font-bold">No open roles right now</h3>
            <p className="mt-2 text-fg-muted">
              We&apos;re always glad to hear from talented engineers and designers. Send your CV and a short note about
              what you&apos;d like to work on, and we&apos;ll be in touch when a role fits.
            </p>
            <a href={applyHref} className={buttonClass("primary", "mt-5")}>
              Send your CV
            </a>
          </Card>
        )}
      </Section>
    </>
  );
}
