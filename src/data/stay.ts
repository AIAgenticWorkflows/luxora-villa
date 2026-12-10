/**
 * Stay rules shared by the availability calendar, the quote form, the free-dates band
 * and the site text. Change MIN_NIGHTS here if the minimum stay ever changes, then
 * update the wording in FAQ.tsx, ContactPage.tsx and public/llms*.txt to match.
 */
export const MIN_NIGHTS = 2;

/** Adds days to an ISO date (YYYY-MM-DD) and returns an ISO date, without time-zone drift. */
export function addDaysIso(iso: string, days: number) {
  const [y, m, d] = iso.split("-").map(Number);
  const t = new Date(Date.UTC(y, m - 1, d + days));
  return t.toISOString().slice(0, 10);
}
