import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

const BASE_URL = "https://www.luxoravilla.com";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const { blogPosts } = await import("@/data/blogData");
        const { galleryImages } = await import("@/data/galleryData");
        // The villa's photos, listed on the gallery page so Google Images can find them all.
        const galleryPhotos = galleryImages
          .map((g) => `\n    <image:image><image:loc>${BASE_URL}${g.src}</image:loc></image:image>`)
          .join("");

        // Each article exists in English (/blog/...) and French (/fr/blog/...).
        const blogAlt = (
          path: string,
        ) => `    <xhtml:link rel="alternate" hreflang="en" href="${BASE_URL}${path}" />
    <xhtml:link rel="alternate" hreflang="fr" href="${BASE_URL}/fr${path}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${BASE_URL}${path}" />`;
        const blogUrls = blogPosts
          .flatMap((p) => {
            const path = `/blog/${p.slug}`;
            return [path, `/fr${path}`].map(
              (loc) => `  <url>
    <loc>${BASE_URL}${loc}</loc>
    <lastmod>${p.dateUpdated}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
${blogAlt(path)}
  </url>`,
            );
          })
          .join("\n");
        // When each page's text last changed. Update a date only when its content changes: search
        // engines ignore the dates if they aren't true, and .github/workflows/indexnow.yml sends
        // Bing the pages dated in the last few days.
        const lastmod: Record<string, string> = {
          "/": "2026-12-29",
          "/pereybere-villa-rental": "2026-12-29",
          "/grand-baie-villa-with-private-pool": "2026-12-29",
          "/location": "2026-12-29",
          "/contact": "2026-12-22",
          "/availability": "2026-12-22",
          "/gallery": "2026-12-22",
          "/amenities": "2026-12-22",
          "/reviews": "2026-12-22",
          "/faq": "2026-12-29",
        };
        const newestPost = blogPosts
          .map((p) => p.dateUpdated)
          .sort()
          .at(-1);
        const staticPages = [
          ["/pereybere-villa-rental", "0.9"],
          ["/grand-baie-villa-with-private-pool", "0.9"],
          ["/contact", "0.8"],
          ["/availability", "0.9"],
          ["/gallery", "0.8"],
          ["/amenities", "0.8"],
          ["/reviews", "0.8"],
          ["/location", "0.8"],
          ["/faq", "0.7"],
          ["/guide", "0.5"],
        ]
          .flatMap(([path, priority]) => {
            const alt = `    <xhtml:link rel="alternate" hreflang="en" href="${BASE_URL}${path}" />
    <xhtml:link rel="alternate" hreflang="fr" href="${BASE_URL}/fr${path}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${BASE_URL}${path}" />`;
            return [path, `/fr${path}`].map(
              (p) => `  <url>
    <loc>${BASE_URL}${p}</loc>${lastmod[path] ? `\n    <lastmod>${lastmod[path]}</lastmod>` : ""}
    <changefreq>monthly</changefreq>
    <priority>${priority}</priority>
${alt}${path === "/gallery" ? galleryPhotos : ""}
  </url>`,
            );
          })
          .join("\n");
        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${BASE_URL}/</loc>
    <lastmod>${lastmod["/"]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
    <xhtml:link rel="alternate" hreflang="en" href="${BASE_URL}/" />
    <xhtml:link rel="alternate" hreflang="fr" href="${BASE_URL}/fr" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${BASE_URL}/" />
  </url>
  <url>
    <loc>${BASE_URL}/fr</loc>
    <lastmod>${lastmod["/"]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
    <xhtml:link rel="alternate" hreflang="en" href="${BASE_URL}/" />
    <xhtml:link rel="alternate" hreflang="fr" href="${BASE_URL}/fr" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${BASE_URL}/" />
  </url>
${staticPages}
  <url>
    <loc>${BASE_URL}/blog</loc>
    <lastmod>${newestPost}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
${blogAlt("/blog")}
  </url>
  <url>
    <loc>${BASE_URL}/fr/blog</loc>
    <lastmod>${newestPost}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
${blogAlt("/blog")}
  </url>
${blogUrls}
</urlset>`;
        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
