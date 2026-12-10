/**
 * Home page hero photo. AVIF first (about 140 KB on desktop, 64 KB on phones), with WebP
 * for the few browsers without AVIF. Only the home pages (/ and /fr) preload it, so other
 * pages don't download a photo they never show.
 */
export const HERO_IMAGE = {
  desktopAvif: "/lovable-uploads/villa-garden-balcony-hero.avif",
  desktopWebp: "/lovable-uploads/villa-garden-balcony-hero.webp",
  mobileAvif: "/lovable-uploads/villa-garden-balcony-hero-mobile.avif",
  mobileWebp: "/lovable-uploads/villa-garden-balcony-hero-mobile.webp",
};

/** Same breakpoint as the <picture> sources in HeroSection. */
export const heroPreloadLinks = [
  {
    rel: "preload",
    as: "image",
    type: "image/avif",
    href: HERO_IMAGE.mobileAvif,
    media: "(max-width: 640px)",
    fetchPriority: "high" as const,
  },
  {
    rel: "preload",
    as: "image",
    type: "image/avif",
    href: HERO_IMAGE.desktopAvif,
    media: "(min-width: 641px)",
    fetchPriority: "high" as const,
  },
];
