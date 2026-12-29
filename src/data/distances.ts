/**
 * Driving distances from the villa pin (-20.003798, 57.607427), measured on Google Maps on
 * 10 December 2026 around midday. Times are typical and vary with traffic. Pereybere Beach is
 * 6 minutes, the figure the owner uses (29 December 2026).
 */
export interface Distance {
  id: string;
  name: { en: string; fr: string };
  km: number;
  /** Typical drive time in minutes. */
  min: number;
  kind: "beach" | "town" | "shopping" | "sight" | "airport";
}

export const DISTANCES: Distance[] = [
  {
    id: "pereybere-beach",
    name: { en: "Pereybere Public Beach", fr: "Plage publique de Pereybère" },
    km: 3.3,
    min: 6,
    kind: "beach",
  },
  {
    id: "super-u",
    name: { en: "Super U Grand Baie (supermarket)", fr: "Super U Grand Baie (supermarché)" },
    km: 2.9,
    min: 7,
    kind: "shopping",
  },
  {
    id: "cap-malheureux",
    name: { en: "Cap Malheureux red-roofed church", fr: "Église au toit rouge de Cap Malheureux" },
    km: 3.1,
    min: 8,
    kind: "sight",
  },
  {
    id: "bain-boeuf",
    name: { en: "Bain Boeuf Public Beach", fr: "Plage publique de Bain Bœuf" },
    km: 3.3,
    min: 8,
    kind: "beach",
  },
  {
    id: "sunset-boulevard",
    name: {
      en: "Sunset Boulevard, Grand Baie (shops, boat trips)",
      fr: "Sunset Boulevard, Grand Baie (boutiques, sorties en mer)",
    },
    km: 3.1,
    min: 9,
    kind: "town",
  },
  {
    id: "grand-baie-beach",
    name: { en: "Grand Baie Public Beach", fr: "Plage publique de Grand Baie" },
    km: 4.8,
    min: 9,
    kind: "beach",
  },
  {
    id: "la-croisette",
    name: { en: "La Croisette mall, Grand Baie", fr: "Centre commercial La Croisette, Grand Baie" },
    km: 3.8,
    min: 10,
    kind: "shopping",
  },
  {
    id: "la-cuvette",
    name: { en: "La Cuvette beach", fr: "Plage de La Cuvette" },
    km: 4.9,
    min: 10,
    kind: "beach",
  },
  {
    id: "mont-choisy",
    name: { en: "Mont Choisy Beach", fr: "Plage de Mont Choisy" },
    km: 8.7,
    min: 17,
    kind: "beach",
  },
  {
    id: "airport",
    name: { en: "SSR International Airport", fr: "Aéroport international SSR" },
    km: 70.5,
    min: 70,
    kind: "airport",
  },
];

export function distancesFor(ids: string[]) {
  return ids.map((id) => {
    const d = DISTANCES.find((x) => x.id === id);
    if (!d) throw new Error(`Unknown distance ${id}`);
    return d;
  });
}
