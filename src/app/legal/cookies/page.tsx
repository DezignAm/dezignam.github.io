import { notFound } from "next/navigation";

import { LegalPage } from "@/components/legal-page";
import { getLegal } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

const doc = getLegal("cookies");

export const metadata = pageMetadata({
  title: "Cookie policy",
  description: doc?.description ?? "Cookie policy",
  path: "/legal/cookies",
});

export default function Page() {
  if (!doc) notFound();
  return <LegalPage doc={doc} crumbs={[{ name: "Cookie policy", path: "/legal/cookies" }]} />;
}
