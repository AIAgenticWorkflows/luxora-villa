import { useEffect, useRef, useState } from "react";
import { useLang } from "@/i18n/LanguageContext";

/**
 * 28-second vertical walkthrough with a presenter, one recording per language.
 * preload="none" keeps the page light: the video only downloads when someone taps play.
 */
export default function VideoTour() {
  const { t, lang } = useLang();
  const src = lang === "fr" ? "/videos/walkthrough-fr.mp4" : "/videos/walkthrough-en.mp4";
  // Browsers fetch a poster at once, wherever it is on the page, which delays the photo at the
  // top. So it is only set when the visitor scrolls near the video.
  const section = useRef<HTMLElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = section.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setNear(true);
      return;
    }
    const o = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setNear(true);
        o.disconnect();
      },
      { rootMargin: "800px 0px" },
    );
    o.observe(el);
    return () => o.disconnect();
  }, []);
  const poster = `/videos/walkthrough-${lang}.webp`;

  return (
    <section
      ref={section}
      id="video-tour"
      className="py-12 sm:py-20 bg-luxury-beige/40 scroll-mt-16"
    >
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="flex flex-col md:flex-row items-center gap-6 sm:gap-10 md:gap-16">
          <div className="md:w-1/2 text-center md:text-left">
            <p className="text-luxury-bronze text-sm font-semibold tracking-widest uppercase mb-2">
              {t("Video tour", "Visite en vidéo")}
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-luxury-dark mb-4">
              {t("Take a 30-second tour", "Visitez la villa en 30 secondes")}
            </h2>
            <p className="text-gray-600 text-base sm:text-lg">
              {t(
                "A short guided walkthrough of Luxora Villa, so you can see the space for yourself before you book.",
                "Une courte visite guidée de Luxora Villa, pour découvrir les lieux par vous-même avant de réserver.",
              )}
            </p>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <div className="w-full max-w-[220px] sm:max-w-[300px] rounded-3xl bg-luxury-dark p-2 shadow-2xl">
              <video
                key={src}
                className="block w-full aspect-[9/16] rounded-2xl bg-black object-cover"
                controls
                playsInline
                preload="none"
                poster={near ? poster : undefined}
                width={1080}
                height={1920}
                aria-label={t("Video tour of Luxora Villa", "Visite vidéo de Luxora Villa")}
              >
                <source src={src} type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
