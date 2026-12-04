import Image from "next/image";

import { CtaBand, StatGrid } from "@/components/blocks";
import { Breadcrumbs } from "@/components/seo";
import { Card, PageHeader, Section, Text } from "@/components/ui";
import { isPlaceholder, site, team } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About",
  description: `DezignAm is a software development company founded in ${site.founded} in ${site.location.country}. Our story, mission, values and team.`,
  path: "/about",
});

function initials(name: string) {
  if (isPlaceholder(name)) return "?";
  return name
    .split(/\s+/)
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About DezignAm" intro={<Text>{site.about}</Text>}>
        <Breadcrumbs items={[{ name: "About", path: "/about" }]} />
      </PageHeader>

      <Section id="story" title="Our story">
        <p className="max-w-3xl text-lg text-fg-muted">
          <Text>{site.story}</Text>
        </p>
      </Section>

      <Section id="mission" subtle>
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <h2 className="font-display text-2xl font-bold">Mission</h2>
            <p className="mt-3 text-lg text-fg-muted">
              <Text>{site.mission}</Text>
            </p>
          </Card>
          <Card>
            <h2 className="font-display text-2xl font-bold">Vision</h2>
            <p className="mt-3 text-lg text-fg-muted">
              <Text>{site.vision}</Text>
            </p>
          </Card>
        </div>
      </Section>

      <Section id="values" title="What we value">
        <ul className="grid gap-6 sm:grid-cols-2">
          {site.values.map((v) => (
            <li key={v.title} className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-display text-lg font-bold">{v.title}</h3>
              <p className="mt-2 text-fg-muted">{v.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="numbers" subtle title="In numbers">
        <StatGrid />
      </Section>

      <Section id="team" title="The team">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member, i) => (
            <li key={`${member.name}-${i}`}>
              <Card className="flex items-center gap-4">
                {member.photo ? (
                  <Image src={member.photo} alt="" width={64} height={64} className="size-16 rounded-full object-cover" />
                ) : (
                  <span aria-hidden="true" className="inline-flex size-16 shrink-0 items-center justify-center rounded-full bg-brand-50 font-display text-lg font-bold text-brand-800 dark:bg-brand-950 dark:text-brand-300">
                    {initials(member.name)}
                  </span>
                )}
                <div>
                  <h3 className="font-semibold">
                    <Text>{member.name}</Text>
                  </h3>
                  <p className="text-sm text-fg-muted">
                    <Text>{member.role}</Text>
                  </p>
                  {member.linkedin && !isPlaceholder(member.linkedin) && (
                    <a href={member.linkedin} rel="noopener" className="text-sm font-semibold text-link hover:underline">
                      LinkedIn
                    </a>
                  )}
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand />
    </>
  );
}
