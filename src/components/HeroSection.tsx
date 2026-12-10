import { Star } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";
import { BOOKING_URL, GOOGLE_URL } from "./Reviews";
import SectionLink from "./SectionLink";
import { HERO_IMAGE } from "@/lib/hero-image";

export default function HeroSection() {
  const { t, localize } = useLang();
  return (
    <header id="top" className="relative h-[100svh] min-h-[600px] w-full">
      <div className="absolute inset-0">
        <picture>
          <source media="(max-width: 640px)" srcSet={HERO_IMAGE.mobileAvif} type="image/avif" />
          <source media="(max-width: 640px)" srcSet={HERO_IMAGE.mobileWebp} type="image/webp" />
          <source srcSet={HERO_IMAGE.desktopAvif} type="image/avif" />
          <img
            src={HERO_IMAGE.desktopWebp}
            alt="Luxora Villa, a luxury private pool villa in Grand Baie, North Mauritius"
            className="w-full h-full object-cover"
            width={1920}
            height={1280}
            fetchPriority="high"
          />
        </picture>
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/35 to-black/70"
          aria-hidden
        />
      </div>

      <div className="relative h-full flex items-center pt-24 sm:pt-0">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl animate-fade-in">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-5 text-xs sm:text-sm font-semibold tracking-widest uppercase text-white/90">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white transition"
              >
                <Star className="h-3.5 w-3.5 fill-luxury-gold text-luxury-gold" aria-hidden />
                {t("9.2 Booking.com", "9,2 Booking.com")}
              </a>
              <span className="text-white/50" aria-hidden>
                ·
              </span>
              <a
                href={GOOGLE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white transition"
              >
                <Star className="h-3.5 w-3.5 fill-luxury-gold text-luxury-gold" aria-hidden />
                {t("5.0 Google", "5,0 Google")}
              </a>
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white font-serif font-bold leading-tight mb-4">
              {t(
                "Luxury Private Pool Villa in Grand Baie, Mauritius",
                "Location villa avec piscine privée à Grand Baie, Île Maurice",
              )}
            </h1>
            <p className="text-xl md:text-2xl text-white/95 font-serif mb-8">
              {t(
                "Private pool · 3 Bedrooms · Premium Holiday Villa in Mauritius",
                "Piscine privée · 3 chambres · Villa de vacances de prestige à l'Île Maurice",
              )}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              {/* Scrolls to the calendar on this page; the link itself is the fallback. */}
              <a
                id="hero-book"
                href={localize("/availability")}
                onClick={(e) => {
                  const calendar = document.getElementById("availability");
                  if (!calendar) return;
                  e.preventDefault();
                  calendar.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center justify-center rounded-md bg-luxury-gold px-8 py-4 text-base sm:text-lg font-semibold text-white shadow-lg hover:bg-luxury-gold/90 hover:-translate-y-0.5 transition"
              >
                {t("Check availability", "Voir les disponibilités")}
              </a>

              <SectionLink
                id="gallery"
                className="inline-flex items-center justify-center rounded-md bg-white/10 backdrop-blur border border-white/40 px-8 py-4 text-base sm:text-lg font-semibold text-white hover:bg-white/20 transition"
              >
                {t("Explore the Villa", "Découvrir la villa")}
              </SectionLink>
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" })}
        aria-label="Scroll to gallery"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/90 animate-bounce"
      >
        <svg
          className="h-8 w-8"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </button>
    </header>
  );
}
