import { CtaBand, ProductCard } from "@/components/blocks";
import { ProductFilters } from "@/components/product-filters";
import { Breadcrumbs } from "@/components/seo";
import { Container, PageHeader } from "@/components/ui";
import { products } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Products",
  description: "Apps and software products designed, built and published by DezignAm.",
  path: "/products",
});

export default function ProductsPage() {
  // A lone product gets the wide featured layout instead of one narrow card.
  const wide = products.length === 1;
  const cards = Object.fromEntries(products.map((p) => [p.slug, <ProductCard key={p.slug} product={p} wide={wide} />]));
  return (
    <>
      <PageHeader
        title="Products"
        intro="Software we design, build and publish ourselves, tested on the devices people actually use."
      >
        <Breadcrumbs items={[{ name: "Products", path: "/products" }]} />
      </PageHeader>
      <Container className="py-14">
        <h2 className="sr-only">All products</h2>
        <ProductFilters
          items={products.map(({ slug, categories, platforms }) => ({ slug, categories, platforms }))}
          cards={cards}
        />
      </Container>
      <CtaBand title="Need a product like this for your organisation?" />
    </>
  );
}
