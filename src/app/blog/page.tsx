import { PostCard } from "@/components/blocks";
import { Breadcrumbs } from "@/components/seo";
import { Container, PageHeader } from "@/components/ui";
import { getPosts } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Insights",
  description: "Practical notes from DezignAm on building mobile apps, web applications and software products.",
  path: "/blog",
});

export default function BlogPage() {
  const posts = getPosts();
  return (
    <>
      <PageHeader title="Insights" intro="Practical notes on building software that people rely on.">
        <Breadcrumbs items={[{ name: "Insights", path: "/blog" }]} />
      </PageHeader>
      <Container className="py-14">
        <h2 className="sr-only">All posts</h2>
        {posts.length > 0 ? (
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <li key={post.slug}>
                <PostCard post={post} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-fg-muted">No posts yet.</p>
        )}
      </Container>
    </>
  );
}
