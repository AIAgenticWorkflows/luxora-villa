import {
  Outlet,
  Link,
  createRootRoute,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import playfairFont from "../assets/fonts/playfair-display-latin-wght-normal.woff2?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { LanguageProvider, isFrPath, useLang } from "@/i18n/LanguageContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CookieConsent from "@/components/CookieConsent";
import StickyBookingBar from "@/components/StickyBookingBar";

function NotFoundComponent() {
  const { t, home, localize } = useLang();
  const title = t("Page not found", "Page introuvable");
  useEffect(() => {
    document.title = `${title} | Luxora Villa`;
  }, [title]);
  const links = [
    { to: "/gallery", label: t("Photos of the villa", "Photos de la villa") },
    { to: "/availability", label: t("Availability", "Disponibilités") },
    { to: "/blog", label: t("Mauritius guides", "Guides de l'Île Maurice") },
    { to: "/contact", label: t("Contact", "Contact") },
  ];
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main id="main" className="container mx-auto max-w-2xl px-4 pb-20 pt-36 text-center">
        <h1 className="text-4xl font-bold text-luxury-dark sm:text-5xl">{title}</h1>
        <p className="mt-4 text-lg text-gray-600">
          {t(
            "This address doesn't exist or has moved. Here is where you can go from here.",
            "Cette adresse n'existe pas ou a changé. Voici où aller maintenant.",
          )}
        </p>
        <Link
          to={home as any}
          className="mt-8 inline-flex items-center justify-center rounded-md bg-luxury-gold px-6 py-3 text-base font-semibold text-luxury-dark transition hover:bg-luxury-gold/90"
        >
          {t("Go to the home page", "Aller à l'accueil")}
        </Link>
        <ul className="mt-8 flex flex-wrap justify-center gap-3">
          {links.map((l) => (
            <li key={l.to}>
              <Link
                to={localize(l.to) as any}
                className="inline-block rounded-full bg-luxury-beige px-4 py-2 text-sm font-medium text-luxury-dark hover:text-luxury-bronze"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </div>
  );
}

/** First stop for keyboard and screen-reader visitors: jump past the menu. */
function SkipLink() {
  const { t } = useLang();
  return (
    <a
      href="#main"
      onClick={(e) => {
        const main = document.querySelector("main");
        if (!main) return;
        e.preventDefault();
        main.tabIndex = -1;
        main.focus();
      }}
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-luxury-dark focus:shadow-lg"
    >
      {t("Skip to content", "Aller au contenu")}
    </a>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">Something went wrong on our end.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: (): any => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Luxora Villa | Luxury Private Pool Villa in Mauritius" },
      {
        name: "description",
        content:
          "Luxora Villa is the ultimate luxury private pool villa in Mauritius. Book this exceptional 3-bedroom holiday villa in Grand Baie, Pereybere. Rated 9.2/10 on Booking.com and 5.0/5 on Google. Save by booking direct!",
      },
      { name: "author", content: "Luxora Villa" },
      { name: "theme-color", content: "#0a6d9a" },
      { property: "og:site_name", content: "Luxora Villa" },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_US" },
      { property: "og:locale:alternate", content: "fr_FR" },
      { property: "og:locale:alternate", content: "en_GB" },
      {
        property: "og:image",
        content: "https://www.luxoravilla.com/lovable-uploads/villa-garden-balcony-og.jpg",
      },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:image",
        content: "https://www.luxoravilla.com/lovable-uploads/villa-garden-balcony-og.jpg",
      },
      { name: "google-site-verification", content: "PGFInuyDlWBGItNC0z52eNttbmTLloAjW90zr8ZrW7s" },
      { name: "google-site-verification", content: "FXgNAq24wxfaruI0rqXssJZeaCBrB1Wq8wJ1Xsxxxbc" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "icon", href: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "alternate", type: "text/plain", href: "/llms.txt", title: "LLM summary" },
      { rel: "alternate", type: "text/plain", href: "/llms-full.txt", title: "LLM full reference" },
      // The heading font, fetched early so headings don't change shape on load.
      {
        rel: "preload",
        as: "font",
        type: "font/woff2",
        href: playfairFont,
        crossOrigin: "anonymous",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          "@id": "https://www.luxoravilla.com/#website",
          name: "Luxora Villa",
          url: "https://www.luxoravilla.com/",
          inLanguage: ["en", "fr"],
          publisher: { "@id": "https://www.luxoravilla.com/#organization" },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "@id": "https://www.luxoravilla.com/#organization",
          name: "Luxora Villa",
          alternateName: [
            "Luxora Villa Mauritius",
            "Luxora Villa Grand Baie",
            "Luxora Villa Pereybere",
          ],
          description:
            "Owner-run 3-bedroom holiday villa with private pool, rooftop terrace and a jacuzzi bath in Pereybere, Grand Baie, North Mauritius. Sleeps 6. Rated 9.2/10 on Booking.com and 5.0/5 on Google.",
          url: "https://www.luxoravilla.com/",
          areaServed: { "@type": "Place", name: "Grand Baie, Pereybere, North Mauritius" },
          knowsAbout: [
            "villa rental Mauritius",
            "private pool villa Grand Baie",
            "holiday villa Pereybere",
            "things to do in Grand Baie",
            "beaches in North Mauritius",
          ],
          logo: "https://www.luxoravilla.com/lovable-uploads/06ef031e-998e-41b5-a951-2c8ba14df591.webp",
          telephone: "+230-5922-6558",
          contactPoint: [
            {
              "@type": "ContactPoint",
              telephone: "+230-5922-6558",
              contactType: "reservations",
              areaServed: ["MU", "FR", "GB", "US", "AE", "ZA", "IN"],
              availableLanguage: ["English", "French"],
            },
          ],
          sameAs: [
            "https://www.booking.com/hotel/mu/3-bedrooms-villa-in-pereybere.en-gb.html",
            "https://www.airbnb.com/rooms/743908917622811527",
            "https://wa.me/23059226558",
            "https://www.google.com/maps?cid=3286655065464673682",
            "https://www.facebook.com/profile.php?id=61587986774616",
          ],
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

// Google Analytics 4 property for www.luxoravilla.com (visitors, pages, sources, leads).
// Set the "G-..." measurement ID here; the env variable only overrides it for testing.
const GA4_ID = (import.meta.env.VITE_GA4_MEASUREMENT_ID as string | undefined) || "G-01WZDYQQM2";
// Umami Cloud (cookieless, free Hobby plan): counts every visit and lead, including visitors
// who ignore or decline the cookie strip. Website ID from cloud.umami.is; empty = off.
const UMAMI_WEBSITE_ID =
  (import.meta.env.VITE_UMAMI_WEBSITE_ID as string | undefined) ||
  "9f383ba9-a99f-4c55-8114-e9cc6e065684";
// Google Ads conversion action "WhatsApp click" (account Luxora Villa, created 7 Nov 2026)
const ADS_WHATSAPP_CONVERSION = "AW-18356059301/kAipCNGq7bMdEKX57LBE";

function RootShell({ children }: { children: ReactNode }) {
  // Set the page language on the server so crawlers (and Google Ads policy checks)
  // see lang="fr" on /fr pages before any script runs.
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const htmlLang = isFrPath(pathname) ? "fr" : "en";
  return (
    <html lang={htmlLang}>
      <head>
        {/* Google Consent Mode Defaults */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}

              var consent = {
                'ad_storage': 'denied',
                'ad_user_data': 'denied',
                'ad_personalization': 'denied',
                'analytics_storage': 'denied',
                'personalization_storage': 'denied',
                'functionality_storage': 'granted',
                'security_storage': 'granted',
                'wait_for_update': 500
              };

              try {
                if (typeof localStorage !== 'undefined') {
                  var saved = localStorage.getItem('luxora_cookie_consent');
                  if (saved) {
                    var parsed = JSON.parse(saved);
                    if (parsed) {
                      if (parsed.ad_storage) consent.ad_storage = parsed.ad_storage;
                      if (parsed.ad_user_data) consent.ad_user_data = parsed.ad_user_data;
                      if (parsed.ad_personalization) consent.ad_personalization = parsed.ad_personalization;
                      if (parsed.analytics_storage) consent.analytics_storage = parsed.analytics_storage;
                      if (parsed.personalization_storage) consent.personalization_storage = parsed.personalization_storage;
                    }
                  }
                }
              } catch (e) {
                // ignore
              }

              gtag('consent', 'default', consent);
            `,
          }}
        />
        {/* Google tag (gtag.js) */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=AW-18356059301" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());

              gtag('config', 'AW-18356059301');
              ${GA4_ID ? `gtag('config', '${GA4_ID}');` : ""}
            `,
          }}
        />
        {/* Lead tracking: every enquiry (WhatsApp, quote form, calendar, phone, email,
            Booking.com) is sent to Google Analytics as generate_lead plus lead_<method>.
            WhatsApp and phone enquiries also count once per page as a Google Ads conversion.
            Nothing is tracked on the guest guide, which is for guests already booked. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                var adsFired = false;
                var sent = {};
                function onGuide() { return window.location.pathname.indexOf('/guide') !== -1; }
                function lang() { return window.location.pathname.indexOf('/fr') === 0 ? 'fr' : 'en'; }
                // Cookieless copy of each event for Umami, which counts every visitor
                // (no cookies, no personal data, so it needs no consent).
                var UMAMI_NAMES = {
                  lead_whatsapp: 'Lead: WhatsApp',
                  lead_quote_form: 'Lead: Quote form',
                  lead_calendar_request: 'Lead: Calendar request',
                  lead_free_dates: 'Lead: Free dates offer',
                  lead_phone: 'Lead: Phone call',
                  lead_email: 'Lead: Email',
                  lead_booking_com: 'Lead: Booking.com',
                  check_dates_click: 'Check dates tap',
                  select_dates: 'Dates picked in calendar'
                };
                var umamiQueue = [];
                function toUmami(name, data) {
                  var label = UMAMI_NAMES[name];
                  if (!label) return;
                  if (window.umami && window.umami.track) {
                    try { window.umami.track(label, data); } catch (e) {}
                  } else if (umamiQueue.length < 20) {
                    umamiQueue.push([label, data]);
                  }
                }
                // Send anything tapped before the Umami script finished loading.
                var tries = 0;
                var flush = setInterval(function () {
                  tries++;
                  if (window.umami && window.umami.track) {
                    while (umamiQueue.length) {
                      var q = umamiQueue.shift();
                      try { window.umami.track(q[0], q[1]); } catch (e) {}
                    }
                    clearInterval(flush);
                  } else if (tries > 30) {
                    clearInterval(flush);
                  }
                }, 1000);
                window.luxoraTrack = function (name, params) {
                  if (onGuide()) return;
                  var p = params || {};
                  p.site_language = lang();
                  try { gtag('event', name, p); } catch (e) {}
                  var u = { language: p.site_language };
                  if (p.lead_from) u.where = p.lead_from;
                  if (p.nights) u.nights = p.nights;
                  toUmami(name, u);
                };
                window.luxoraLead = function (method, from) {
                  if (onGuide()) return;
                  var key = method + '|' + window.location.pathname;
                  if (sent[key]) return;
                  sent[key] = true;
                  var p = { method: method, lead_from: from || '' };
                  window.luxoraTrack('generate_lead', p);
                  window.luxoraTrack('lead_' + method, { lead_from: from || '' });
                  if (!adsFired && method !== 'email' && method !== 'booking_com') {
                    adsFired = true;
                    try {
                      gtag('event', 'conversion', {
                        'send_to': '${ADS_WHATSAPP_CONVERSION}',
                        'value': 1.0,
                        'currency': 'USD'
                      });
                    } catch (e) {}
                  }
                };
                // Older name, kept so existing calls still work.
                window.luxoraTrackContact = function (method) { window.luxoraLead(method); };
                document.addEventListener('click', function (ev) {
                  var el = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
                  if (!el) return;
                  var href = el.getAttribute('href') || '';
                  // Where on the page the tap happened: a data-track-area label, else the
                  // nearest section id, else header / nav / footer.
                  var areaEl = el.closest('[data-track-area],section[id],header,nav,footer,aside,form');
                  var from = areaEl
                    ? areaEl.getAttribute('data-track-area') || areaEl.id || areaEl.tagName.toLowerCase()
                    : '';
                  var leadType = el.getAttribute('data-lead');
                  if (href.indexOf('wa.me/') !== -1 || href.indexOf('whatsapp') !== -1) {
                    window.luxoraLead(leadType || 'whatsapp', from);
                  } else if (href.indexOf('tel:') === 0) {
                    window.luxoraLead('phone', from);
                  } else if (href.indexOf('mailto:') === 0) {
                    window.luxoraLead('email', from);
                  } else if (href.indexOf('booking.com') !== -1) {
                    window.luxoraLead('booking_com', from);
                  } else if (/^\\/(fr\\/)?availability\\/?$/.test(href)) {
                    window.luxoraTrack('check_dates_click', { lead_from: from });
                  }
                }, true);
              })();
            `,
          }}
        />
        {UMAMI_WEBSITE_ID && (
          <script
            defer
            src="https://cloud.umami.is/script.js"
            data-website-id={UMAMI_WEBSITE_ID}
            data-domains="www.luxoravilla.com,luxoravilla.com"
          />
        )}
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <LanguageProvider>
      <SkipLink />
      <Outlet />
      <StickyBookingBar />
      <CookieConsent />
    </LanguageProvider>
  );
}
