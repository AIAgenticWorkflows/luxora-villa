import { videoJsonLd, villaJsonLd } from "@/data/villa-jsonld";
import { createFileRoute } from "@tanstack/react-router";
import HomePage from "@/components/HomePage";
import { heroPreloadLinks } from "@/lib/hero-image";
import { loadBlogCards } from "@/lib/blog-cards";
import { faqs } from "@/components/FAQ";

const SITE_URL = "https://www.luxoravilla.com";
const TITLE = "Luxora Villa Pereybere | Private Pool Villa in Grand Baie, Mauritius";
const DESCRIPTION =
  "3-bedroom villa with private pool, jacuzzi and rooftop in Pereybere, Grand Baie, North Mauritius. Sleeps 6. Rated 9.2/10 on Booking.com and 5.0/5 on Google. Book direct with the owner.";
const HERO_IMAGE = `${SITE_URL}/lovable-uploads/villa-garden-balcony-og.jpg`;

export const Route = createFileRoute("/")({
  loader: loadBlogCards,
  // The guide list only changes with a new deploy, so never refetch it in the browser.
  staleTime: Infinity,
  component: Page,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "villa mauritius, villas in mauritius, luxury villa mauritius, private pool villa mauritius, villa in grand baie, villas in grand baie, villa in north mauritius, luxury villas mauritius, villa rental mauritius, villa pereybere, holiday villa mauritius, mauritius villa with pool",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/` },
      { property: "og:image", content: HERO_IMAGE },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "Luxora Villa, a villa with private pool in Pereybere, Grand Baie, Mauritius",
      },
      { property: "og:locale", content: "en_US" },
      { property: "og:locale:alternate", content: "fr_FR" },
      { property: "og:locale:alternate", content: "en_GB" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: HERO_IMAGE },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { name: "geo.region", content: "MU" },
      { name: "geo.placename", content: "Pereybere, Grand Baie, Mauritius" },
      { name: "geo.position", content: "-20.003798;57.607427" },
      { name: "ICBM", content: "-20.003798, 57.607427" },
    ],
    links: [
      { rel: "canonical", href: `${SITE_URL}/` },
      { rel: "alternate", hrefLang: "en", href: `${SITE_URL}/` },
      { rel: "alternate", hrefLang: "en-gb", href: `${SITE_URL}/` },
      { rel: "alternate", hrefLang: "fr", href: `${SITE_URL}/fr` },
      { rel: "alternate", hrefLang: "x-default", href: `${SITE_URL}/` },
      ...heroPreloadLinks,
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(villaJsonLd("en")),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(videoJsonLd("en")),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          ],
        }),
      },
    ],
  }),
});

function Page() {
  const { guides } = Route.useLoaderData();
  return <HomePage guides={guides} />;
}
