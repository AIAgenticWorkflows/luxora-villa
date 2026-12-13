export type ImageCategory = "all" | "pool" | "exterior" | "interior";

export interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  /** French alt text, used on /fr. Falls back to the English alt when missing. */
  altFr?: string;
  category: Exclude<ImageCategory, "all">;
  /** Photos where the private pool is clearly in frame; shown under the "Private pool" tab. */
  pool?: boolean;
  /**
   * Where the 4:3 grid thumbnail is cut from the full photo, from 0 (top or left edge) to 1 (bottom or right edge).
   * Defaults to 0.5 (centre). Chosen photo by photo so the crop keeps the subject; re-run
   * scripts/gallery-thumbs.py after changing it or adding a photo.
   */
  focus?: number;
}

// Order (owner asked for the gallery to be polished, 13 December 2026): the first six are what phone visitors see
// on the home page, so they cover the pool, the villa, the living room, a bedroom, the kitchen and a bathroom.
// Then the outdoor spaces, the remaining rooms, second angles, evening shots and details.
// The first ten also feed the home page's structured data.
export const galleryImages: GalleryImage[] = [
  {
    id: 200,
    src: "/lovable-uploads/dining-pool-villa.webp",
    alt: "Outdoor dining table under the palms in front of the private pool and Luxora Villa, Pereybere",
    altFr:
      "Table à manger extérieure sous les palmiers, devant la piscine privée et Luxora Villa, Pereybère",
    category: "exterior",
    pool: true,
    focus: 0.4,
  },
  {
    id: 11,
    src: "/lovable-uploads/abb57903-7d11-459c-9ffe-7005a3f030b6.webp",
    alt: "The private swimming pool at Luxora Villa with sun loungers under the palms",
    altFr: "La piscine privée de Luxora Villa et ses transats sous les palmiers",
    category: "pool",
    pool: true,
    focus: 0,
  },
  {
    id: 203,
    src: "/lovable-uploads/living-room-pool-view.webp",
    alt: "Living room opening straight onto the private pool, Luxora Villa",
    altFr: "Salon ouvrant directement sur la piscine privée, Luxora Villa",
    category: "interior",
    pool: true,
  },
  {
    id: 202,
    src: "/lovable-uploads/bedroom-pool-view.webp",
    alt: "Bedroom with glass doors opening straight onto the private pool, Luxora Villa",
    altFr: "Chambre aux portes vitrées ouvrant directement sur la piscine privée, Luxora Villa",
    category: "interior",
    pool: true,
  },
  {
    id: 6,
    src: "/lovable-uploads/dining-kitchen-open-plan.webp",
    alt: "Glass dining table for six beside the fully equipped open plan kitchen at Luxora Villa",
    altFr: "Table en verre pour six à côté de la cuisine ouverte entièrement équipée, Luxora Villa",
    category: "interior",
  },
  {
    id: 7,
    src: "/lovable-uploads/bathroom-jacuzzi.webp",
    alt: "Bathroom with spa jacuzzi bath, twin basins and a handheld shower at Luxora Villa, Mauritius",
    altFr:
      "Salle de bain avec baignoire jacuzzi, double vasque et douchette, Luxora Villa, île Maurice",
    category: "interior",
  },
  {
    id: 100,
    src: "/lovable-uploads/villa-garden-balcony.webp",
    alt: "Luxora Villa, its palms and stone wall, with the stone path down to the private pool, Pereybere, Grand Baie",
    altFr:
      "Luxora Villa, ses palmiers et son mur en pierre, avec l'allée qui descend vers la piscine privée, Pereybère, Grand Baie",
    category: "exterior",
    pool: true,
  },
  {
    id: 205,
    src: "/lovable-uploads/dining-palms.webp",
    alt: "Outdoor dining table for six under the palms on the stone terrace at Luxora Villa",
    altFr: "Table extérieure pour six sous les palmiers, sur la terrasse en pierre de Luxora Villa",
    category: "exterior",
    focus: 0.6,
  },
  {
    id: 201,
    src: "/lovable-uploads/bedroom-balcony.webp",
    alt: "Sunlit upstairs bedroom opening onto a private balcony at Luxora Villa",
    altFr: "Chambre lumineuse à l'étage, ouverte sur un balcon privé, à Luxora Villa",
    category: "interior",
  },
  {
    id: 3,
    src: "/lovable-uploads/17d507de-ba3a-4058-abe3-c10f9cde1650.webp",
    alt: "Sunset over the lagoon near Luxora Villa, Pereybere, North Mauritius",
    altFr: "Coucher de soleil sur le lagon près de Luxora Villa, Pereybère, nord de l'île Maurice",
    category: "exterior",
  },
  {
    id: 12,
    src: "/lovable-uploads/e3a75e0b-1d08-435c-a198-a5bb92cd996e.webp",
    alt: "Tropical garden and private pool area at Luxora Villa seen from the rooftop",
    altFr: "Jardin tropical et espace piscine privée de Luxora Villa vus depuis le toit-terrasse",
    category: "exterior",
    pool: true,
  },
  {
    id: 207,
    src: "/lovable-uploads/kitchen-main.webp",
    alt: "Bright main kitchen with gas hob, oven, microwave and granite worktops at Luxora Villa",
    altFr:
      "Cuisine principale lumineuse avec plaque au gaz, four, micro-ondes et plans de travail en granit, Luxora Villa",
    category: "interior",
  },
  {
    id: 206,
    src: "/lovable-uploads/living-room-full.webp",
    alt: "Living room with a corner sofa, Smart TV and dining table at Luxora Villa",
    altFr: "Salon avec canapé d'angle, Smart TV et table à manger, Luxora Villa",
    category: "interior",
  },
  {
    id: 204,
    src: "/lovable-uploads/bedroom-dark-wardrobe.webp",
    alt: "Air-conditioned double bedroom with wardrobe and chest of drawers at Luxora Villa",
    altFr: "Chambre double climatisée avec armoire et commode, Luxora Villa",
    category: "interior",
  },
  {
    id: 8,
    src: "/lovable-uploads/8d3df2d7-ed3d-4430-9084-a928a3ae4679.webp",
    alt: "King-size bedroom with fitted wardrobes at Luxora Villa, Pereybere, Mauritius",
    altFr:
      "Chambre avec lit king-size et armoires encastrées, Luxora Villa, Pereybère, île Maurice",
    category: "interior",
    focus: 0.15,
  },
  {
    id: 209,
    src: "/lovable-uploads/bathroom-twin-vanity.webp",
    alt: "Bathroom with twin basins and a large mirror at Luxora Villa",
    altFr: "Salle de bain avec double vasque et grand miroir, Luxora Villa",
    category: "interior",
  },
  {
    id: 208,
    src: "/lovable-uploads/kitchen-second.webp",
    alt: "Second kitchen with kettle, air fryer, rice cooker and coffee machine, in addition to the main kitchen at Luxora Villa",
    altFr:
      "Seconde cuisine avec bouilloire, friteuse à air, cuiseur à riz et machine à café, en plus de la cuisine principale, Luxora Villa",
    category: "interior",
  },
  {
    id: 101,
    src: "/lovable-uploads/villa-pool-exterior.webp",
    alt: "Private pool and sun terrace in front of Luxora Villa, Grand Baie, Mauritius",
    altFr: "Piscine privée et terrasse ensoleillée devant Luxora Villa, Grand Baie, île Maurice",
    category: "pool",
    pool: true,
  },
  {
    id: 210,
    src: "/lovable-uploads/pool-night-lights.webp",
    alt: "The private pool lit up at night under the palms at Luxora Villa",
    altFr: "La piscine privée illuminée la nuit sous les palmiers, Luxora Villa",
    category: "pool",
    pool: true,
    focus: 0.15,
  },
  {
    id: 214,
    src: "/lovable-uploads/garden-palms-night.webp",
    alt: "The walled tropical garden at night, palms softly uplit and torch lights glowing on the white wall, Luxora Villa",
    altFr:
      "Le jardin tropical clos la nuit, palmiers éclairés en douceur et torches allumées sur le mur blanc, Luxora Villa",
    category: "exterior",
  },
  {
    id: 211,
    src: "/lovable-uploads/garden-torch-lights.webp",
    alt: "Garden torch lights glowing among the palms in the evening at Luxora Villa",
    altFr: "Torches de jardin allumées parmi les palmiers le soir, Luxora Villa",
    category: "exterior",
  },
  {
    id: 212,
    src: "/lovable-uploads/mountain-view.webp",
    alt: "Mountain view close to Luxora Villa in the north of Mauritius",
    altFr: "Vue sur la montagne près de Luxora Villa, dans le nord de l'île Maurice",
    category: "exterior",
  },
  {
    id: 215,
    src: "/lovable-uploads/luxora-coaster.webp",
    alt: "Wooden coasters printed with the Luxora name, on a glass table at Luxora Villa",
    altFr: "Sous-verres en bois au nom de Luxora, sur une table en verre à Luxora Villa",
    category: "interior",
  },
  {
    id: 213,
    src: "/lovable-uploads/seashell-wall-art.webp",
    alt: "Seashell and starfish wall art in the stairwell at Luxora Villa",
    altFr: "Tableau de coquillages et d'étoile de mer dans la cage d'escalier de Luxora Villa",
    category: "interior",
  },
];
