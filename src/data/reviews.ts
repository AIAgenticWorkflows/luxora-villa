/**
 * One source of truth for the villa's ratings and guest reviews.
 *
 * Checked on the live listings on 10 December 2026 (Google count updated 2 January 2027). Quotes are the guests' own words
 * (spelling and apostrophes tidied, nothing added). Where a guest wrote in the other
 * language, `translation` holds our translation and the page says it is translated.
 * When a platform's score or count changes, update it here and every page follows.
 */

export const BOOKING_URL =
  "https://www.booking.com/hotel/mu/3-bedrooms-villa-in-pereybere.en-gb.html";
export const GOOGLE_URL = "https://www.google.com/maps?cid=3286655065464673682";
// Facebook shows recommendations rather than a star rating for the page.
export const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61587986774616&sk=reviews";

export const RATINGS = {
  booking: {
    platform: "Booking.com",
    url: BOOKING_URL,
    value: 9.2,
    best: 10,
    count: 8,
    label: { en: "Superb", fr: "Fabuleux" },
  },
  google: {
    platform: "Google",
    url: GOOGLE_URL,
    value: 5.0,
    best: 5,
    count: 3,
  },
  facebook: {
    platform: "Facebook",
    url: FACEBOOK_URL,
    recommendations: 3,
  },
} as const;

type Lang = "en" | "fr";

/** "9.2/10" in English, "9,2/10" in French; Google's 5 shows as "5.0/5". */
export function formatScore(value: number, best: number, lang: Lang) {
  const v = value.toFixed(1);
  return `${lang === "fr" ? v.replace(".", ",") : v}/${best}`;
}

/** The short line used everywhere: "9.2/10 on Booking.com and 5.0/5 on Google". */
export function ratingsSentence(lang: Lang) {
  const b = formatScore(RATINGS.booking.value, RATINGS.booking.best, lang);
  const g = formatScore(RATINGS.google.value, RATINGS.google.best, lang);
  return lang === "fr"
    ? `${b} sur Booking.com et ${g} sur Google`
    : `${b} on Booking.com and ${g} on Google`;
}

export type ReviewSource = "booking" | "google" | "facebook";

export interface GuestReview {
  id: string;
  /** Name as the guest shows it on the platform (first name, or family name they signed with). */
  author: string;
  country?: { en: string; fr: string };
  source: ReviewSource;
  /** The guest's own score on that platform's scale; Facebook has none (a recommendation). */
  rating?: number;
  /** ISO date, or year-month where the platform only shows "2 weeks ago". */
  date: string;
  /** Language the guest wrote in. */
  lang: Lang;
  /** Short excerpt shown on cards, in the guest's words. "…" marks a cut. */
  excerpt: string;
  /** Full text of what the guest liked, used in structured data. */
  body: string;
  /** Our translation of the excerpt into the other language. */
  translation: string;
  /** Topics, to pick quotes for landing pages. */
  tags: ("location" | "calm" | "clean" | "host" | "pool" | "family" | "amenities")[];
}

export const REVIEWS: GuestReview[] = [
  {
    id: "fernand-2027-01",
    author: "Fernand",
    source: "google",
    rating: 5,
    date: "2027-01-01",
    lang: "fr",
    // The last line, which thanks the owner by name, is left out.
    excerpt:
      "Nous avons énormément apprécié cette villa, tout d'abord pour sa proximité avec les commerces, ensuite pour son calme, pour la propreté, pour la présence d'un équipement très complet en cuisine, en buanderie, en équipement jeux, et surtout pour le service de la propriétaire toujours accessible, de très bon conseil et vraiment adorable…",
    body: "Nous avons énormément apprécié cette villa, tout d'abord pour sa proximité avec les commerces, ensuite pour son calme, pour la propreté, pour la présence d'un équipement très complet en cuisine, en buanderie, en équipement jeux, et surtout pour le service de la propriétaire toujours accessible, de très bon conseil et vraiment adorable…",
    translation:
      "We enjoyed this villa enormously, first of all because it is close to the shops, then for its calm, its cleanliness, the very complete equipment in the kitchen, the laundry and for games, and above all for the service of the owner, who is always reachable, gives very good advice and is truly lovely…",
    tags: ["location", "calm", "clean", "amenities", "host"],
  },
  {
    id: "akshay-2024-12",
    author: "Akshay",
    country: { en: "Mauritius", fr: "Île Maurice" },
    source: "booking",
    rating: 10,
    date: "2024-12-09",
    lang: "en",
    excerpt:
      "Brand new villa with modern amenities and fully equipped. Ideal for both short and long term stays. Neighborhood is very quiet and very nice. Two parking spaces available within the property.",
    body: "Brand new villa with modern amenities and fully equipped. Ideal for both short and long term stays. Neighborhood is very quiet and very nice. Two parking spaces available within the property. The villa is well maintained and was clean. Outdoor seating arrangements are good as well. 10/10",
    translation:
      "Villa toute neuve avec des équipements modernes et entièrement équipée. Idéale pour les courts comme les longs séjours. Le quartier est très calme et très agréable. Deux places de parking dans la propriété.",
    tags: ["amenities", "calm"],
  },
  {
    id: "nilshaad-2026-07",
    author: "Nilshaad",
    source: "facebook",
    date: "2026-07-17",
    lang: "en",
    excerpt:
      "It was exceptionally clean, well maintained, and equipped with plenty of amenities… The location is excellent. It's easily accessible and conveniently close to shopping malls, beaches, and other attractions, making it a great base for exploring the area.",
    body: "We had a wonderful stay at this villa. It was exceptionally clean, well maintained, and equipped with plenty of amenities that made our stay comfortable and convenient. The host was very friendly, welcoming, and always available to help whenever needed. The location is excellent. It's easily accessible and conveniently close to shopping malls, beaches, and other attractions, making it a great base for exploring the area. Overall, we had a fantastic experience and would highly recommend this villa to anyone looking for a comfortable and enjoyable stay. We would definitely love to come back!",
    translation:
      "La villa était d'une propreté exceptionnelle, bien entretenue et dotée de nombreux équipements… L'emplacement est excellent : facile d'accès et tout proche des centres commerciaux, des plages et des autres sites, une base idéale pour explorer la région.",
    tags: ["location", "clean"],
  },
  {
    id: "jessie-2026-11",
    author: "Jessie",
    source: "google",
    rating: 5,
    date: "2026-11",
    lang: "fr",
    excerpt:
      "Villa impeccable, propre avec tout ce qu'il faut pour passer des moments agréables. C'est l'endroit idéal pour se détendre en famille car l'endroit est calme et paisible…",
    body: "Villa impeccable, propre avec tout ce qu'il faut pour passer des moments agréables. Des bons électroménagers et des beaux meubles. C'est l'endroit idéal pour se détendre en famille car l'endroit est calme et paisible…",
    translation:
      "An impeccable, clean villa with everything you need for a lovely time. It's the ideal place to relax as a family because it is calm and peaceful…",
    tags: ["clean", "calm", "family"],
  },
  {
    id: "hurley-2025-03",
    author: "Hurley",
    country: { en: "United States", fr: "États-Unis" },
    source: "booking",
    rating: 8,
    date: "2025-03-06",
    lang: "en",
    excerpt:
      "The location is somewhat remote, where you get a calm, clear night's rest, but also close enough to the center of Grand Baie to where getting food and hanging out is really easy to do.",
    body: "The location is somewhat remote, where you get a calm, clear night's rest, but also close enough to the center of Grand Baie to where getting food and hanging out is really easy to do.",
    translation:
      "L'emplacement est un peu à l'écart, ce qui garantit des nuits calmes et reposantes, mais assez proche du centre de Grand Baie pour aller manger et sortir très facilement.",
    tags: ["location", "calm"],
  },
  {
    id: "imrit-2026-07",
    author: "Imrit family",
    source: "facebook",
    date: "2026-07-22",
    lang: "en",
    excerpt:
      "One of the bedrooms has a balcony overlooking the pool… The area is peaceful and quiet, making it the ideal place to relax and unwind. It's also very kid-friendly, which made our family holiday even more enjoyable.",
    body: "Our family had an amazing stay at this villa and we couldn't have asked for a better place. The villa is exceptionally clean, well maintained, and equipped with everything you could possibly need. The kitchen is fully stocked with utensils and essentials, there are plenty of towels provided, and even board games for family fun. They really have thought of everything. One of the bedrooms has a balcony overlooking the pool and the surrounding area, offering beautiful views to wake up to every morning. There's also access to the rooftop, complete with a drying rack and space to dry clothes, which was incredibly convenient. If you wake up early or stay out a little later, the rooftop and balconies are perfect spots to enjoy breathtaking sunrises and sunsets. The area is peaceful and quiet, making it the ideal place to relax and unwind. It's also very kid-friendly, which made our family holiday even more enjoyable. We created wonderful memories here and would happily stay again. I highly recommend this villa to anyone looking for a comfortable, relaxing, and well-equipped family getaway.",
    translation:
      "L'une des chambres a un balcon qui donne sur la piscine… Le quartier est paisible et calme, l'endroit idéal pour se détendre. C'est aussi très adapté aux enfants, ce qui a rendu nos vacances en famille encore plus agréables.",
    tags: ["pool", "calm", "family"],
  },
  {
    id: "lamlac-2025-10",
    author: "Lamlac",
    country: { en: "Réunion", fr: "La Réunion" },
    source: "booking",
    rating: 8,
    date: "2025-10-23",
    lang: "fr",
    excerpt:
      "Résidence très calme, reposante et la villa est belle et très confortable. Des électroménagers et des matériaux haut de gamme. Une literie confortable. Une petite pépite.",
    body: "Résidence très calme, reposante et la villa est belle et très confortable. Des électroménagers et des matériaux haut de gamme. Une literie confortable. Une petite pépite. Nous avons été accueillis chaleureusement par l'hôte. D'une grande gentillesse irréprochable. Nous avons passé un super séjour.",
    translation:
      "A very quiet, restful residence, and the villa is beautiful and very comfortable. High-end appliances and materials. Comfortable bedding. A little gem.",
    tags: ["calm", "amenities"],
  },
  {
    id: "chutkai-2024-12",
    author: "Chutkai",
    country: { en: "Mauritius", fr: "Île Maurice" },
    source: "booking",
    rating: 10,
    date: "2024-12-31",
    lang: "en",
    excerpt: "Very comfortable and clean. Kids like the pool very much.",
    body: "Very comfortable and clean. Kids like the pool very much.",
    translation: "Très confortable et propre. Les enfants ont adoré la piscine.",
    tags: ["pool", "family", "clean"],
  },
  {
    id: "shweta-2024-10",
    author: "Shweta",
    country: { en: "Mauritius", fr: "Île Maurice" },
    source: "booking",
    rating: 10,
    date: "2024-10-21",
    lang: "en",
    excerpt: "The host Nisha was very kind and gave us a welcoming like in hotel check-in.",
    body: "The host Nisha was very kind and gave us a welcoming like in hotel check-in.",
    translation:
      "L'hôte Nisha a été très gentille et nous a accueillis comme à l'enregistrement d'un hôtel.",
    tags: ["host"],
  },
  {
    id: "tribhon-2025-01",
    author: "Tribhon",
    country: { en: "Mauritius", fr: "Île Maurice" },
    source: "booking",
    rating: 10,
    date: "2025-01-12",
    lang: "en",
    excerpt: "Perfect. Serene and cozy.",
    body: "Serene and Cozy",
    translation: "Parfait. Serein et cosy.",
    tags: ["calm"],
  },
];

// Newest first, wherever reviews are listed.
REVIEWS.sort((a, b) => b.date.localeCompare(a.date));

export function reviewById(id: string) {
  const r = REVIEWS.find((x) => x.id === id);
  if (!r) throw new Error(`Unknown review ${id}`);
  return r;
}

const PLATFORM_URL: Record<ReviewSource, string> = {
  booking: BOOKING_URL,
  google: GOOGLE_URL,
  facebook: FACEBOOK_URL,
};
const PLATFORM_NAME: Record<ReviewSource, string> = {
  booking: "Booking.com",
  google: "Google",
  facebook: "Facebook",
};
const PLATFORM_BEST: Record<ReviewSource, number> = { booking: 10, google: 5, facebook: 5 };

export function platformName(s: ReviewSource) {
  return PLATFORM_NAME[s];
}
export function platformUrl(s: ReviewSource) {
  return PLATFORM_URL[s];
}
export function platformBest(s: ReviewSource) {
  return PLATFORM_BEST[s];
}

/** "December 2024" / "décembre 2024". */
export function formatReviewDate(date: string, lang: Lang) {
  const [y, m] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString(lang === "fr" ? "fr-FR" : "en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/**
 * schema.org Review objects for structured data. The body is in the language the guest wrote in,
 * and each review names the site it was first posted on.
 */
export function reviewsJsonLd(reviews: GuestReview[] = REVIEWS) {
  return reviews.map((r) => ({
    "@type": "Review",
    author: { "@type": "Person", name: r.author },
    datePublished: r.date,
    inLanguage: r.lang,
    reviewBody: r.body,
    ...(r.rating !== undefined
      ? {
          reviewRating: {
            "@type": "Rating",
            ratingValue: r.rating,
            bestRating: PLATFORM_BEST[r.source],
            worstRating: 1,
          },
        }
      : {}),
    publisher: {
      "@type": "Organization",
      name: PLATFORM_NAME[r.source],
      url: PLATFORM_URL[r.source],
    },
    url: PLATFORM_URL[r.source],
  }));
}

/** The Booking.com score as schema.org AggregateRating (the platform with the most reviews). */
export const AGGREGATE_RATING_JSONLD = {
  "@type": "AggregateRating",
  ratingValue: RATINGS.booking.value,
  bestRating: RATINGS.booking.best,
  worstRating: 1,
  ratingCount: RATINGS.booking.count,
  reviewCount: RATINGS.booking.count,
};

const SITE = "https://www.luxoravilla.com";

/**
 * Structured data for the reviews page: the same VacationRental as the home page (same @id),
 * with the Booking.com aggregate score and every review shown on the page.
 */
export function reviewsPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "VacationRental",
    "@id": `${SITE}/#villa`,
    name: "Luxora Villa",
    url: `${SITE}/`,
    image: `${SITE}/lovable-uploads/villa-garden-balcony-og.jpg`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Pereybere",
      addressRegion: "Grand Baie, North Mauritius",
      addressCountry: "MU",
    },
    aggregateRating: AGGREGATE_RATING_JSONLD,
    review: reviewsJsonLd(),
  };
}
