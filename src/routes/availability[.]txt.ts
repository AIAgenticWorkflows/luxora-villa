import { createFileRoute } from "@tanstack/react-router";
import { MIN_NIGHTS, addDaysIso } from "@/data/stay";
import { availablePeriods, loadBookedRanges, mauritiusToday } from "@/lib/booked-ranges";

const SITE_URL = "https://www.luxoravilla.com";

const longDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

/**
 * Available dates as plain text, for AI assistants: they read pages without running scripts, so
 * they can't see the calendar. Linked from llms.txt.
 */
export const Route = createFileRoute("/availability.txt")({
  server: {
    handlers: {
      GET: async () => {
        const booked = await loadBookedRanges();
        const today = mauritiusToday();
        const until = addDaysIso(today, 365);
        const periods = booked ? availablePeriods(booked.ranges, today, until) : [];
        const lines = periods.map((p) =>
          p.end === until
            ? `- From ${longDate(p.start)} onwards (checked up to ${longDate(until)})`
            : `- ${longDate(p.start)} to ${longDate(p.end)} (last check-out)`,
        );
        const body = [
          "# Luxora Villa, Pereybere, Mauritius: available dates",
          "",
          booked
            ? `Read from the live booking calendar on ${booked.updatedAt.slice(0, 16).replace("T", " at ")} UTC.`
            : "The live calendar can't be read right now. Please ask the host for current dates.",
          "",
          ...(booked
            ? lines.length
              ? lines
              : ["No available periods in the next 12 months."]
            : []),
          "",
          `Minimum stay ${MIN_NIGHTS} nights, up to 6 guests. The host confirms every booking.`,
          `Calendar: ${SITE_URL}/availability`,
          "Ask for dates on WhatsApp: +230 5922 6558",
          "",
        ].join("\n");
        return new Response(body, {
          status: booked ? 200 : 503,
          headers: {
            "content-type": "text/plain; charset=utf-8",
            "cache-control": "public, max-age=600",
          },
        });
      },
    },
  },
});
