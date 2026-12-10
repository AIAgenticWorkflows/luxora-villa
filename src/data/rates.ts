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
