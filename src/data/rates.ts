/**
 * Nightly rates in Mauritian rupees: Rs 8,500 February to June, Rs 9,000 July to
 * October, Rs 10,000 November to January. Used for the calendar's estimated total.
 */

/** Rate for one night, from the month (0 = January) the night starts in. */
export function nightlyRate(month: number) {
  if (month >= 1 && month <= 5) return 8500;
  if (month >= 6 && month <= 9) return 9000;
  return 10000;
}

/** "Rs 8,500" in English, "Rs 8 500" in French. */
export function formatRs(amount: number, lang: string) {
  return `Rs ${amount.toLocaleString(lang === "fr" ? "fr-FR" : "en-GB")}`;
}

/** formatRs with ordinary spaces, so text matches the hand-written copy ("Rs 8 500"). */
const plainRs = (amount: number, lang: string) =>
  formatRs(amount, lang).replace(/[\u202f\u00a0]/g, " ");

/** schema.org priceRange for the VacationRental, e.g. "Rs 8,500 to Rs 10,000 per night". */
export function priceRange(lang: string) {
  const all = Array.from({ length: 12 }, (_, m) => nightlyRate(m));
  const lo = plainRs(Math.min(...all), lang);
  const hi = plainRs(Math.max(...all), lang);
  return lang === "fr" ? `${lo} à ${hi} par nuit` : `${lo} to ${hi} per night`;
}
