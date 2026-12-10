import { createFileRoute } from "@tanstack/react-router";
import BlogIndexPage from "@/components/pages/BlogIndexPage";
import { blogIndexHead, toIndexEntry } from "@/lib/blog-seo";

export const Route = createFileRoute("/fr/blog/")({
  // Loaded on demand so the article text isn't in the script every page downloads.
  loader: async () => {
    const { blogPosts } = await import("@/data/blogData");
    return { posts: blogPosts.map(toIndexEntry) };
  },
  component: BlogIndexPage,
  head: ({ loaderData }) => blogIndexHead("fr", loaderData?.posts ?? []),
});
