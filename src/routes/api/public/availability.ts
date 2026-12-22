import { createFileRoute } from "@tanstack/react-router";
import { loadBookedRanges } from "@/lib/booked-ranges";

export const Route = createFileRoute("/api/public/availability")({
  server: {
    handlers: {
      GET: async () => {
        const booked = await loadBookedRanges();
        return new Response(
          JSON.stringify(
            booked
              ? { status: "ok", ...booked }
              : { status: "error", ranges: [], updatedAt: new Date().toISOString() },
          ),
          {
            headers: {
              "content-type": "application/json",
              "cache-control": "no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0",
            },
          },
        );
      },
    },
  },
});
