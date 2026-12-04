import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { LegalPage } from "@/components/legal-page";
import { getLegal, products } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

// One privacy policy per app (required by Google Play, the App Store and AdMob).
export const dynamicParams = false;

export function generateStaticParams() {
  return products.flatMap((p) => (p.privacyPolicySlug ? [{ app: p.privacyPolicySlug }] : []));
}

export async function generateMetadata({ params }: PageProps<"/legal/privacy/[app]">): Promise<Metadata> {
  const { app } = await params;
  const doc = getLegal(`apps/${app}`);
  if (!doc) return {};
  return pageMetadata({ title: doc.title, description: doc.description, path: `/legal/privacy/${app}` });
}

export default async function AppPrivacyPage({ params }: PageProps<"/legal/privacy/[app]">) {
  const { app } = await params;
  const doc = getLegal(`apps/${app}`);
  const product = products.find((p) => p.privacyPolicySlug === app);
  if (!doc || !product) notFound();
  return (
    <LegalPage
      doc={doc}
      crumbs={[
        { name: "Privacy policy", path: "/legal/privacy" },
        { name: product.name, path: `/legal/privacy/${app}` },
      ]}
    />
  );
}
