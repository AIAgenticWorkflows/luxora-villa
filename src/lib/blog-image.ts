const SITE_URL = "https://www.luxoravilla.com";

/** Article photos are either our own files ("/lovable-uploads/...") or full Unsplash addresses. */
const isRemote = (src: string) => src.startsWith("https://");

/** Full address of an article photo, for share previews and structured data. */
export function absoluteImage(src: string) {
  return isRemote(src) ? src : `${SITE_URL}${src}`;
}

const SIZES = "(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw";

/** Card photo props: Unsplash resizes on request, so phones and cards don't fetch the 1200 px file. */
export function cardImage(src: string) {
  if (!isRemote(src)) {
    // Our own photos have ready-made 400 and 800 px copies in the thumbs folder.
    const thumb = (w: number) =>
      src.replace("/lovable-uploads/", "/lovable-uploads/thumbs/").replace(/\.\w+$/, `-${w}.webp`);
    return { src: thumb(800), srcSet: `${thumb(400)} 400w, ${thumb(800)} 800w`, sizes: SIZES };
  }
  const at = (w: number) => src.replace(/([?&])w=\d+/, `$1w=${w}`);
  return {
    src: at(800),
    srcSet: [400, 800, 1200].map((w) => `${at(w)} ${w}w`).join(", "),
    sizes: SIZES,
  };
}
