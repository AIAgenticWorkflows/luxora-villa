import { useEffect, useState } from "react";
import { useLocation } from "@tanstack/react-router";
import { useLang } from "@/i18n/LanguageContext";
import { formatRs, nightlyRate } from "@/data/rates";

const LOWEST_RATE = Math.min(...Array.from({ length: 12 }, (_, m) => nightlyRate(m)));

/**
 * Phones only: a slim bar pinned to the bottom of the screen with the lowest
 * nightly rate and a "Check dates" button. It shows once the hero's own button
 * has scrolled away (or after a short scroll on pages without a hero) and hides
 * while the calendar or a quote form is on screen, so it never doubles up.
 */
export default function StickyBookingBar() {
  const { t, lang, localize } = useLang();
  const { pathname } = useLocation();
  const [pastHero, setPastHero] = useState(false);
  const [targetInView, setTargetInView] = useState(false);
  const hidden = pathname.includes("/guide");

  useEffect(() => {
    if (hidden || typeof IntersectionObserver === "undefined") return;
    setPastHero(false);
    setTargetInView(false);
    const observers: IntersectionObserver[] = [];

    const heroBtn = document.getElementById("hero-book");
    let onScroll: (() => void) | undefined;
    if (heroBtn) {
      const o = new IntersectionObserver(([e]) =>
        setPastHero(!e.isIntersecting && e.boundingClientRect.top < 0),
      );
      o.observe(heroBtn);
      observers.push(o);
    } else {
      onScroll = () => setPastHero(window.scrollY > 320);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    const targets = document.querySelectorAll("[data-booking-target]");
    if (targets.length) {
      const visible = new Set<Element>();
      const o = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) =>
            e.isIntersecting ? visible.add(e.target) : visible.delete(e.target),
          );
          setTargetInView(visible.size > 0);
        },
        { rootMargin: "0px 0px -20% 0px" },
      );
      targets.forEach((el) => o.observe(el));
      observers.push(o);
    }

    return () => {
      observers.forEach((o) => o.disconnect());
      if (onScroll) window.removeEventListener("scroll", onScroll);
    };
  }, [pathname, hidden]);

  const show = !hidden && pastHero && !targetInView;

  useEffect(() => {
    document.body.classList.toggle("has-booking-bar", show);
    return () => document.body.classList.remove("has-booking-bar");
  }, [show]);

  if (hidden) return null;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 sm:hidden border-t border-luxury-beige bg-white/95 backdrop-blur-md shadow-[0_-4px_16px_rgba(0,0,0,0.08)] transition-transform duration-300 ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      aria-hidden={!show}
    >
      <div className="flex items-center justify-between gap-3 px-4 py-2.5">
        <p className="leading-tight">
          <span className="block text-[11px] uppercase tracking-wider text-gray-500">
            {t("From", "À partir de")}
          </span>
          <span className="font-serif text-lg font-bold text-luxury-dark">
            {formatRs(LOWEST_RATE, lang)}
          </span>
          <span className="text-sm text-gray-600"> {t("/ night", "/ nuit")}</span>
        </p>
        <a
          href={localize("/availability")}
          tabIndex={show ? 0 : -1}
          onClick={(e) => {
            const calendar = document.getElementById("availability");
            if (!calendar) return;
            e.preventDefault();
            calendar.scrollIntoView({ behavior: "smooth" });
          }}
          className="inline-flex items-center justify-center rounded-md bg-luxury-gold px-6 py-3 text-base font-semibold text-white shadow hover:bg-luxury-gold/90 transition"
        >
          {t("Check dates", "Voir les dates")}
        </a>
      </div>
    </div>
  );
}
