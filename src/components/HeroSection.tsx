import { Star } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";
import { BookingIcon, FacebookIcon, GoogleIcon } from "./BrandIcons";
import { BOOKING_URL, FACEBOOK_URL, GOOGLE_URL } from "./Reviews";
import SectionLink from "./SectionLink";
import { whatsappUrl } from "./WhatsAppButton";

export default function HeroSection() {
  const { t, lang } = useLang();
  return (
    <header id="top" className="relative h-[100svh] min-h-[600px] w-full">
      <div className="absolute inset-0">
        <picture>
          <source
            media="(max-width: 640px)"
            srcSet="/lovable-uploads/villa-garden-balcony-hero-mobile.webp"
            type="image/webp"
          />
          <img
            src="/lovable-uploads/villa-garden-balcony-hero.webp"
            alt="Luxora Villa, a luxury private pool villa in Grand Baie, North Mauritius"
            className="w-full h-full object-cover"
            width={1920}
            height={1280}
            fetchPriority="high"
            decoding="async"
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
            <ul
              aria-label={t("Guest ratings", "Notes des voyageurs")}
              className="flex flex-wrap items-center gap-2 mb-5 text-xs sm:text-sm font-semibold text-white"
            >
              <li>
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm bg-luxury-gold/95 px-3 py-1.5 hover:bg-luxury-gold transition"
                >
                  <BookingIcon className="h-5 w-5" />
                  {t("9.2/10 Superb · Booking.com", "9,2/10 Fabuleux · Booking.com")}
                </a>
              </li>
              <li>
                <a
                  href={GOOGLE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm bg-white/15 backdrop-blur border border-white/30 px-3 py-1.5 hover:bg-white/25 transition"
                >
                  <span className="grid place-items-center h-5 w-5 rounded-full bg-white">
                    <GoogleIcon className="h-3.5 w-3.5" />
                  </span>
                  <span className="flex" role="img" aria-label={t("5 out of 5 stars", "5 étoiles sur 5")}>
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-luxury-gold text-luxury-gold" aria-hidden />
                    ))}
                  </span>
                  5.0 · Google
                </a>
              </li>
              <li>
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm bg-white/15 backdrop-blur border border-white/30 px-3 py-1.5 hover:bg-white/25 transition"
                >
                  <FacebookIcon className="h-5 w-5" />
                  {t("Facebook reviews", "Avis Facebook")}
                </a>
              </li>
            </ul>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white font-serif font-bold leading-tight mb-4">
              {t(
                "Luxury Private Pool Villa in Grand Baie, Mauritius",
                "Location villa avec piscine privée à Grand Baie, Île Maurice",
              )}
            </h1>
            <p className="text-xl md:text-2xl text-white/95 font-serif mb-3">
              {t(
                "Private pool · 3 Bedrooms · Premium Holiday Villa in Mauritius",
                "Piscine privée · 3 chambres · Villa de vacances de prestige à l'Île Maurice",
              )}
            </p>
            <p className="text-base md:text-lg text-white/90 mb-8 max-w-2xl">
              {t(
                "Experience the finest villa Mauritius has to offer. Luxora Villa is a brand new 3-bedroom luxury villa with private pool, jacuzzi, and rooftop terrace, located in Pereybere, Grand Baie. Just minutes from white sandy beaches, top restaurants, and nightlife.",
                "Découvrez la plus belle villa de l'Île Maurice. Luxora Villa est une villa de luxe neuve de 3 chambres avec piscine privée, jacuzzi et toit-terrasse située à Pereybère, Grand Baie, à quelques minutes des plages de sable blanc et des meilleurs restaurants.",
              )}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={whatsappUrl(lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-md bg-luxury-gold px-8 py-4 text-base sm:text-lg font-semibold text-white shadow-lg hover:bg-luxury-gold/90 hover:-translate-y-0.5 transition"
              >
                {t("Book Now", "Réserver")}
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
