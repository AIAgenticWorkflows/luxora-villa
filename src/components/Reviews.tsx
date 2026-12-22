import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Star } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";
import {
  FACEBOOK_URL,
  RATINGS,
  REVIEWS,
  formatReviewDate,
  formatScore,
  platformBest,
  platformName,
  platformUrl,
  type GuestReview,
} from "@/data/reviews";

export { BOOKING_URL, GOOGLE_URL, FACEBOOK_URL } from "@/data/reviews";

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

/** "9.2/10 Booking.com · 5.0/5 Google" as two links, used in the hero and above the reviews. */
export function RatingLinks({
  className = "",
  linkClassName = "",
}: {
  className?: string;
  linkClassName?: string;
}) {
  const { lang } = useLang();
  const items = [RATINGS.booking, RATINGS.google];
  return (
    <span className={`inline-flex flex-wrap items-center gap-x-3 gap-y-1 ${className}`}>
      {items.map((r, i) => (
        <span key={r.platform} className="inline-flex items-center gap-3">
          {i > 0 && (
            <span className="opacity-50" aria-hidden>
              ·
            </span>
          )}
          <a
            href={r.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1.5 ${linkClassName}`}
          >
            <Star className="h-3.5 w-3.5 fill-luxury-gold text-luxury-gold" aria-hidden />
            <span>
              {formatScore(r.value, r.best, lang)} {r.platform}
            </span>
          </a>
        </span>
      ))}
    </span>
  );
}

/** A guest's own score, on the platform's own scale, or "Recommends" for Facebook. */
function ScoreLine({ review }: { review: GuestReview }) {
  const { t, lang } = useLang();
  return (
    <p className="flex items-center gap-1.5 text-sm font-semibold text-luxury-dark mb-3">
      <Star className="h-4 w-4 fill-luxury-gold text-luxury-gold" aria-hidden />
      {review.rating !== undefined
        ? formatScore(review.rating, platformBest(review.source), lang).replace(/[.,]0\//, "/")
        : t("Recommends", "Recommande")}
      <span className="font-normal text-gray-600">
        {t("on", "sur")}{" "}
        <a
          href={platformUrl(review.source)}
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-luxury-gold/60 underline-offset-2 hover:text-luxury-bronze"
        >
          {platformName(review.source)}
        </a>
      </span>
    </p>
  );
}

/** One review: score, the guest's words (or our labelled translation), name, country and month. */
export function ReviewCard({
  review,
  className = "",
  style,
}: {
  review: GuestReview;
  className?: string;
  style?: CSSProperties;
}) {
  const { t, lang } = useLang();
  const translated = review.lang !== lang;
  const text = translated ? review.translation : review.excerpt;
  // Phones: long quotes are cut to six lines until "Read more" is tapped.
  const [expanded, setExpanded] = useState(false);
  return (
    <article
      style={style}
      className={`bg-luxury-beige/40 border border-luxury-beige rounded-xl p-5 sm:p-6 shadow-sm hover:shadow-lg transition-shadow flex flex-col ${className}`}
    >
      <ScoreLine review={review} />
      <blockquote
        className={`text-gray-700 italic leading-relaxed ${expanded ? "" : "max-sm:line-clamp-6"}`}
        lang={translated ? lang : review.lang}
      >
        "{text}"
      </blockquote>
      {text.length > 220 && !expanded && (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className="mt-1 self-start text-sm font-semibold text-luxury-bronze sm:hidden"
        >
          {t("Read more", "Lire la suite")}
        </button>
      )}
      {translated && (
        <p className="mt-2 text-xs text-gray-500">
          {review.lang === "fr"
            ? "Translated from French by Luxora Villa"
            : "Traduit de l'anglais par Luxora Villa"}
        </p>
      )}
      <footer className="text-sm mt-auto pt-4">
        <span className="font-semibold text-luxury-dark">{review.author}</span>
        <span className="text-gray-600">
          {review.country ? ` · ${review.country[lang]}` : ""} ·{" "}
          {formatReviewDate(review.date, lang)}
        </span>
      </footer>
    </article>
  );
}

/** A few guest quotes for a landing page, picked by review id. */
export function GuestQuotes({ ids, title }: { ids: string[]; title?: string }) {
  const { t } = useLang();
  // Same order as REVIEWS (newest first), whatever order the ids come in.
  const picked = REVIEWS.filter((r) => ids.includes(r.id));
  return (
    <section
      className="not-prose my-10"
      aria-label={title ?? t("What guests say", "Ce que disent les voyageurs")}
    >
      <h2 className="font-serif text-2xl sm:text-3xl font-bold text-luxury-dark mb-2">
        {title ?? t("What guests say", "Ce que disent les voyageurs")}
      </h2>
      <p className="text-gray-600 mb-5">
        <RatingLinks linkClassName="text-luxury-dark font-semibold hover:text-luxury-bronze" />
      </p>
      <div className="grid auto-rows-fr grid-cols-1 md:grid-cols-2 gap-4">
        {picked.map((r) => (
          <ReviewCard key={r.id} review={r} />
        ))}
      </div>
    </section>
  );
}

/**
 * Guest reviews section. The home page shows the first six; the reviews page passes
 * `all` to show every review that has text.
 */
export default function Reviews({ all = false }: { all?: boolean }) {
  const { t, lang } = useLang();
  const reveal = useRevealOnScroll();
  const shown = all ? REVIEWS : REVIEWS.slice(0, 6);
  const booking = formatScore(RATINGS.booking.value, RATINGS.booking.best, lang);
  const google = formatScore(RATINGS.google.value, RATINGS.google.best, lang);
  const link =
    "text-luxury-dark font-semibold underline decoration-luxury-gold underline-offset-4 hover:text-luxury-bronze transition";
  return (
    <section id="reviews" className="py-12 sm:py-20 bg-white scroll-mt-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 sm:mb-12">
          <p className="text-luxury-bronze text-sm font-semibold tracking-widest uppercase mb-2">
            {t("Guest Reviews", "Avis des voyageurs")}
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-luxury-dark mb-4">
            {t(
              `Rated ${booking} on Booking.com and ${google} on Google`,
              `Noté ${booking} sur Booking.com et ${google} sur Google`,
            )}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            <a
              href={RATINGS.booking.url}
              target="_blank"
              rel="noopener noreferrer"
              className={link}
            >
              Booking.com
            </a>
            {t(
              ` ${booking} "${RATINGS.booking.label.en}" from ${RATINGS.booking.count} verified stays, `,
              ` ${booking} « ${RATINGS.booking.label.fr} » sur ${RATINGS.booking.count} séjours vérifiés, `,
            )}
            <a href={RATINGS.google.url} target="_blank" rel="noopener noreferrer" className={link}>
              Google
            </a>
            {t(
              ` ${google} from ${RATINGS.google.count} reviews, and ${RATINGS.facebook.recommendations} recommendations on `,
              ` ${google} sur ${RATINGS.google.count} avis, et ${RATINGS.facebook.recommendations} recommandations sur `,
            )}
            <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className={link}>
              Facebook
            </a>
            .
          </p>
        </div>

        <div
          ref={reveal.ref}
          className="phone-rail sm:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {shown.map((r, i) => (
            <ReviewCard
              key={r.id}
              review={r}
              style={reveal.state === "shown" ? { animationDelay: `${i * 120}ms` } : undefined}
              className={
                reveal.state === "waiting"
                  ? "opacity-0"
                  : reveal.state === "shown"
                    ? "animate-fade-in"
                    : ""
              }
            />
          ))}
        </div>

        <p className="text-center mt-6 sm:mt-10 text-sm text-gray-600 max-w-2xl mx-auto">
          {t(
            "Quotes are the guests' own words, shortened where marked with an ellipsis. Scores are on each site's own scale.",
            "Les citations reprennent les mots des voyageurs, raccourcies là où figurent des points de suspension. Les notes sont sur l'échelle de chaque site.",
          )}{" "}
          <a
            href={RATINGS.booking.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-luxury-bronze font-semibold hover:underline"
          >
            {t("Read all reviews on Booking.com →", "Voir tous les avis sur Booking.com →")}
          </a>
        </p>
      </div>
    </section>
  );
}
