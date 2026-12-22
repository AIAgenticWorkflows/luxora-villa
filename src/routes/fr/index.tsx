import { videoJsonLd, villaJsonLd } from "@/data/villa-jsonld";
import { createFileRoute } from "@tanstack/react-router";
import HomePage from "@/components/HomePage";
import { heroPreloadLinks } from "@/lib/hero-image";
import { loadBlogCards } from "@/lib/blog-cards";
import { faqsFr } from "@/components/FAQ";

const SITE_URL = "https://www.luxoravilla.com";
const TITLE = "Luxora Villa Pereybère | Location villa avec piscine, Grand Baie";
const DESCRIPTION =
  "Location de villa 3 chambres avec piscine privée, jacuzzi et toit-terrasse à Pereybère, Grand Baie, nord de l'Île Maurice. Notée 9,2/10 sur Booking.com et 5,0/5 sur Google. Devis direct sur WhatsApp, réponse dans l'heure.";
const HERO_IMAGE = `${SITE_URL}/lovable-uploads/villa-garden-balcony-og.jpg`;

export const Route = createFileRoute("/fr/")({
  loader: loadBlogCards,
  // The guide list only changes with a new deploy, so never refetch it in the browser.
  staleTime: Infinity,
  component: Page,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/fr` },
      { property: "og:image", content: HERO_IMAGE },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "Luxora Villa, villa avec piscine privée à Pereybère, Grand Baie, Île Maurice",
      },
      { property: "og:locale", content: "fr_FR" },
      { property: "og:locale:alternate", content: "en_US" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: HERO_IMAGE },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { name: "geo.region", content: "MU" },
      { name: "geo.placename", content: "Pereybère, Grand Baie, Île Maurice" },
      { name: "geo.position", content: "-20.003798;57.607427" },
      { name: "ICBM", content: "-20.003798, 57.607427" },
    ],
    links: [
      { rel: "canonical", href: `${SITE_URL}/fr` },
      { rel: "alternate", hrefLang: "en", href: `${SITE_URL}/` },
      { rel: "alternate", hrefLang: "fr", href: `${SITE_URL}/fr` },
      { rel: "alternate", hrefLang: "x-default", href: `${SITE_URL}/` },
      ...heroPreloadLinks,
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(villaJsonLd("fr")),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(videoJsonLd("fr")),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          inLanguage: "fr",
          mainEntity: faqsFr.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
});

function Page() {
  const { guides } = Route.useLoaderData();
  return <HomePage guides={guides} />;
}
