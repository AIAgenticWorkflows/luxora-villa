/**
 * Thin wrappers around the tracking helpers defined inline in __root.tsx
 * (window.luxoraTrack / window.luxoraLead). They do nothing on the server,
 * on the guest guide, or if the Google tag is blocked.
 *
 * Lead methods: whatsapp, quote_form, calendar_request, free_dates, phone,
 * email, booking_com. Each lead is sent to Google Analytics as
 * "generate_lead" (with a "method" parameter) and as "lead_<method>".
 */
type TrackWindow = Window & {
  luxoraTrack?: (name: string, params?: Record<string, unknown>) => void;
  luxoraLead?: (method: string, from?: string) => void;
};

export function trackEvent(name: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  try {
    (window as TrackWindow).luxoraTrack?.(name, params);
  } catch {
    /* ignore */
  }
}

export function trackLead(method: string, from?: string) {
  if (typeof window === "undefined") return;
  try {
    (window as TrackWindow).luxoraLead?.(method, from);
  } catch {
    /* ignore */
  }
}
