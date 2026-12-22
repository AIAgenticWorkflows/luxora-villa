import { useCallback, useEffect, useRef, useState } from "react";
import { galleryImages, type GalleryImage, type ImageCategory } from "@/data/galleryData";
import { useLang } from "@/i18n/LanguageContext";

/** Small 4:3 version of a gallery photo for the grid; the full photo is only loaded in the viewer. */
function thumb(src: string, width: 400 | 800) {
  return src
    .replace("/lovable-uploads/", "/lovable-uploads/thumbs/")
    .replace(/\.\w+$/, `-${width}.webp`);
}

/** The home page shows the first photos and a button for the rest; phones show PHONE_PREVIEW. */
const PHONE_PREVIEW = 6;
/** Larger screens show this many there: one big photo and eight small ones fill three rows. */
const PREVIEW = 9;

export default function Gallery({ preview = false }: { preview?: boolean }) {
  const { t } = useLang();
  const [showAll, setShowAll] = useState(false);
  const [tab, setTab] = useState<ImageCategory>("all");
  const [lightbox, setLightbox] = useState<number | null>(null);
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

  const short = preview && !showAll;
  const mosaic = short && tab === "all";

  return (
    <section id="gallery" className="py-12 sm:py-20 bg-white scroll-mt-16">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-8 sm:mb-10">
          <p className="text-luxury-bronze text-sm font-semibold tracking-widest uppercase mb-2">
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
              className={`${short && idx >= PREVIEW ? "hidden" : short && idx >= PHONE_PREVIEW ? "max-sm:hidden" : ""} ${mosaic && idx === 0 ? "lg:col-span-2 lg:row-span-2 lg:aspect-auto" : ""} group relative overflow-hidden rounded-lg shadow-md hover:shadow-2xl transition-all aspect-[4/3] bg-luxury-beige`}
            >
              <img
                src={thumb(img.src, 800)}
                srcSet={`${thumb(img.src, 400)} 400w, ${thumb(img.src, 800)} 800w`}
                sizes={`(min-width: 1024px) ${mosaic && idx === 0 ? "50vw" : "25vw"}, (min-width: 640px) 33vw, 50vw`}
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

        {short && images.length > PHONE_PREVIEW && (
          <div className={`mt-5 sm:mt-8 text-center ${images.length > PREVIEW ? "" : "sm:hidden"}`}>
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
        <Viewer
          images={images}
          index={lightbox}
          onIndex={setLightbox}
          onClose={() => setLightbox(null)}
        />
      )}
    </section>
  );
}

/** How far (px) a finger has to drag a photo sideways before letting go moves to the next one. */
const SWIPE_THRESHOLD = 50;

/**
 * Full-screen photo viewer. Every photo opens in the same frame, whatever its shape: the photo is shown
 * whole, and a soft, blurred copy of it fills the rest of the frame. Photos slide like a native photo app:
 * the previous and next photos sit either side of the current one, and the row follows the finger.
 */
function Viewer({
  images,
  index,
  onIndex,
  onClose,
}: {
  images: GalleryImage[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const { t } = useLang();
  const n = images.length;
  /** Sideways drag in px while a finger is down. */
  const [drag, setDrag] = useState(0);
  /** idle: at rest. drag: following the finger. slide: animating to the next (1) or previous (-1) photo. snap: springing back. */
  const [mode, setMode] = useState<"idle" | "drag" | "slide" | "snap">("idle");
  const [dir, setDir] = useState<-1 | 0 | 1>(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const stripRef = useRef<HTMLDivElement>(null);

  const go = useCallback(
    (d: -1 | 1) => {
      if (n < 2) return;
      setDrag(0);
      setDir(d);
      setMode("slide");
    },
    [n],
  );

  const finish = () => {
    if (mode === "slide" && dir !== 0) onIndex((index + dir + n) % n);
    setDir(0);
    setDrag(0);
    setMode("idle");
  };

  // Safety net: if the slide animation never reports its end, finish it anyway.
  useEffect(() => {
    if (mode !== "slide" && mode !== "snap") return;
    const id = window.setTimeout(finish, 450);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [go, onClose]);

  // Keep the current photo's thumbnail in view in the strip.
  useEffect(() => {
    const strip = stripRef.current;
    const el = strip?.children[index] as HTMLElement | undefined;
    if (!strip || !el) return;
    strip.scrollTo({
      left: el.offsetLeft - (strip.clientWidth - el.clientWidth) / 2,
      behavior: "smooth",
    });
  }, [index]);

  const current = images[index];
  const caption = (img: GalleryImage) => t(img.alt, img.altFr ?? img.alt);
  // Previous, current and next photo side by side; the row is shifted so the current one is in view.
  const panels =
    n < 3 ? [current] : [images[(index - 1 + n) % n], current, images[(index + 1) % n]];
  const base = panels.length === 3 ? -100 : 0;
  const circle =
    "absolute z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/40 text-white/90 hover:bg-black/60 hover:text-white text-3xl leading-none pb-1 transition";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t("Photo viewer", "Visionneuse de photos")}
      className="fixed inset-0 z-[100] bg-neutral-950 flex flex-col animate-lightbox-fade"
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-4 sm:px-6 h-14 shrink-0">
        <span className="text-white/70 text-sm tracking-widest tabular-nums">
          {index + 1} / {n}
        </span>
        <button
          onClick={onClose}
          className="text-white/80 hover:text-white text-3xl leading-none p-2 -mr-2 transition-colors"
          aria-label={t("Close", "Fermer")}
        >
          ×
        </button>
      </div>

      <div
        className="relative flex-1 min-h-0 flex items-center overflow-hidden touch-pan-y"
        onTouchStart={(e) => {
          if (mode === "slide") return;
          touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        }}
        onTouchMove={(e) => {
          const s = touchStart.current;
          if (!s || mode === "slide" || panels.length < 3) return;
          const dx = e.touches[0].clientX - s.x;
          const dy = e.touches[0].clientY - s.y;
          if (mode !== "drag" && Math.abs(dx) < 8) return;
          if (mode !== "drag" && Math.abs(dy) > Math.abs(dx)) return;
          setMode("drag");
          setDrag(dx);
        }}
        onTouchEnd={() => {
          touchStart.current = null;
          if (mode !== "drag") return;
          if (drag <= -SWIPE_THRESHOLD) go(1);
          else if (drag >= SWIPE_THRESHOLD) go(-1);
          else {
            setDrag(0);
            setMode("snap");
          }
        }}
      >
        <div
          className="flex w-full h-full"
          style={{
            transform: `translateX(calc(${base - dir * 100}% + ${drag}px))`,
            transition:
              mode === "slide" || mode === "snap"
                ? "transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)"
                : "none",
          }}
          onTransitionEnd={(e) => {
            if (e.target === e.currentTarget) finish();
          }}
        >
          {panels.map((img) => (
            <div
              key={img.id}
              className="flex-none w-full h-full flex items-center justify-center sm:px-20"
              aria-hidden={img !== current}
            >
              <Frame img={img} alt={caption(img)} />
            </div>
          ))}
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            go(-1);
          }}
          className={`${circle} left-2 sm:left-5`}
          aria-label={t("Previous photo", "Photo précédente")}
        >
          ‹
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            go(1);
          }}
          className={`${circle} right-2 sm:right-5`}
          aria-label={t("Next photo", "Photo suivante")}
        >
          ›
        </button>
      </div>

      <p className="shrink-0 px-6 pt-3 pb-2 min-h-[3.75rem] text-center text-sm text-white/75 max-w-3xl mx-auto">
        {caption(current)}
      </p>

      {/* Thumbnail strip: jump straight to any photo. */}
      <div
        ref={stripRef}
        className="relative shrink-0 flex gap-2 overflow-x-auto px-4 pt-1 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {images.map((img, i) => (
          <button
            key={img.id}
            onClick={() => onIndex(i)}
            aria-label={caption(img)}
            aria-current={i === index}
            className={`flex-none h-12 sm:h-16 aspect-[4/3] overflow-hidden rounded transition first:ml-auto last:mr-auto ${
              i === index ? "ring-2 ring-luxury-gold opacity-100" : "opacity-50 hover:opacity-90"
            }`}
          >
            <img
              src={thumb(img.src, 400)}
              alt=""
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}

/**
 * A photo may be trimmed by up to this share to fill the frame edge to edge; beyond that it is shown whole.
 * The wide desktop frame allows more (so the two panoramic photos fill it); the square phone frame allows
 * little, so photos stay whole on a small screen.
 */
const MAX_TRIM_WIDE = 0.39;
const MAX_TRIM_SQUARE = 0.2;

/**
 * The viewer's frame: the same box for every photo (4:3 on desktop, square on phones). A photo close to the
 * frame's shape fills it edge to edge, trimmed around its `focus`; a photo of a very different shape
 * (a tall photo on desktop, a landscape one on a phone) is shown whole over a soft blurred copy of itself.
 */
function Frame({ img, alt }: { img: GalleryImage; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [fill, setFill] = useState(false);
  const [ratio, setRatio] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || ratio === null) return;
    const update = () => {
      const frame = el.clientWidth / el.clientHeight;
      if (!frame) return;
      const trim = 1 - Math.min(frame, ratio) / Math.max(frame, ratio);
      setFill(trim <= (frame >= 1.2 ? MAX_TRIM_WIDE : MAX_TRIM_SQUARE));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ratio]);

  const focus = `${(img.focus ?? 0.5) * 100}%`;
  return (
    <div
      ref={ref}
      className="relative w-full aspect-square max-h-full sm:w-auto sm:h-full sm:max-w-full sm:aspect-[4/3] overflow-hidden sm:rounded-lg bg-neutral-900"
      onClick={(e) => e.stopPropagation()}
    >
      <img
        src={thumb(img.src, 400)}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-50"
      />
      <img
        src={img.src}
        alt={alt}
        draggable={false}
        ref={(el) => {
          if (el?.complete && el.naturalHeight) setRatio(el.naturalWidth / el.naturalHeight);
        }}
        onLoad={(e) => setRatio(e.currentTarget.naturalWidth / e.currentTarget.naturalHeight)}
        style={fill ? { objectPosition: `${focus} ${focus}` } : undefined}
        className={`relative w-full h-full select-none ${fill ? "object-cover" : "object-contain"} ${ratio === null ? "opacity-0" : "opacity-100"} transition-opacity duration-200`}
      />
    </div>
  );
}
