import { notFound } from "next/navigation";

import { LegalPage } from "@/components/legal-page";
import { getLegal } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

const doc = getLegal("privacy");

export const metadata = pageMetadata({
  title: "Privacy policy",
  description: doc?.description ?? "Privacy policy",
  path: "/legal/privacy",
});

export default function Page() {
  if (!doc) notFound();
  return <LegalPage doc={doc} crumbs={[{ name: "Privacy policy", path: "/legal/privacy" }]} />;
}
