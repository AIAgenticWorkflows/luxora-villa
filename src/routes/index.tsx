import { AGGREGATE_RATING_JSONLD } from "@/data/reviews";
import { priceRange } from "@/data/rates";
import { createFileRoute } from "@tanstack/react-router";
import { galleryImages } from "@/data/galleryData";
import HomePage from "@/components/HomePage";
import { heroPreloadLinks } from "@/lib/hero-image";
import { loadBlogCards } from "@/lib/blog-cards";
import { faqs } from "@/components/FAQ";

const SITE_URL = "https://www.luxoravilla.com";
const TITLE = "Luxury Private Pool Villa Mauritius | Luxora Villa Grand Baie";
const DESCRIPTION =
  "Luxora Villa is the ultimate luxury private pool villa in Mauritius. Book this exceptional 3-bedroom holiday villa in Grand Baie, Pereybere. Rated 9.2/10 on Booking.com and 5.0/5 on Google. Save by booking direct!";
const HERO_IMAGE = `${SITE_URL}/lovable-uploads/villa-garden-balcony-og.jpg`;
const SCHEMA_IMAGES = galleryImages.slice(0, 10).map((g) => `${SITE_URL}${g.src}`);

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
        content: "Luxora Villa, a luxury villa with private pool in Grand Baie, Mauritius",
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
      { name: "geo.placename", content: "Grand Baie, Pereybere, Mauritius" },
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
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "VacationRental",
          "@id": `${SITE_URL}/#villa`,
          name: "Luxora Villa, Luxury Villa in Grand Baie, Mauritius",
          description:
            "Luxora Villa is a premium 3-bedroom luxury villa with private pool located in Pereybere, Grand Baie, in the north of Mauritius. Near Grand Baie beaches, restaurants and shops. Features a rooftop terrace, a jacuzzi bath in one bathroom, Wi-Fi and air conditioning. Perfect for families and couples seeking a holiday villa rental in Mauritius.",
          brand: "Luxora Villa",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Pereybere",
            addressRegion: "Grand Baie, North Mauritius",
            addressCountry: "MU",
          },
          geo: {
            "@type": "GeoCoordinates",
            latitude: -20.003798,
            longitude: 57.607427,
          },
          hasMap: "https://www.google.com/maps?cid=3286655065464673682",
          url: `${SITE_URL}/`,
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
          amenityFeature: [
            "Private Pool",
            "Jacuzzi Bath",
            "Rooftop Terrace",
            "WiFi",
            "Air Conditioning",
            "Fully Equipped Kitchen",
            "Smart TV",
            "Google Home",
            "Free Parking",
            "Beach Proximity",
          ].map((n) => ({
            "@type": "LocationFeatureSpecification",
            name: n,
            value: true,
          })),
          image: SCHEMA_IMAGES,
          aggregateRating: AGGREGATE_RATING_JSONLD,
          priceRange: priceRange("en"),
          checkinTime: "15:00",
          checkoutTime: "11:00",
          // The villa's other public listings, so search engines and AI assistants treat them
          // and this site as one property.
          sameAs: [
            "https://www.booking.com/hotel/mu/3-bedrooms-villa-in-pereybere.en-gb.html",
            "https://www.airbnb.com/rooms/743908917622811527",
            "https://www.google.com/maps?cid=3286655065464673682",
            "https://www.facebook.com/profile.php?id=61587986774616",
          ],
          containedInPlace: {
            "@type": "Place",
            name: "Pereybere, Grand Baie, North Mauritius",
          },
          // Where to book: direct with the owner, on this site.
          potentialAction: {
            "@type": "ReserveAction",
            name: "Check availability and book direct",
            target: `${SITE_URL}/availability`,
          },
        }),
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
