import { useEffect, useMemo, useState } from "react";
import { trackEvent } from "@/lib/track";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";
import { formatRs, nightlyRate } from "@/data/rates";
import { MIN_NIGHTS, addDaysIso } from "@/data/stay";
import { WHATSAPP_NUMBER } from "./WhatsAppButton";

type Range = { start: string; end: string }; // ISO YYYY-MM-DD, end exclusive

function ymd(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function parseYmd(s: string) {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function isBooked(dateStr: string, ranges: Range[]) {
  const now = new Date();

  // today
  const block1 = ymd(now);

  // tomorrow
  const d2 = new Date(now);
  d2.setDate(now.getDate() + 1);
  const block2 = ymd(d2);

  if (dateStr === block1 || dateStr === block2) {
    return true;
  }

  return ranges.some((r) => dateStr >= r.start && dateStr < r.end);
}

function rangeHasBooked(startStr: string, endStr: string, ranges: Range[]) {
  // check nights: [start, end)
  const start = parseYmd(startStr);
  const end = parseYmd(endStr);
  for (let d = new Date(start); d < end; d.setDate(d.getDate() + 1)) {
    if (isBooked(ymd(d), ranges)) return true;
  }
  return false;
}

/** A stay can start on this date only if the first MIN_NIGHTS nights are all free. */
function canCheckIn(ds: string, ranges: Range[]) {
  return !rangeHasBooked(ds, addDaysIso(ds, MIN_NIGHTS), ranges);
}

function MonthGrid({
  year,
  month,
  ranges,
  lang,
  checkIn,
  checkOut,
  onPick,
  t,
}: {
  year: number;
  month: number;
  ranges: Range[];
  lang: "en" | "fr";
  checkIn: string | null;
  checkOut: string | null;
  onPick: (ds: string) => void;
  t: (en: string, fr: string) => string;
}) {
  const first = new Date(year, month, 1);
  const startDay = (first.getDay() + 6) % 7; // Mon=0
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = ymd(new Date());
  const monthName = first.toLocaleDateString(lang === "fr" ? "fr-FR" : "en-GB", {
    month: "long",
    year: "numeric",
  });
  const dayLabels =
    lang === "fr" ? ["L", "M", "M", "J", "V", "S", "D"] : ["M", "T", "W", "T", "F", "S", "S"];

  const cells: (number | null)[] = [];
  for (let i = 0; i < startDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  return (
    <div className="bg-white rounded-xl shadow-sm p-4">
      <h3 className="font-serif font-bold text-luxury-dark text-center mb-3 capitalize">
        {monthName}
      </h3>
      <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-gray-600 mb-1">
        {dayLabels.map((d, i) => (
          <div key={i}>{d}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-sm">
        {cells.map((d, i) => {
          if (d === null) return <div key={i} />;
          const ds = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
          const past = ds < today;
          const booked = isBooked(ds, ranges);
          const isCheckIn = checkIn === ds;
          const isCheckOut = checkOut === ds;
          const inRange = checkIn && checkOut && ds > checkIn && ds < checkOut;
          const pickingOut = !!checkIn && !checkOut;
          const minOut = checkIn ? addDaysIso(checkIn, MIN_NIGHTS) : "";
          // A valid check-out: at least MIN_NIGHTS after check-in, with every night free.
          const validOut =
            pickingOut && !past && ds >= minOut && !rangeHasBooked(checkIn!, ds, ranges);
          // A booked day can still be a check-out day: the guest leaves that morning,
          // so only the nights before it need to be free.
          const checkOutOnly = booked && validOut;
          // Too close to check-in for the minimum stay.
          const tooShort = pickingOut && ds > checkIn! && ds < minOut;
          // Free night, but not enough free nights after it to start a stay.
          const shortGap =
            !past && !booked && !validOut && !tooShort && !isCheckIn && !canCheckIn(ds, ranges);
          const disabled = past || (booked && !checkOutOnly);
          const minStayHint = t(
            `${MIN_NIGHTS}-night minimum stay`,
            `Séjour de ${MIN_NIGHTS} nuits minimum`,
          );

          let cls = "";
          if (past) cls = "text-gray-300 cursor-not-allowed";
          else if (isCheckIn || isCheckOut) cls = "bg-luxury-gold text-luxury-dark font-bold";
          else if (checkOutOnly)
            cls =
              "bg-red-50 text-red-700 font-semibold ring-1 ring-inset ring-luxury-gold hover:bg-luxury-gold hover:text-luxury-dark cursor-pointer";
          else if (booked) cls = "bg-red-100 text-red-700 line-through cursor-not-allowed";
          else if (tooShort || shortGap) cls = "bg-gray-100 text-gray-400 cursor-not-allowed";
          else if (inRange) cls = "bg-luxury-gold/30 text-luxury-dark font-semibold";
          else
            cls =
              "bg-green-50 text-green-800 font-semibold hover:bg-luxury-gold hover:text-luxury-dark cursor-pointer";

          return (
            <button
              type="button"
              key={i}
              disabled={disabled}
              aria-disabled={disabled || tooShort || shortGap || undefined}
              title={tooShort || shortGap ? minStayHint : undefined}
              onClick={() => !disabled && onPick(ds)}
              className={`aspect-square flex items-center justify-center rounded transition ${cls}`}
            >
              {d}
            </button>
          );
        })}
      </div>
    </div>
  );
}

const MONTHS_TO_SHOW = 3;
const MAX_OFFSET = 21; // ~22 months into the future

/** Months from now to the first month where a stay can start, so a full month isn't shown first. */
function firstOpenMonth(ranges: Range[]) {
  const now = new Date();
  for (let i = 0; i <= MAX_OFFSET - MONTHS_TO_SHOW; i++) {
    const days = new Date(now.getFullYear(), now.getMonth() + i + 1, 0).getDate();
    for (let d = i === 0 ? now.getDate() : 1; d <= days; d++) {
      if (canCheckIn(ymd(new Date(now.getFullYear(), now.getMonth() + i, d)), ranges)) return i;
    }
  }
  return 0;
}

export default function AvailabilityCalendar({ compact = false }: { compact?: boolean }) {
  const { t, lang } = useLang();
  const [ranges, setRanges] = useState<Range[]>([]);
  const [status, setStatus] = useState<"loading" | "ok" | "unconfigured" | "error">("loading");
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);
  const [offset, setOffset] = useState(0);
  const [checkIn, setCheckIn] = useState<string | null>(null);
  const [checkOut, setCheckOut] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    fetch(`/api/public/availability?t=${Date.now()}`)
      .then((r) => r.json())
      .then((j) => {
        if (!alive) return;
        if (j.status === "ok") {
          setRanges(j.ranges || []);
          setOffset(firstOpenMonth(j.ranges || []));
          setUpdatedAt(j.updatedAt || null);
          setStatus("ok");
        } else if (j.status === "unconfigured") {
          setStatus("unconfigured");
        } else {
          setStatus("error");
        }
      })
      .catch(() => alive && setStatus("error"));
    return () => {
      alive = false;
    };
  }, []);

  const months = useMemo(() => {
    const now = new Date();
    return Array.from({ length: MONTHS_TO_SHOW }, (_, i) => {
      const d = new Date(now.getFullYear(), now.getMonth() + offset + i, 1);
      return { year: d.getFullYear(), month: d.getMonth() };
    });
  }, [offset]);

  const locale = lang === "fr" ? "fr-FR" : "en-GB";
  const fmt = (s: string) =>
    parseYmd(s).toLocaleDateString(locale, { day: "numeric", month: "short", year: "numeric" });

  const minStayMessage = (from: string) =>
    t(
      `The minimum stay is ${MIN_NIGHTS} nights. Please pick a check-out date from ${fmt(from)}.`,
      `Le séjour minimum est de ${MIN_NIGHTS} nuits. Merci de choisir un départ à partir du ${fmt(from)}.`,
    );

  const startStay = (ds: string) => {
    if (!canCheckIn(ds, ranges)) {
      setError(
        t(
          `Only one night is free from ${fmt(ds)}, and the minimum stay is ${MIN_NIGHTS} nights. Please pick another check-in date.`,
          `Une seule nuit est libre à partir du ${fmt(ds)}, et le séjour minimum est de ${MIN_NIGHTS} nuits. Merci de choisir une autre date d'arrivée.`,
        ),
      );
      return;
    }
    setCheckIn(ds);
    setCheckOut(null);
  };

  const handlePick = (ds: string) => {
    setError(null);
    if (!checkIn || checkOut || ds <= checkIn) {
      startStay(ds);
      return;
    }
    const minOut = addDaysIso(checkIn, MIN_NIGHTS);
    if (ds < minOut) {
      setError(minStayMessage(minOut));
      return;
    }
    if (rangeHasBooked(checkIn, ds, ranges)) {
      setCheckOut(null);
      if (canCheckIn(ds, ranges)) setCheckIn(ds);
      else setCheckIn(null);
      setError(
        t(
          "Some nights in that range are already booked. Please pick different dates.",
          "Certaines nuits de cette période sont déjà réservées. Merci de choisir d'autres dates.",
        ),
      );
      return;
    }
    setCheckOut(ds);
    // Visitor picked a full stay in the calendar: a strong sign of interest.
    const n = Math.round((parseYmd(ds).getTime() - parseYmd(checkIn).getTime()) / 86400000);
    trackEvent("select_dates", { nights: n, check_in_month: checkIn.slice(0, 7) });
  };

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    return Math.round((parseYmd(checkOut).getTime() - parseYmd(checkIn).getTime()) / 86400000);
  }, [checkIn, checkOut]);

  // Sum of the nightly rate for each night of the stay: [checkIn, checkOut)
  const estimate = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    let total = 0;
    const end = parseYmd(checkOut);
    for (let d = parseYmd(checkIn); d < end; d.setDate(d.getDate() + 1)) {
      total += nightlyRate(d.getMonth());
    }
    return total;
  }, [checkIn, checkOut]);

  const bookingHref = useMemo(() => {
    const locale = lang === "fr" ? "fr-FR" : "en-GB";
    if (checkIn && checkOut) {
      const inStr = parseYmd(checkIn).toLocaleDateString(locale, {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
      const outStr = parseYmd(checkOut).toLocaleDateString(locale, {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
      const msg =
        lang === "fr"
          ? `Bonjour, je souhaite réserver Luxora Villa du ${inStr} au ${outStr} (${nights} nuits). Est-ce disponible ?`
          : `Hi, I'd like to book Luxora Villa from ${inStr} to ${outStr} (${nights} nights). Is it available?`;
      return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    }
    const msg =
      lang === "fr"
        ? "Bonjour, je souhaite réserver Luxora Villa. Pouvez-vous me confirmer les disponibilités ?"
        : "Hi, I'd like to book Luxora Villa. Could you confirm availability?";
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  }, [checkIn, checkOut, nights, lang]);

  const canGoBack = offset > 0;
  const canGoForward = offset + MONTHS_TO_SHOW <= MAX_OFFSET;

  return (
    <section
      id="availability"
      data-booking-target
      className={`${compact ? "pt-6 pb-16 sm:pb-20" : "py-16 sm:py-20"} bg-white scroll-mt-16`}
    >
      <div className="container mx-auto px-4 max-w-6xl">
        <div className={`text-center ${compact ? "mb-5" : "mb-6"}`}>
          {compact && <h2 className="sr-only">{t("Calendar", "Calendrier")}</h2>}
          {!compact && (
            <>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-luxury-dark mb-3">
                {t("Check availability", "Vérifiez les disponibilités")}
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto text-base sm:text-lg">
                {t(
                  `Tap your check-in date, then your check-out. Minimum stay ${MIN_NIGHTS} nights.`,
                  `Touchez votre date d'arrivée, puis votre date de départ. Séjour minimum ${MIN_NIGHTS} nuits.`,
                )}
              </p>
            </>
          )}
          <div className={`${compact ? "" : "mt-4 "}flex flex-wrap justify-center gap-4 text-xs`}>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block w-3 h-3 rounded bg-green-100 border border-green-300" />
              {t("Available", "Disponible")}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block w-3 h-3 rounded bg-red-100 border border-red-300" />
              {t("Booked", "Réservé")}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block w-3 h-3 rounded bg-luxury-gold" />
              {t("Your selection", "Votre sélection")}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block w-3 h-3 rounded bg-gray-100 border border-gray-300" />
              {t(`Min. ${MIN_NIGHTS} nights`, `Min. ${MIN_NIGHTS} nuits`)}
            </span>
          </div>
        </div>

        {status === "loading" && (
          <p className="text-center text-gray-600">
            {t("Loading calendar…", "Chargement du calendrier…")}
          </p>
        )}

        {status === "error" && (
          <p className="text-center text-red-600 text-sm">
            {t(
              "The calendar can't be loaded right now. Send your dates to the host, who will tell you if they are available.",
              "Le calendrier ne peut pas être chargé pour l'instant. Envoyez vos dates à l'hôte, qui vous dira si elles sont disponibles.",
            )}
          </p>
        )}

        {(status === "ok" || status === "unconfigured") && (
          <>
            {status === "unconfigured" && (
              <div className="max-w-2xl mx-auto bg-luxury-beige/60 border border-luxury-beige rounded-xl p-5 text-center text-sm text-luxury-dark mb-8">
                {t(
                  "Note: Live calendar sync is not fully active yet. You can still select your desired check-in/check-out dates below and verify availability with us on WhatsApp.",
                  "Note : La synchronisation du calendrier n'est pas encore totalement active. Vous pouvez tout de même sélectionner vos dates d'arrivée/départ ci-dessous et vérifier la disponibilité avec nous sur WhatsApp.",
                )}
              </div>
            )}

            <div className="flex items-center justify-between mb-4 max-w-md mx-auto">
              <button
                type="button"
                onClick={() => canGoBack && setOffset((o) => Math.max(0, o - 1))}
                disabled={!canGoBack}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-md text-sm font-semibold text-luxury-dark hover:bg-luxury-beige/60 disabled:opacity-30 disabled:cursor-not-allowed transition"
                aria-label={t("Previous month", "Mois précédent")}
              >
                <ChevronLeft className="w-4 h-4" /> {t("Previous", "Précédent")}
              </button>
              <button
                type="button"
                onClick={() => canGoForward && setOffset((o) => o + 1)}
                disabled={!canGoForward}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-md text-sm font-semibold text-luxury-dark hover:bg-luxury-beige/60 disabled:opacity-30 disabled:cursor-not-allowed transition"
                aria-label={t("Next month", "Mois suivant")}
              >
                {t("Next", "Suivant")} <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* One month on phones, two on tablets, three on desktop, so the
                  selection summary and WhatsApp button stay right under the dates. */}
              {months.map((m, i) => (
                <div
                  key={`${m.year}-${m.month}`}
                  className={i === 1 ? "hidden md:block" : i === 2 ? "hidden lg:block" : undefined}
                >
                  <MonthGrid
                    year={m.year}
                    month={m.month}
                    ranges={ranges}
                    lang={lang}
                    checkIn={checkIn}
                    checkOut={checkOut}
                    onPick={handlePick}
                    t={t}
                  />
                </div>
              ))}
            </div>

            <div className="mt-6 max-w-2xl mx-auto bg-luxury-beige/40 rounded-xl p-4 sm:p-5 text-center">
              {checkIn && checkOut ? (
                <p className="text-luxury-dark text-sm sm:text-base">
                  <span className="font-semibold">{fmt(checkIn)}</span> →{" "}
                  <span className="font-semibold">{fmt(checkOut)}</span>
                  <span className="text-gray-600">
                    {" "}
                    · {nights}{" "}
                    {t(nights === 1 ? "night" : "nights", nights === 1 ? "nuit" : "nuits")}
                  </span>
                  <span className="block mt-1">
                    {t("About", "Environ")}{" "}
                    <span className="font-semibold">{formatRs(estimate, lang)}</span>
                    <span className="text-gray-600">
                      {" "}
                      · {t("the host confirms the final price", "l'hôte confirme le prix final")}
                    </span>
                  </span>
                </p>
              ) : checkIn ? (
                <p className="text-luxury-dark text-sm sm:text-base">
                  {t("Check-in:", "Arrivée :")}{" "}
                  <span className="font-semibold">{fmt(checkIn)}</span> ·{" "}
                  {t(
                    `now pick your check-out date, from ${fmt(addDaysIso(checkIn, MIN_NIGHTS))}.`,
                    `choisissez maintenant votre date de départ, à partir du ${fmt(addDaysIso(checkIn, MIN_NIGHTS))}.`,
                  )}
                </p>
              ) : (
                <p className="text-gray-600 text-sm sm:text-base">
                  {t(
                    "Tap a green date to set your check-in.",
                    "Touchez une date verte pour choisir votre arrivée.",
                  )}
                </p>
              )}
              {(checkIn || checkOut) && (
                <button
                  type="button"
                  onClick={() => {
                    setCheckIn(null);
                    setCheckOut(null);
                    setError(null);
                  }}
                  className="mt-2 text-xs text-luxury-dark/70 underline hover:text-luxury-dark"
                >
                  {t("Clear selection", "Effacer la sélection")}
                </button>
              )}
              {error && (
                <p className="mt-2 text-sm text-red-600" role="alert">
                  {error}
                </p>
              )}
            </div>
          </>
        )}

        <div className="text-center mt-5">
          <a
            href={bookingHref}
            data-lead={checkIn && checkOut ? "calendar_request" : "whatsapp"}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-md bg-luxury-gold px-6 py-3 text-sm font-semibold text-luxury-dark hover:bg-luxury-gold/90 transition"
          >
            {checkIn && checkOut
              ? t("Request these dates on WhatsApp", "Demander ces dates sur WhatsApp")
              : t("Ask on WhatsApp", "Demander sur WhatsApp")}
          </a>
        </div>

        {status === "ok" && updatedAt && (
          <p className="text-center text-xs text-gray-600 mt-4">
            {t("Last synced:", "Dernière synchronisation :")}{" "}
            {new Date(updatedAt).toLocaleString(locale)}
          </p>
        )}
      </div>
    </section>
  );
}
