import { CtaBand, ProcessSteps } from "@/components/blocks";
import { Breadcrumbs } from "@/components/seo";
import { Container, PageHeader, Section } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our process",
  description: "How DezignAm delivers software: Discovery, Design, Build, Test, Launch and Support.",
  path: "/process",
});

const commitments = [
  { title: "Working software, early", text: "You see and use real progress at every milestone, not just status reports." },
  { title: "Fixed checkpoints", text: "Scope, budget and timeline are reviewed together at the end of each stage." },
  { title: "You own the code", text: "Source code, designs and documentation are yours, in your accounts." },
];

export default function ProcessPage() {
  return (
    <>
      <PageHeader
        title="How we work"
        intro="A clear, repeatable process from the first conversation to long-term support, with decisions made together at each step."
      >
        <Breadcrumbs items={[{ name: "Our process", path: "/process" }]} />
      </PageHeader>
      <Container className="py-14">
        <ProcessSteps detailed />
      </Container>
      <Section id="commitments" subtle title="What you can expect">
        <ul className="grid gap-6 md:grid-cols-3">
          {commitments.map((c) => (
            <li key={c.title} className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-display text-lg font-bold">{c.title}</h3>
              <p className="mt-2 text-fg-muted">{c.text}</p>
            </li>
          ))}
        </ul>
      </Section>
      <CtaBand />
    </>
  );
}
