import { AGGREGATE_RATING_JSONLD } from "@/data/reviews";
import { galleryImages } from "@/data/galleryData";
import { priceRange } from "@/data/rates";

const SITE_URL = "https://www.luxoravilla.com";

/** The villa's one id in structured data; every page that describes the villa points to it. */
export const VILLA_ID = `${SITE_URL}/#villa`;

const feature = (name: string, value: boolean | string = true) => ({
  "@type": "LocationFeatureSpecification",
  name,
  value,
});

/**
 * The villa as a schema.org VacationRental, shared by the English and French home pages.
 *
 * additionalType, amenity names and bed types use the exact values Google lists for vacation
 * rentals (developers.google.com/search/docs/appearance/structured-data/vacation-rental).
 * Other spellings, such as a schema.org URL or "Private Pool", are flagged in Search Console.
 * Amenity names stay in English on the French page, as Google asks.
 */
export function villaJsonLd(lang: "en" | "fr") {
  const fr = lang === "fr";
  return {
    "@context": "https://schema.org",
    "@type": "VacationRental",
    "@id": VILLA_ID,
    additionalType: "Villa",
    identifier: "luxora-villa-pereybere",
    name: "Luxora Villa",
    // The last one is the villa's name on Booking.com and the sites that copy it (Agoda and others).
    alternateName: [
      fr ? "Luxora Villa Pereybère" : "Luxora Villa Pereybere",
      "Luxora Villa Grand Baie",
      "Luxora Villa with Private Pool near Pereybere Beach",
    ],
    description: fr
      ? "Luxora Villa est une villa de 3 chambres avec piscine privée à Pereybère, Grand Baie, dans le nord de l'Île Maurice. Toit-terrasse, baignoire jacuzzi dans une salle de bain, WiFi et climatisation, à quelques minutes en voiture de la plage de Pereybère et des restaurants de Grand Baie. Louée en entier, jusqu'à 6 personnes."
      : "Luxora Villa is a 3-bedroom villa with a private pool in Pereybere, Grand Baie, in the north of Mauritius. It has a rooftop terrace, a jacuzzi bath in one bathroom, Wi-Fi and air conditioning, a few minutes' drive from Pereybere Beach and the restaurants of Grand Baie. Rented as a whole, sleeps up to 6.",
    brand: { "@type": "Brand", name: "Luxora Villa" },
    url: `${SITE_URL}${fr ? "/fr" : "/"}`,
    telephone: "+230-5922-6558",
    knowsLanguage: ["en", "fr"],
    address: {
      "@type": "PostalAddress",
      addressLocality: fr ? "Pereybère" : "Pereybere",
      addressRegion: fr ? "Grand Baie, Nord de l'Île Maurice" : "Grand Baie, North Mauritius",
      addressCountry: "MU",
    },
    geo: { "@type": "GeoCoordinates", latitude: -20.003798, longitude: 57.607427 },
    hasMap: "https://www.google.com/maps?cid=3286655065464673682",
    containedInPlace: {
      "@type": "Place",
      name: fr
        ? "Pereybère, Grand Baie, Nord de l'Île Maurice"
        : "Pereybere, Grand Baie, North Mauritius",
    },
    containsPlace: {
      "@type": "Accommodation",
      additionalType: "EntirePlace",
      name: "Luxora Villa",
      numberOfBedrooms: 3,
      numberOfBathroomsTotal: 2,
      occupancy: { "@type": "QuantitativeValue", value: 6 },
      bed: [
        { "@type": "BedDetails", numberOfBeds: 2, typeOfBed: "King" },
        { "@type": "BedDetails", numberOfBeds: 1, typeOfBed: "Queen" },
      ],
      amenityFeature: [
        feature("ac"),
        feature("balcony"),
        feature("crib"),
        feature("kitchen"),
        feature("microwave"),
        feature("ovenStove"),
        feature("patio"),
        feature("pool"),
        feature("tv"),
        feature("wifi"),
        feature("petsAllowed", false),
        feature("internetType", "Free"),
        feature("parkingType", "Free"),
        feature("poolType", "Outdoor"),
      ],
    },
    priceRange: priceRange(lang),
    checkinTime: "15:00",
    checkoutTime: "11:00",
    image: galleryImages.slice(0, 10).map((g) => `${SITE_URL}${g.src}`),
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
      name: fr
        ? "Voir les disponibilités et réserver en direct"
        : "Check availability and book direct",
      target: `${SITE_URL}${fr ? "/fr" : ""}/availability`,
    },
  };
}

/** The walkthrough video on the home page, one recording per language. */
export function videoJsonLd(lang: "en" | "fr") {
  const fr = lang === "fr";
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: fr ? "Visite vidéo de Luxora Villa, Pereybère" : "Video tour of Luxora Villa, Pereybere",
    description: fr
      ? "Visite guidée en 30 secondes de Luxora Villa, une villa de 3 chambres avec piscine privée à Pereybère, Île Maurice."
      : "A 30-second guided tour of Luxora Villa, a 3-bedroom villa with a private pool in Pereybere, Mauritius.",
    thumbnailUrl: `${SITE_URL}/videos/walkthrough-${lang}.webp`,
    contentUrl: `${SITE_URL}/videos/walkthrough-${lang}.mp4`,
    uploadDate: "2026-12-10T00:00:00+04:00",
    duration: "PT28S",
    inLanguage: lang,
    about: { "@id": VILLA_ID },
  };
}

/** A page about the villa, linked to the full description on the home page by its id. */
export function villaPageJsonLd(opts: {
  path: string;
  name: string;
  description: string;
  lang: "en" | "fr";
  dateModified: string;
}) {
  const url = `${SITE_URL}${opts.path}`;
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: opts.name,
    description: opts.description,
    inLanguage: opts.lang,
    dateModified: opts.dateModified,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": VILLA_ID },
  };
}
