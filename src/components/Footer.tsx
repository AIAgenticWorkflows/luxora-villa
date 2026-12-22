import { Link } from "@tanstack/react-router";
import { useLang } from "@/i18n/LanguageContext";
import SectionLink from "./SectionLink";
import { whatsappUrl, WHATSAPP_DISPLAY } from "./WhatsAppButton";

export default function Footer() {
  const { t, localize, lang } = useLang();
  const year = new Date().getFullYear();
  return (
    <footer className="bg-luxury-dark text-white py-8 sm:py-14" role="contentinfo">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
          <div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold mb-2 sm:mb-3">
              Luxora <span className="text-luxury-gold">Villa</span>
            </h2>
            <p className="text-gray-300 leading-relaxed text-sm">
              {t(
                "Luxury 3 bedroom private pool villa in Pereybere, Grand Baie, one of the finest villa rentals in the north of Mauritius.",
                "Villa de luxe 3 chambres avec piscine privée à Pereybère, Grand Baie, l'une des plus belles locations de villa du nord de l'Île Maurice.",
              )}
            </p>
            <p className="text-gray-400 text-xs mt-3 max-sm:hidden">
              {t("Available in English · Français", "Disponible en English · Français")}
            </p>
          </div>
          <div>
            <h3 className="font-serif text-lg font-bold mb-2 sm:mb-3">
              {t("Explore", "Explorer")}
            </h3>
            {/* Phones: two columns of links to keep the footer short. */}
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 md:block md:space-y-2 text-sm text-gray-300">
              <li>
                <Link
                  to={localize("/pereybere-villa-rental") as any}
                  className="hover:text-luxury-gold"
                >
                  {t("Villa rental in Pereybere", "Location à Pereybère")}
                </Link>
              </li>
              <li>
                <Link
                  to={localize("/grand-baie-villa-with-private-pool") as any}
                  className="hover:text-luxury-gold"
                >
                  {t("Grand Baie villa with pool", "Villa à Grand Baie avec piscine")}
                </Link>
              </li>
              <li>
                <Link to={localize("/contact") as any} className="hover:text-luxury-gold">
                  {t("Contact & quote", "Contact et devis")}
                </Link>
              </li>
              <li>
                <SectionLink id="gallery" className="hover:text-luxury-gold">
                  {t("Gallery", "Galerie")}
                </SectionLink>
              </li>
              <li>
                <SectionLink id="features" className="hover:text-luxury-gold">
                  {t("Amenities", "Équipements")}
                </SectionLink>
              </li>
              <li>
                <Link to={localize("/availability") as any} className="hover:text-luxury-gold">
                  {t("Availability", "Disponibilités")}
                </Link>
              </li>
              <li>
                <SectionLink id="reviews" className="hover:text-luxury-gold">
                  {t("Reviews", "Avis")}
                </SectionLink>
              </li>
              <li>
                <SectionLink id="location" className="hover:text-luxury-gold">
                  {t("Location", "Emplacement")}
                </SectionLink>
              </li>
              <li>
                <Link to={localize("/blog") as any} className="hover:text-luxury-gold">
                  Blog
                </Link>
              </li>
              <li>
                <SectionLink id="faq" className="hover:text-luxury-gold">
                  FAQ
                </SectionLink>
              </li>
              <li>
                <Link to={localize("/guide") as any} className="hover:text-luxury-gold">
                  {t("Guest guide", "Guide des voyageurs")}
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-luxury-gold">
                  {t("Privacy", "Confidentialité")}
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-serif text-lg font-bold mb-2 sm:mb-3">
              {t("Book Direct", "Réserver en direct")}
            </h3>
            <p className="text-gray-300 text-sm mb-3">
              {t(
                "Send your dates for a personalised quote. The host replies on WhatsApp, usually within the hour.",
                "Envoyez vos dates pour un devis personnalisé. L'hôte répond sur WhatsApp, généralement dans l'heure.",
              )}
            </p>
            <Link
              to={localize("/contact") as any}
              className="inline-flex items-center rounded-md bg-luxury-gold px-4 py-2 text-sm font-semibold text-luxury-dark hover:bg-luxury-gold/90 transition"
            >
              {t("Request a Quote", "Demander un devis")}
            </Link>

            <div className="mt-4 space-y-1 text-sm">
              <a
                href={whatsappUrl(lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-white hover:text-luxury-gold"
              >
                <span aria-hidden>💬</span> WhatsApp {WHATSAPP_DISPLAY}
              </a>
              <div>
                <a href="tel:+23059226558" className="text-gray-300 hover:text-luxury-gold">
                  {t("Call", "Appeler")} {WHATSAPP_DISPLAY}
                </a>
              </div>
            </div>
            <address className="not-italic text-gray-400 text-xs mt-4 leading-relaxed">
              Pereybere, Grand Baie
              <br />
              {t("North Mauritius", "Nord de l'Île Maurice")}
            </address>
          </div>
        </div>
        <div className="border-t border-white/10 mt-6 pt-4 sm:mt-10 sm:pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-gray-400">
          <p>
            &copy; {year} Luxora Villa. {t("All rights reserved.", "Tous droits réservés.")}
          </p>
          <p className="max-sm:hidden">
            {t(
              "Villa in Grand Baie · Villa in Mauritius · Villa in North Mauritius",
              "Villa à Grand Baie · Villa à l'Île Maurice · Villa dans le Nord de l'Île Maurice",
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}
