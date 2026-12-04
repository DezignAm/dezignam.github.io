import { CaseStudyCard, CtaBand } from "@/components/blocks";
import { Breadcrumbs } from "@/components/seo";
import { Container, PageHeader } from "@/components/ui";
import { caseStudies } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Work & case studies",
  description: "How DezignAm has helped organisations solve real problems with software: the problem, our approach, results and tech stack.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <PageHeader title="Work" intro="Real problems, the approach we took, and what changed as a result.">
        <Breadcrumbs items={[{ name: "Work", path: "/work" }]} />
      </PageHeader>
      <Container className="py-14">
        <h2 className="sr-only">Case studies</h2>
        <ul className="grid gap-6 md:grid-cols-2">
          {caseStudies.map((study) => (
            <li key={study.slug}>
              <CaseStudyCard study={study} />
            </li>
          ))}
        </ul>
      </Container>
      <CtaBand />
    </>
  );
}
