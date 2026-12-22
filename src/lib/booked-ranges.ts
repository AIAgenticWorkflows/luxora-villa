import { addDaysIso, MIN_NIGHTS } from "@/data/stay";

/** Booked nights: start is the first night, end is the departure day (not booked). ISO dates. */
export type BookedRange = { start: string; end: string };

const DEFAULT_ICAL_URL =
  "https://ical.booking.com/v1/export?t=4946a405-b8c9-4524-a1d9-6cdd47d03e85";

/** How long the last calendar that loaded may stand in when Booking.com doesn't answer. */
const MAX_STALE_MS = 6 * 60 * 60 * 1000;
let lastGood: { ranges: BookedRange[]; at: number } | undefined;

function toISO(dt: string): string | null {
  // Accepts YYYYMMDD or YYYYMMDDTHHMMSSZ
  const m = dt.match(/^(\d{4})(\d{2})(\d{2})/);
  return m ? `${m[1]}-${m[2]}-${m[3]}` : null;
}

function parseICal(text: string): BookedRange[] {
  const ranges: BookedRange[] = [];
  // Unfold lines (RFC5545: continuation lines start with space/tab)
  const unfolded = text.replace(/\r?\n[ \t]/g, "");
  for (const b of unfolded.split(/BEGIN:VEVENT/i).slice(1)) {
    const start = toISO(b.match(/DTSTART[^:]*:([^\r\n]+)/i)?.[1].trim() ?? "");
    const end = toISO(b.match(/DTEND[^:]*:([^\r\n]+)/i)?.[1].trim() ?? "");
    if (start && end) ranges.push({ start, end });
  }
  return ranges;
}

async function fetchFeed(url: string): Promise<BookedRange[]> {
  const res = await fetch(url, { headers: { "user-agent": "LuxoraVilla/1.0" } });
  if (!res.ok) throw new Error(`Failed to fetch calendar: ${res.status}`);
  const text = await res.text();
  // An error page served with status 200 must not read as "nothing is booked".
  if (!/BEGIN:VCALENDAR/i.test(text)) throw new Error("Calendar feed is not iCal");
  return parseICal(text);
}

/** Today's date in Mauritius (UTC+4 all year). */
export function mauritiusToday(now = Date.now()) {
  return new Date(now + 4 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

/**
 * Booked nights from the Booking.com calendar, plus today and tomorrow, which are always closed.
 * Returns null when a calendar can't be read, so callers never show booked nights as available.
 */
export async function loadBookedRanges(): Promise<{
  ranges: BookedRange[];
  updatedAt: string;
} | null> {
  // Several addresses may be given, separated by commas, semicolons or spaces.
  const urls = (process.env.BOOKING_ICAL_URL || DEFAULT_ICAL_URL).split(/[,;\s]+/).filter(Boolean);
  try {
    const feeds = await Promise.all(urls.map(fetchFeed));
    lastGood = { ranges: feeds.flat(), at: Date.now() };
  } catch (error) {
    console.error("Error reading the booking calendar:", error);
    if (!lastGood || Date.now() - lastGood.at > MAX_STALE_MS) return null;
  }
  const today = mauritiusToday();
  const all = [...lastGood.ranges, { start: today, end: addDaysIso(today, 2) }];
  const unique = new Map(all.map((r) => [`${r.start}_${r.end}`, r]));
  return {
    ranges: [...unique.values()].sort((a, b) => a.start.localeCompare(b.start)),
    updatedAt: new Date(lastGood.at).toISOString(),
  };
}

/** Periods between `from` and `to` with no booked night, long enough for the minimum stay. */
export function availablePeriods(ranges: BookedRange[], from: string, to: string): BookedRange[] {
  const periods: BookedRange[] = [];
  let cursor = from;
  for (const r of [...ranges].sort((a, b) => a.start.localeCompare(b.start))) {
    if (r.end <= cursor) continue;
    if (r.start >= to) break;
    if (r.start > cursor) periods.push({ start: cursor, end: r.start });
    cursor = r.end;
  }
  if (cursor < to) periods.push({ start: cursor, end: to });
  return periods.filter((p) => addDaysIso(p.start, MIN_NIGHTS) <= p.end);
}
