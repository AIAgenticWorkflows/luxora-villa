import { useCallback, useEffect, useRef, useState } from "react";
import { galleryImages, type ImageCategory } from "@/data/galleryData";
import { useLang } from "@/i18n/LanguageContext";

/** Small 4:3 version of a gallery photo for the grid; the full photo is only loaded in the viewer. */
function thumb(src: string, width: 400 | 800) {
  return src
    .replace("/lovable-uploads/", "/lovable-uploads/thumbs/")
    .replace(/\.\w+$/, `-${width}.webp`);
}

/** On phones the home page shows the first PHONE_PREVIEW photos and a button for the rest. */
const PHONE_PREVIEW = 6;

export default function Gallery({ preview = false }: { preview?: boolean }) {
  const { t } = useLang();
  const [showAll, setShowAll] = useState(false);
  const [tab, setTab] = useState<ImageCategory>("all");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [slideDir, setSlideDir] = useState<"left" | "right">("right");
  const touchStartX = useRef<number | null>(null);

  const tabs: { id: ImageCategory; label: string }[] = [
    { id: "all", label: t("All", "Tout") },
    { id: "pool", label: t("Private pool", "Piscine privée") },
    { id: "exterior", label: t("Exterior", "Extérieur") },
    { id: "interior", label: t("Interior", "Intérieur") },
  ];

  const images =
    tab === "all"
      ? galleryImages
      : tab === "pool"
        ? galleryImages.filter((i) => i.pool)
        : galleryImages.filter((i) => i.category === tab);

  const goPrev = useCallback(() => {
    setSlideDir("left");
    setLightbox((i) => (i === null ? i : (i - 1 + images.length) % images.length));
  }, [images.length]);

  const goNext = useCallback(() => {
    setSlideDir("right");
    setLightbox((i) => (i === null ? i : (i + 1) % images.length));
  }, [images.length]);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      else if (e.key === "ArrowLeft") goPrev();
      else if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, goPrev, goNext]);

  return (
    <section id="gallery" className="py-12 sm:py-20 bg-white scroll-mt-16">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-8 sm:mb-10">
          <p className="text-luxury-gold text-sm font-semibold tracking-widest uppercase mb-2">
            {t("Gallery", "Galerie")}
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-luxury-dark mb-4">
            {t(
              "Your private pool villa in Grand Baie",
              "Votre villa avec piscine privée à Grand Baie",
            )}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-base sm:text-lg">
            {t(
              "Your own private pool, all to yourselves: sun loungers, a shaded lounge and outdoor dining on the terrace, with the living room and master bedroom opening straight onto the water. Then the rooftop terrace, kitchen and light-filled bedrooms.",
              "Votre piscine privée, rien que pour vous : transats, salon ombragé et repas en terrasse, avec le salon et la chambre principale qui s'ouvrent directement sur l'eau. Puis le toit-terrasse, la cuisine et les chambres lumineuses.",
            )}
          </p>
        </div>

        <div className="flex justify-center gap-2 mb-5 sm:mb-8 flex-wrap">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition ${
                tab === t.id
                  ? "bg-luxury-blue text-white shadow"
                  : "bg-luxury-beige text-luxury-dark hover:bg-luxury-beige/70"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {images.map((img, idx) => (
            <button
              key={img.id}
              onClick={() => setLightbox(idx)}
              className={`${preview && !showAll && idx >= PHONE_PREVIEW ? "max-sm:hidden" : ""} group relative overflow-hidden rounded-lg shadow-md hover:shadow-2xl transition-all aspect-[4/3] bg-luxury-beige`}
            >
              <img
                src={thumb(img.src, 800)}
                srcSet={`${thumb(img.src, 400)} 400w, ${thumb(img.src, 800)} 800w`}
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                alt={t(img.alt, img.altFr ?? img.alt)}
                loading="lazy"
                decoding="async"
                width={400}
                height={300}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </button>
          ))}
        </div>

        {preview && !showAll && images.length > PHONE_PREVIEW && (
          <div className="mt-5 text-center sm:hidden">
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="inline-flex items-center justify-center rounded-md border border-luxury-dark/20 px-5 py-2.5 text-sm font-semibold text-luxury-dark hover:bg-luxury-beige/60 transition"
            >
              {t(`See all ${images.length} photos`, `Voir les ${images.length} photos`)}
            </button>
          </div>
        )}
      </div>

      {lightbox !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 animate-lightbox-fade"
          onClick={() => setLightbox(null)}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(dx) > 40) {
              if (dx < 0) goNext();
              else goPrev();
            }
          }}
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-4 right-4 z-10 text-white/80 hover:text-white text-3xl leading-none p-2 transition-colors"
            aria-label="Close"
          >
            ×
          </button>
          <div className="absolute top-4 left-1/2 -translate-x-1/2 text-white/70 text-sm tracking-widest">
            {lightbox + 1} / {images.length}
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            className="absolute left-2 sm:left-6 z-10 text-white/80 hover:text-white text-4xl p-3 transition-all hover:scale-110"
            aria-label="Previous image"
          >
            ‹
          </button>
          <img
            key={images[lightbox].id}
            src={images[lightbox].src}
            alt={t(images[lightbox].alt, images[lightbox].altFr ?? images[lightbox].alt)}
            className={`max-h-[85vh] max-w-full object-contain rounded ${
              slideDir === "right" ? "animate-slide-from-right" : "animate-slide-from-left"
            }`}
            onClick={(e) => e.stopPropagation()}
          />
          <button
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            className="absolute right-2 sm:right-6 z-10 text-white/80 hover:text-white text-4xl p-3 transition-all hover:scale-110"
            aria-label="Next image"
          >
            ›
          </button>
        </div>
      )}
    </section>
  );
}
