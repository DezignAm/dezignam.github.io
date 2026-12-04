import { notFound } from "next/navigation";

import { LegalPage } from "@/components/legal-page";
import { getLegal } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

const doc = getLegal("terms");

export const metadata = pageMetadata({
  title: "Terms of service",
  description: doc?.description ?? "Terms of service",
  path: "/legal/terms",
});

export default function Page() {
  if (!doc) notFound();
  return <LegalPage doc={doc} crumbs={[{ name: "Terms of service", path: "/legal/terms" }]} />;
}
