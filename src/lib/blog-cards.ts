import type { BlogPost } from "@/data/blogData";

/** What a guide card on the home page shows: no article body, so the home page stays light. */
export type BlogCard = Pick<
  BlogPost,
  | "slug"
  | "title"
  | "titleFr"
  | "excerpt"
  | "excerptFr"
  | "category"
  | "categoryFr"
  | "readingMinutes"
>;

export function toBlogCard(p: BlogPost): BlogCard {
  const { slug, title, titleFr, excerpt, excerptFr, category, categoryFr, readingMinutes } = p;
  return { slug, title, titleFr, excerpt, excerptFr, category, categoryFr, readingMinutes };
}

/** Home page loader: fetches the article list on demand and keeps only the card fields. */
export async function loadBlogCards() {
  const { blogPosts } = await import("@/data/blogData");
  return { guides: blogPosts.map(toBlogCard) };
}
