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
          aria-label={t("Photo viewer", "Visionneuse de photos")}
          className="fixed inset-0 z-[100] bg-neutral-950 flex flex-col animate-lightbox-fade"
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
          <div className="flex items-center justify-between px-4 sm:px-6 h-14 shrink-0">
            <span className="text-white/70 text-sm tracking-widest tabular-nums">
              {lightbox + 1} / {images.length}
            </span>
            <button
              onClick={() => setLightbox(null)}
              className="text-white/80 hover:text-white text-3xl leading-none p-2 -mr-2 transition-colors"
              aria-label={t("Close", "Fermer")}
            >
              ×
            </button>
          </div>

          {/* Every photo opens in the same frame, whatever its shape: the photo is shown whole,
              and a soft, blurred copy of it fills the rest of the frame. */}
          <div className="relative flex-1 min-h-0 flex items-center justify-center sm:px-20">
            <div
              key={images[lightbox].id}
              className={`relative w-full aspect-[4/5] max-h-full sm:aspect-auto sm:h-full max-w-6xl overflow-hidden sm:rounded-lg bg-neutral-900 ${
                slideDir === "right" ? "animate-slide-from-right" : "animate-slide-from-left"
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={thumb(images[lightbox].src, 400)}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-50"
              />
              <img
                src={images[lightbox].src}
                alt={t(images[lightbox].alt, images[lightbox].altFr ?? images[lightbox].alt)}
                className="relative w-full h-full object-contain"
              />
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              className="absolute left-2 sm:left-5 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/40 text-white/90 hover:bg-black/60 hover:text-white text-3xl leading-none pb-1 transition"
              aria-label={t("Previous photo", "Photo précédente")}
            >
              ‹
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              className="absolute right-2 sm:right-5 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/40 text-white/90 hover:bg-black/60 hover:text-white text-3xl leading-none pb-1 transition"
              aria-label={t("Next photo", "Photo suivante")}
            >
              ›
            </button>
          </div>

          <p className="shrink-0 px-6 py-4 sm:py-5 min-h-[4.5rem] text-center text-sm text-white/75 max-w-3xl mx-auto">
            {t(images[lightbox].alt, images[lightbox].altFr ?? images[lightbox].alt)}
          </p>

          {/* Load the next and previous photos ahead, so moving through the gallery is instant. */}
          <div className="hidden" aria-hidden="true">
            <img src={images[(lightbox + 1) % images.length].src} alt="" />
            <img src={images[(lightbox - 1 + images.length) % images.length].src} alt="" />
          </div>
        </div>
      )}
    </section>
  );
}
