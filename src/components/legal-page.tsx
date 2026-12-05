import { Breadcrumbs } from "@/components/seo";
import { Container, Text } from "@/components/ui";
import type { LegalDoc } from "@/lib/content";

/** Shared layout for legal pages, flagged as templates until marked `reviewed: true`. */
export function LegalPage({ doc, crumbs }: { doc: LegalDoc; crumbs: { name: string; path: string }[] }) {
  return (
    <Container className="max-w-3xl py-12 sm:py-16">
      <Breadcrumbs items={crumbs} />
      {!doc.reviewed && (
        <p role="note" className="mb-8 rounded-lg border border-dashed border-accent-500 bg-accent-400/10 px-4 py-3 text-sm">
          <strong>Template, not yet reviewed.</strong> This document is a starting point and must be reviewed by
          DezignAm (and ideally a legal adviser) before it is relied on.
        </p>
      )}
      <h1 className="font-display text-4xl font-bold tracking-tight">{doc.title}</h1>
      <p className="mt-3 text-sm text-fg-muted">
        Last updated: <Text>{doc.updated}</Text>
      </p>
      <div className="prose-content mt-8" dangerouslySetInnerHTML={{ __html: doc.html }} />
    </Container>
  );
}
