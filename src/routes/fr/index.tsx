import { AGGREGATE_RATING_JSONLD } from "@/data/reviews";
import { priceRange } from "@/data/rates";
import { createFileRoute } from "@tanstack/react-router";
import { galleryImages } from "@/data/galleryData";
import HomePage from "@/components/HomePage";
import { heroPreloadLinks } from "@/lib/hero-image";
import { loadBlogCards } from "@/lib/blog-cards";
import { faqsFr } from "@/components/FAQ";

const SITE_URL = "https://www.luxoravilla.com";
const TITLE = "Location villa avec piscine à Grand Baie, Île Maurice | Luxora Villa";
const DESCRIPTION =
  "Location de villa 3 chambres avec piscine privée, jacuzzi et toit-terrasse à Grand Baie, nord de l'Île Maurice. Notée 9,2/10 sur Booking.com et 5,0/5 sur Google. Devis direct sur WhatsApp, réponse dans l'heure.";
const HERO_IMAGE = `${SITE_URL}/lovable-uploads/villa-garden-balcony-og.jpg`;
const SCHEMA_IMAGES = galleryImages.slice(0, 10).map((g) => `${SITE_URL}${g.src}`);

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
        content: "Luxora Villa, villa de luxe avec piscine privée à Grand Baie, Île Maurice",
      },
      { property: "og:locale", content: "fr_FR" },
      { property: "og:locale:alternate", content: "en_US" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: HERO_IMAGE },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { name: "geo.region", content: "MU" },
      { name: "geo.placename", content: "Grand Baie, Pereybère, Île Maurice" },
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
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "VacationRental",
          "@id": `${SITE_URL}/#villa`,
          name: "Luxora Villa, villa de luxe à Grand Baie, Île Maurice",
          description:
            "Luxora Villa est une villa de luxe de 3 chambres avec piscine privée située à Pereybère, Grand Baie, dans le nord de l'Île Maurice. Toit-terrasse, baignoire jacuzzi dans une salle de bain, WiFi et climatisation, à quelques minutes des plages et restaurants de Grand Baie.",
          inLanguage: "fr",
          brand: "Luxora Villa",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Pereybère",
            addressRegion: "Grand Baie, Nord de l'Île Maurice",
            addressCountry: "MU",
          },
          geo: { "@type": "GeoCoordinates", latitude: -20.003798, longitude: 57.607427 },
          hasMap: "https://www.google.com/maps?cid=3286655065464673682",
          url: `${SITE_URL}/fr`,
          telephone: "+230-5922-6558",
          identifier: "luxora-villa-pereybere",
          additionalType: "https://schema.org/House",
          numberOfRooms: 3,
          numberOfBathroomsTotal: 2,
          occupancy: { "@type": "QuantitativeValue", value: 6 },
          petsAllowed: false,
          containsPlace: {
            "@type": "Accommodation",
            additionalType: "https://schema.org/House",
            name: "Luxora Villa",
            numberOfBedrooms: 3,
            numberOfBathroomsTotal: 2,
            occupancy: { "@type": "QuantitativeValue", value: 6 },
            bed: [
              { "@type": "BedDetails", numberOfBeds: 2, typeOfBed: "King" },
              { "@type": "BedDetails", numberOfBeds: 1, typeOfBed: "Queen" },
            ],
            amenityFeature: [
              "Private Pool",
              "Jacuzzi Bath",
              "Rooftop Terrace",
              "WiFi",
              "Air Conditioning",
              "Fully Equipped Kitchen",
              "Smart TV",
              "Free Parking",
            ].map((n) => ({ "@type": "LocationFeatureSpecification", name: n, value: true })),
          },
          priceRange: priceRange("fr"),
          checkinTime: "15:00",
          checkoutTime: "11:00",
          image: SCHEMA_IMAGES,
          aggregateRating: AGGREGATE_RATING_JSONLD,
          // The villa's other public listings, so search engines and AI assistants treat them
          // and this site as one property.
          sameAs: [
            "https://www.booking.com/hotel/mu/3-bedrooms-villa-in-pereybere.en-gb.html",
            "https://www.airbnb.com/rooms/743908917622811527",
            "https://www.google.com/maps?cid=3286655065464673682",
            "https://www.facebook.com/profile.php?id=61587986774616",
          ],
          // Where to book: direct with the owner, on this site.
          potentialAction: {
            "@type": "ReserveAction",
            name: "Voir les disponibilités et réserver en direct",
            target: `${SITE_URL}/fr/availability`,
          },
        }),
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
