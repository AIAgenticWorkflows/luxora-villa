import { useEffect, useState, type FormEvent } from "react";
import { useLang } from "@/i18n/LanguageContext";
import { WHATSAPP_NUMBER, WHATSAPP_DISPLAY } from "./WhatsAppButton";
import { MIN_NIGHTS, addDaysIso } from "@/data/stay";
import { trackLead } from "@/lib/track";
import type { BookedRange } from "@/lib/booked-ranges";
import { Link } from "@tanstack/react-router";

/**
 * Request-a-quote form. No backend: on submit it opens WhatsApp with a
 * pre-filled message containing the enquiry, so the host replies with a
 * personalised quote for the chosen dates.
 */
export default function QuoteForm({ compact = false }: { compact?: boolean }) {
  const { t, lang, localize } = useLang();
  const [name, setName] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [booked, setBooked] = useState<BookedRange[]>([]);

  // Load the live calendar once the visitor starts choosing dates, to warn about booked nights.
  const wantsDates = !!checkIn;
  useEffect(() => {
    if (!wantsDates) return;
    let alive = true;
    fetch("/api/public/availability")
      .then((r) => r.json())
      .then((j) => {
        if (alive && j.status === "ok") setBooked(j.ranges ?? []);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [wantsDates]);
  const clash =
    !!checkIn && !!checkOut && booked.some((r) => r.start < checkOut && r.end > checkIn);

  const today = new Date().toISOString().slice(0, 10);
  // Earliest check-out allowed by the minimum stay.
  const minOut = addDaysIso(checkIn || today, MIN_NIGHTS);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !checkIn || !checkOut) {
      setError(
        t("Please fill in your name and dates.", "Merci d'indiquer votre nom et vos dates."),
      );
      return;
    }
    if (checkOut < addDaysIso(checkIn, MIN_NIGHTS)) {
      setError(
        t(
          `The minimum stay is ${MIN_NIGHTS} nights. Please pick a check-out date at least ${MIN_NIGHTS} nights after check-in.`,
          `Le séjour minimum est de ${MIN_NIGHTS} nuits. Merci de choisir un départ au moins ${MIN_NIGHTS} nuits après l'arrivée.`,
        ),
      );
      return;
    }
    setError("");
    const text =
      lang === "fr"
        ? `Bonjour Luxora Villa ! Je souhaite un devis.\nNom : ${name}\nArrivée : ${checkIn}\nDépart : ${checkOut}\nVoyageurs : ${guests}${message ? `\nMessage : ${message}` : ""}`
        : `Hi Luxora Villa! I'd like a quote.\nName: ${name}\nCheck-in: ${checkIn}\nCheck-out: ${checkOut}\nGuests: ${guests}${message ? `\nMessage: ${message}` : ""}`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    if (typeof window !== "undefined") {
      trackLead("quote_form", compact ? "quote_form_compact" : "quote_form");
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

  const inputCls =
    "w-full rounded-md border border-luxury-dark/20 bg-white px-3 py-2.5 text-sm text-luxury-dark focus:border-luxury-gold focus:outline-none focus:ring-2 focus:ring-luxury-gold/30";
  const labelCls = "block text-xs font-semibold uppercase tracking-wide text-luxury-dark/70 mb-1";

  return (
    <form
      data-booking-target
      onSubmit={onSubmit}
      className={`rounded-2xl bg-white shadow-xl border border-luxury-beige ${compact ? "p-5" : "p-6 sm:p-8"}`}
      aria-label={t("Request a quote", "Demander un devis")}
    >
      {!compact && (
        <div className="mb-5">
          <h2 className="font-serif text-2xl font-bold text-luxury-dark">
            {t("Request a personalised quote", "Demandez un devis personnalisé")}
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            {t(
              "The minimum stay is 2 nights. Send us your details and the host replies on WhatsApp, usually within the hour.",
              "Le séjour minimum est de 2 nuits. Envoyez-nous vos informations et l'hôte vous répond sur WhatsApp, généralement dans l'heure.",
            )}
          </p>
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label htmlFor="q-name" className={labelCls}>
            {t("Your name", "Votre nom")}
          </label>
          <input
            id="q-name"
            className={inputCls}
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
            required
          />
        </div>
        <div>
          <label htmlFor="q-in" className={labelCls}>
            {t("Check-in", "Arrivée")}
          </label>
          <input
            id="q-in"
            type="date"
            min={today}
            className={inputCls}
            value={checkIn}
            onChange={(e) => {
              const v = e.target.value;
              setCheckIn(v);
              // Clear a check-out that no longer meets the minimum stay.
              if (v && checkOut && checkOut < addDaysIso(v, MIN_NIGHTS)) setCheckOut("");
            }}
            required
          />
        </div>
        <div>
          <label htmlFor="q-out" className={labelCls}>
            {t("Check-out", "Départ")}{" "}
            <span className="normal-case font-normal tracking-normal">
              {t(`(min. ${MIN_NIGHTS} nights)`, `(min. ${MIN_NIGHTS} nuits)`)}
            </span>
          </label>
          <input
            id="q-out"
            type="date"
            min={minOut}
            className={inputCls}
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="q-guests" className={labelCls}>
            {t("Guests", "Voyageurs")}
          </label>
          <select
            id="q-guests"
            className={inputCls}
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
          >
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>
        <div className={compact ? "" : "sm:col-span-2"}>
          <label htmlFor="q-msg" className={labelCls}>
            {t("Anything else? (optional)", "Un message ? (facultatif)")}
          </label>
          <textarea
            id="q-msg"
            rows={compact ? 1 : 3}
            className={inputCls}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={t(
              "Airport transfer, cot, late arrival...",
              "Transfert aéroport, lit bébé, arrivée tardive...",
            )}
          />
        </div>
      </div>
      {clash && (
        <p
          className="mt-4 rounded-md bg-luxury-beige px-3 py-2.5 text-sm text-luxury-dark"
          role="status"
        >
          {t(
            "Some of these nights are already booked. You can still ask the host, or",
            "Certaines de ces nuits sont déjà réservées. Vous pouvez quand même écrire à l'hôte, ou",
          )}{" "}
          <Link to={localize("/availability") as any} className="font-semibold underline">
            {t("see the available dates", "voir les dates disponibles")}
          </Link>
          .
        </p>
      )}
      {error && (
        <p className="mt-3 text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
      <button
        type="submit"
        className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-md bg-luxury-gold px-5 py-3 text-sm font-semibold text-luxury-dark shadow-sm hover:bg-luxury-gold/90 transition"
      >
        {t("Get my quote on WhatsApp", "Recevoir mon devis sur WhatsApp")}
      </button>
      <p className="mt-3 text-xs text-gray-500 text-center">
        {t("Prefer to call?", "Vous préférez appeler ?")}{" "}
        <a href="tel:+23059226558" className="text-luxury-blue underline">
          {WHATSAPP_DISPLAY}
        </a>
      </p>
    </form>
  );
}
