import { Bed, Bath, Utensils, Waves, Sun, Tv, Wifi, Car, Palmtree, Snowflake } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";
import SectionLink from "./SectionLink";

/**
 * compact (home page): icon and title only, two columns on phones and five on desktop,
 * with a link to the amenities page for the descriptions.
 */
export default function Features({ compact = false }: { compact?: boolean }) {
  const { t } = useLang();
  const features = [
    {
      icon: Bed,
      title: t("3 Bedrooms, Sleeps 6", "3 chambres, jusqu'à 6 personnes"),
      desc: t(
        "Three air-conditioned bedrooms with premium linens and blackout curtains, ideal for families or two couples travelling together.",
        "Trois chambres climatisées avec linge de qualité et rideaux occultants, idéales pour les familles ou deux couples voyageant ensemble.",
      ),
    },
    {
      icon: Bath,
      title: t("2 Bathrooms + Jacuzzi", "2 salles de bain + jacuzzi"),
      desc: t(
        "Two modern bathrooms: one with a rain shower, the other with a spa jacuzzi bath to unwind after a day at the beach.",
        "Deux salles de bain modernes : l'une avec douche à effet pluie, l'autre avec baignoire jacuzzi pour se détendre après une journée à la plage.",
      ),
    },
    {
      icon: Waves,
      title: t("Private Swimming Pool", "Piscine privée"),
      desc: t(
        "A sparkling private pool with sun loungers and a shaded outdoor lounge, exclusively yours during your stay.",
        "Une piscine privée avec transats et un salon extérieur ombragé, exclusivement pour vous pendant votre séjour.",
      ),
    },
    {
      icon: Sun,
      title: t("Rooftop Terrace", "Terrasse sur le toit"),
      desc: t(
        "A private rooftop with panoramic views of Pereybere and Grand Baie, perfect for sunset apéro.",
        "Un toit privé avec vue panoramique sur Pereybère et Grand Baie, parfait pour l'apéro au coucher du soleil.",
      ),
    },
    {
      icon: Utensils,
      title: t("Fully Equipped Kitchen", "Cuisine entièrement équipée"),
      desc: t(
        "Cook like a local with a full kitchen featuring oven, hob, dishwasher, Nespresso and everything you need.",
        "Cuisinez comme un local avec une cuisine complète : four, plaques, lave-vaisselle, Nespresso et tout le nécessaire.",
      ),
    },
    {
      icon: Tv,
      title: t("Smart TV & Google Home", "Smart TV et Google Home"),
      desc: t(
        "Smart TV with streaming apps (bring your own account) and Google Home for music, lights and voice control.",
        "Smart TV avec applis de streaming (votre propre compte) et Google Home pour la musique, les lumières et la commande vocale.",
      ),
    },
    {
      icon: Wifi,
      title: t("Free WiFi", "WiFi gratuit"),
      desc: t(
        "Complimentary WiFi throughout the villa, great for remote work and streaming.",
        "WiFi gratuit dans toute la villa, idéal pour le télétravail et le streaming.",
      ),
    },
    {
      icon: Snowflake,
      title: t("Air Conditioning", "Climatisation"),
      desc: t(
        "Individually controlled AC in every bedroom.",
        "Climatisation individuelle dans chaque chambre.",
      ),
    },
    {
      icon: Car,
      title: t("Free Private Parking", "Parking privé gratuit"),
      desc: t(
        "Two secure parking spaces inside the property, so you never need to park on the street.",
        "Deux places de parking sécurisées sur la propriété, pour ne jamais avoir à se garer dans la rue.",
      ),
    },
    {
      icon: Palmtree,
      title: t("Close to the Beach", "Proche de la plage"),
      desc: t(
        "Only minutes to Pereybere Beach and Grand Baie's turquoise lagoon and vibrant village centre.",
        "À quelques minutes de la plage de Pereybère, du lagon turquoise de Grand Baie et du centre du village animé.",
      ),
    },
  ];

  return (
    <section id="features" className="py-12 sm:py-20 bg-luxury-beige scroll-mt-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 sm:mb-12">
          <p className="text-luxury-bronze text-sm font-semibold tracking-widest uppercase mb-2">
            {t("Amenities", "Équipements")}
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-luxury-dark mb-4">
            {t(
              "Everything you need for a perfect Mauritius holiday",
              "Tout ce qu'il faut pour des vacances parfaites à l'Île Maurice",
            )}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-base sm:text-lg">
            {t(
              "Luxora Villa combines the space of a private home with the amenities of a boutique hotel, designed for effortless island living.",
              "Luxora Villa allie l'espace d'une maison privée aux prestations d'un hôtel boutique, pour une vie insulaire sans effort.",
            )}
          </p>
        </div>

        <div
          className={`grid auto-rows-fr ${compact ? "grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6"}`}
        >
          {features.map((f) => (
            <div
              key={f.title}
              className={`bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow ${compact ? "flex items-center gap-2.5 p-3 sm:gap-4 sm:p-5 lg:flex-col lg:text-center" : "flex items-start gap-4 p-4 sm:block sm:p-6"}`}
            >
              <div
                className={`shrink-0 inline-flex rounded-full bg-luxury-blue/10 text-luxury-blue sm:p-3 ${compact ? "p-2" : "p-2.5 sm:mb-4"}`}
              >
                <f.icon size={22} />
              </div>
              <div className="min-w-0">
                <h3
                  className={`font-serif font-bold text-luxury-dark ${compact ? "text-sm sm:text-base leading-tight" : "text-base mb-1 sm:text-lg sm:mb-2"}`}
                >
                  {f.title}
                </h3>
                {!compact && (
                  <p className="text-gray-600 text-sm leading-snug sm:leading-relaxed">{f.desc}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        {compact && (
          <div className="text-center mt-6 sm:mt-8">
            <SectionLink
              id="amenities"
              className="text-luxury-bronze font-semibold hover:underline"
            >
              {t("See all amenities in detail →", "Voir tous les équipements en détail →")}
            </SectionLink>
          </div>
        )}
      </div>
    </section>
  );
}
