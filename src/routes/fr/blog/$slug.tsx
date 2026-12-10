import { createFileRoute, notFound } from "@tanstack/react-router";
import BlogPostPage from "@/components/pages/BlogPostPage";
import { blogPostHead } from "@/lib/blog-seo";

export const Route = createFileRoute("/fr/blog/$slug")({
  // Loaded on demand so the article text isn't in the script every page downloads.
  loader: async ({ params }) => {
    const { blogPosts } = await import("@/data/blogData");
    const post = blogPosts.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => blogPostHead(loaderData?.post, "fr"),
  component: Page,
});

function Page() {
  const { post } = Route.useLoaderData();
  return <BlogPostPage post={post} />;
}
