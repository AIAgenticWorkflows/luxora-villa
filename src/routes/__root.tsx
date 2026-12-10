import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { LanguageProvider, isFrPath } from "@/i18n/LanguageContext";
import CookieConsent from "@/components/CookieConsent";
import StickyBookingBar from "@/components/StickyBookingBar";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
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

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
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
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "preload",
        as: "style",
        href: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Inter:wght@400;500;600;700&display=swap",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Inter:wght@400;500;600;700&display=swap",
        media: "print",
        onLoad: "this.media='all'",
      },
      {
        rel: "preload",
        as: "image",
        href: "/lovable-uploads/villa-garden-balcony-hero-mobile.webp",
        media: "(max-width: 640px)",
      },
      {
        rel: "preload",
        as: "image",
        href: "/lovable-uploads/villa-garden-balcony-hero.webp",
        media: "(min-width: 641px)",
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

const GA4_ID = (import.meta.env.VITE_GA4_MEASUREMENT_ID as string | undefined) || "";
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
              ${GA4_ID ? `gtag('config', '${GA4_ID}', { anonymize_ip: true });` : ""}
            `,
          }}
        />
        {/* Google Ads conversion: WhatsApp or phone tap anywhere on the site (not the guest guide) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                var fired = false;
                window.luxoraTrackContact = function (method) {
                  if (fired) return;
                  if (window.location.pathname.indexOf('/guide') !== -1) return;
                  fired = true;
                  try {
                    gtag('event', 'conversion', {
                      'send_to': '${ADS_WHATSAPP_CONVERSION}',
                      'value': 1.0,
                      'currency': 'USD'
                    });
                    gtag('event', 'contact_click', { method: method });
                  } catch (e) {}
                };
                document.addEventListener('click', function (ev) {
                  var el = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
                  if (!el) return;
                  var href = el.getAttribute('href') || '';
                  if (href.indexOf('wa.me/') !== -1 || href.indexOf('whatsapp') !== -1) {
                    window.luxoraTrackContact('whatsapp');
                  } else if (href.indexOf('tel:') === 0) {
                    window.luxoraTrackContact('phone');
                  }
                }, true);
              })();
            `,
          }}
        />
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
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <Outlet />
        <StickyBookingBar />
        <CookieConsent />
      </LanguageProvider>
    </QueryClientProvider>
  );
}
