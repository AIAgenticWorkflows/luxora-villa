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
  | "image"
  | "imageAlt"
  | "imageAltFr"
>;

export function toBlogCard(p: BlogPost): BlogCard {
  const { slug, title, titleFr, excerpt, excerptFr, category, categoryFr, readingMinutes } = p;
  const { image, imageAlt, imageAltFr } = p;
  return {
    slug,
    title,
    titleFr,
    excerpt,
    excerptFr,
    category,
    categoryFr,
    readingMinutes,
    image,
    imageAlt,
    imageAltFr,
  };
}

/** The three guides on the home page, in order. The blog page lists them all. */
const HOME_GUIDES = [
  "grand-baie-or-pereybere",
  "pereybere-beach-guide",
  "renting-a-villa-in-mauritius-guide",
];

/** Home page loader: fetches the article list on demand and keeps only the card fields. */
export async function loadBlogCards() {
  const { blogPosts } = await import("@/data/blogData");
  const picked = HOME_GUIDES.flatMap((slug) => blogPosts.filter((p) => p.slug === slug));
  return { guides: picked.map(toBlogCard) };
}
