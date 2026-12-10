import { useEffect, useRef, useState } from "react";
import { Star } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";

export const BOOKING_URL =
  "https://www.booking.com/hotel/mu/3-bedrooms-villa-in-pereybere.en-gb.html";
export const GOOGLE_URL = "https://www.google.com/maps?cid=3286655065464673682";
// Facebook shows recommendations rather than a star rating for the page.
export const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61587986774616&sk=reviews";

const reviews = [
  {
    name: "Hurley",
    country: "United States",
    quote:
      "The location is somewhat remote, where you get a calm, clear night's rest, but also close enough to the centre of Grand Baie to where getting food and hanging out is really easy to do.",
  },
  {
    name: "Akshay",
    country: "Mauritius",
    quote:
      "Brand new villa with modern amenities and fully equipped. Ideal for both short and long term stays. Neighbourhood is very quiet and very nice. The villa is well maintained and was spotlessly clean.",
  },
  {
    name: "Shweta",
    country: "Mauritius",
    quote:
      "The host was very kind and gave us a welcoming like a hotel check in. We felt at home from the moment we arrived.",
  },
  {
    name: "Chutkai",
    country: "Mauritius",
    quote:
      "Very comfortable and clean. Kids loved the pool so much they didn't want to leave. Would absolutely stay again.",
  },
  {
    name: "Lamlac",
    country: "Reunion",
    quote:
      "Very quiet, restful residence and the villa is beautiful and very comfortable. High end appliances, comfortable bedding, a little gem in the north of Mauritius.",
  },
  {
    name: "Nishaad Nowbuth",
    country: "Mauritius",
    quote:
      "We had a wonderful stay at this villa. It was exceptionally clean, well maintained, and equipped with plenty of amenities that made our stay comfortable and convenient. The host was very friendly, welcoming, and always available to help whenever needed. The location is excellent. It's easily accessible and conveniently close to shopping malls, beaches, and other attractions, making it a great base for exploring the area. Overall, we had a fantastic experience and would highly recommend this villa to anyone looking for a comfortable and enjoyable stay. We would definitely love to come back!",
  },
];

/**
 * Cards fade up one after another the first time the grid scrolls into view. They render
 * visible by default, so the reviews still show without JavaScript, when the grid is already
 * on screen at load, and for visitors who ask for reduced motion.
 */
function useRevealOnScroll() {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"static" | "waiting" | "shown">("static");

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    setState("waiting");
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setState("shown");
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, state };
}

export default function Reviews() {
  const { t } = useLang();
  const reveal = useRevealOnScroll();
  // Phones: long quotes are cut to six lines until "Read more" is tapped.
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  return (
    <section id="reviews" className="py-12 sm:py-20 bg-white scroll-mt-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 sm:mb-12">
          <p className="text-luxury-gold text-sm font-semibold tracking-widest uppercase mb-2">
            {t("Guest Reviews", "Avis des voyageurs")}
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-luxury-dark mb-4">
            {t('Rated 9.2/10, "Superb"', "Noté 9,2/10, « Fabuleux »")}
          </h2>
          <p className="text-gray-600">
            {t("Read verified guest reviews on", "Lisez les avis vérifiés sur")}{" "}
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-luxury-dark font-semibold underline decoration-luxury-gold underline-offset-4 hover:text-luxury-gold transition"
            >
              {t("Booking.com (9.2)", "Booking.com (9,2)")}
            </a>
            {", "}
            <a
              href={GOOGLE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-luxury-dark font-semibold underline decoration-luxury-gold underline-offset-4 hover:text-luxury-gold transition"
            >
              {t("Google (5.0)", "Google (5,0)")}
            </a>{" "}
            {t("and", "et")}{" "}
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-luxury-dark font-semibold underline decoration-luxury-gold underline-offset-4 hover:text-luxury-gold transition"
            >
              Facebook
            </a>
          </p>
        </div>

        <div
          ref={reveal.ref}
          className="phone-rail sm:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {reviews.map((r, i) => (
            <article
              key={r.name}
              style={reveal.state === "shown" ? { animationDelay: `${i * 120}ms` } : undefined}
              className={`bg-luxury-beige/40 border border-luxury-beige rounded-xl p-5 sm:p-6 shadow-sm hover:shadow-lg transition-shadow ${
                reveal.state === "waiting"
                  ? "opacity-0"
                  : reveal.state === "shown"
                    ? "animate-fade-in"
                    : ""
              }`}
            >
              <div className="flex mb-3" role="img" aria-label="5 out of 5 stars">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="h-4 w-4 fill-luxury-gold text-luxury-gold" aria-hidden />
                ))}
              </div>
              <blockquote
                className={`text-gray-700 italic mb-4 leading-relaxed ${
                  expanded.has(r.name) ? "" : "max-sm:line-clamp-6"
                }`}
              >
                "{r.quote}"
              </blockquote>
              {r.quote.length > 220 && !expanded.has(r.name) && (
                <button
                  type="button"
                  onClick={() => setExpanded((s) => new Set(s).add(r.name))}
                  className="-mt-2 mb-3 text-sm font-semibold text-luxury-gold sm:hidden"
                >
                  {t("Read more", "Lire la suite")}
                </button>
              )}
              <footer className="text-sm">
                <span className="font-semibold text-luxury-dark">{r.name}</span>
                <span className="text-gray-600"> · {r.country}</span>
              </footer>
            </article>
          ))}
        </div>

        <div className="text-center mt-6 sm:mt-10">
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-luxury-gold font-semibold hover:underline"
          >
            {t("Read all reviews on Booking.com →", "Voir tous les avis sur Booking.com →")}
          </a>
        </div>
      </div>
    </section>
  );
}
