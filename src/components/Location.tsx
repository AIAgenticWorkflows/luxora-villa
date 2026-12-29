import { Link } from "@tanstack/react-router";
import { MapPin, Utensils, ShoppingCart, Dumbbell, Footprints, Car } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";
import ExploreNorth from "@/components/ExploreNorth";
import { GOOGLE_URL } from "@/data/reviews";

export default function Location() {
  const { t, localize, lang } = useLang();
  const pois = [
    {
      icon: MapPin,
      title: t("Pereybere Beach", "Plage de Pereybère"),
      desc: t(
        "A short 7 minute drive to Pereybere's turquoise lagoon and family friendly beach.",
        "À 7 minutes en voiture du lagon turquoise de Pereybère et de sa plage familiale.",
      ),
    },
    {
      icon: MapPin,
      title: t("Grand Baie Beach", "Plage de Grand Baie"),
      desc: t(
        "About 9 minutes by car to Grand Baie village, the north's most popular beach and marina.",
        "Environ 9 minutes en voiture jusqu'au village de Grand Baie, la plage et la marina les plus populaires du nord.",
      ),
    },
    {
      icon: Utensils,
      title: t("Restaurants & Nightlife", "Restaurants et vie nocturne"),
      desc: t(
        "Dozens of restaurants, beach bars and rooftop lounges within a 3 km radius.",
        "Des dizaines de restaurants, bars de plage et rooftops dans un rayon de 3 km.",
      ),
    },
  ];

  // Distances measured on Google Maps from the villa pin on 10 Nov 2026
  const maps = (q: string) =>
    `https://www.google.com/maps/dir/?api=1&origin=-20.003798,57.607427&destination=${encodeURIComponent(q)}`;
  const nearby = [
    {
      icon: Utensils,
      name: "Kalatua Garden Restaurant",
      kind: t("Restaurant", "Restaurant"),
      dist: "280 m",
      time: t("4 min walk", "4 min à pied"),
      walk: true,
      q: "Kalatua Garden Restaurant, Pereybere",
    },
    {
      icon: Utensils,
      name: "New Hai Hua Restaurant",
      kind: t("Chinese restaurant", "Restaurant chinois"),
      dist: "400 m",
      time: t("6 min walk", "6 min à pied"),
      walk: true,
      q: "New Hai Hua Restaurant, Grand Baie",
    },
    {
      icon: Dumbbell,
      name: "Urban Sport Grand Baie",
      kind: t("Padel and sports club", "Club de padel et de sport"),
      dist: "1.8 km",
      time: t("4 min drive", "4 min en voiture"),
      walk: false,
      q: "Urban Sport Grand Baie",
    },
    {
      icon: ShoppingCart,
      name: "Super U Grand Baie",
      kind: t("Supermarket", "Supermarché"),
      dist: "2.9 km",
      time: t("7 min drive", "7 min en voiture"),
      walk: false,
      q: "Super U Grand Bay",
    },
    {
      icon: ShoppingCart,
      name: "Winner's Pereybere",
      kind: t("Supermarket", "Supermarché"),
      dist: "3.5 km",
      time: t("7 min drive", "7 min en voiture"),
      walk: false,
      q: "Winner's Pereybere, Royal Road",
    },
  ];

  return (
    <section id="location" className="py-12 sm:py-20 bg-luxury-beige scroll-mt-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 sm:mb-12">
          <p className="text-luxury-bronze text-sm font-semibold tracking-widest uppercase mb-2">
            {t("Location", "Emplacement")}
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-luxury-dark mb-4">
            {t(
              "Pereybere, Grand Baie, the north's most sought after coast",
              "Pereybère, Grand Baie, la côte la plus prisée du nord",
            )}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-base sm:text-lg">
            {t(
              "The villa sits in a peaceful residential lane in Pereybere, minutes from Grand Baie village, the finest beaches of North Mauritius and the northern islets.",
              "La villa se trouve dans une rue résidentielle paisible à Pereybère, à quelques minutes du village de Grand Baie, des plus belles plages du nord de l'Île Maurice et des îlots du nord.",
            )}{" "}
            <Link
              to={localize("/pereybere-villa-rental") as any}
              className="text-luxury-blue underline"
            >
              {t("About our villa in Pereybere", "Notre villa à Pereybère")}
            </Link>
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 sm:gap-10 items-start">
          <div>
            <div className="rounded-xl overflow-hidden shadow-xl border border-white">
              <iframe
                title="Luxora Villa location in Pereybere, Grand Baie, Mauritius"
                src="https://www.openstreetmap.org/export/embed.html?bbox=57.60243%2C-20.00785%2C57.61243%2C-19.99985&layer=mapnik&marker=-20.003798%2C57.607427"
                className="w-full h-56 sm:h-[420px]"
                loading="lazy"
              />
            </div>
            <div className="mt-4 text-center">
              <a
                href={GOOGLE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-md bg-luxury-blue px-6 py-3 text-sm font-semibold text-white hover:bg-luxury-blue/90 transition"
              >
                {t("Open in Google Maps", "Ouvrir dans Google Maps")}
              </a>
            </div>
          </div>

          <div
            className="phone-rail sm:space-y-5"
            tabIndex={0}
            role="group"
            aria-label={t("Nearby highlights", "À proximité")}
          >
            {pois.map((p) => (
              <div
                key={p.title}
                className="flex items-start gap-4 bg-white p-5 rounded-xl shadow-sm"
              >
                <div className="shrink-0 bg-luxury-gold rounded-full p-2.5 text-luxury-dark">
                  <p.icon size={20} />
                </div>
                <div className="min-w-0">
                  <h3 className="font-serif font-bold text-lg text-luxury-dark">{p.title}</h3>
                  <p className="text-gray-600 text-sm">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 sm:mt-12">
          <h3 className="text-2xl sm:text-3xl font-serif font-bold text-luxury-dark text-center mb-2">
            {t("Close by", "À proximité")}
          </h3>
          <p className="text-gray-600 text-center text-sm mb-6">
            {t(
              "Distances from the villa by road. Tap a place for directions.",
              "Distances depuis la villa par la route. Touchez un lieu pour l'itinéraire.",
            )}
          </p>
          <ul className="phone-rail sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {nearby.map((n) => (
              <li key={n.name}>
                <a
                  href={maps(n.q)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition h-full"
                >
                  <div className="shrink-0 bg-luxury-gold rounded-full p-2.5 text-luxury-dark">
                    <n.icon size={18} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-luxury-dark leading-tight">{n.name}</p>
                    <p className="text-gray-500 text-xs">{n.kind}</p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="font-semibold text-luxury-dark text-sm">
                      {lang === "fr" ? n.dist.replace(".", ",") : n.dist}
                    </p>
                    <p className="text-gray-500 text-xs inline-flex items-center gap-1">
                      {n.walk ? <Footprints size={12} /> : <Car size={12} />}
                      {n.time}
                    </p>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <ExploreNorth />
      </div>
    </section>
  );
}
