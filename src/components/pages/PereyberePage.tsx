import { Link } from "@tanstack/react-router";
import {
  DistanceTable,
  LandingLayout,
  PageHero,
  PhotoStrip,
  Prose,
} from "@/components/LandingPage";
import { GuestQuotes } from "@/components/Reviews";
import { useLang } from "@/i18n/LanguageContext";
import { distancesFor } from "@/data/distances";
import { ratingsSentence } from "@/data/reviews";

export default function PereyberePage() {
  const { t, localize } = useLang();
  return (
    <LandingLayout
      breadcrumb={t("Villa rental in Pereybere", "Location de villa à Pereybère")}
      related={[
        {
          to: "/grand-baie-villa-with-private-pool",
          label: t("Grand Baie villa with private pool", "Villa à Grand Baie avec piscine"),
        },
        {
          to: "/blog/pereybere-beach-guide",
          label: t("Pereybere Beach guide", "Guide de la plage de Pereybère"),
        },
        {
          to: "/blog/best-beaches-north-mauritius",
          label: t("Best beaches in the north", "Plus belles plages du nord"),
        },
        { to: "/reviews", label: t("All guest reviews", "Tous les avis des voyageurs") },
      ]}
      hero={
        <PageHero
          eyebrow={t("Pereybere, North Mauritius", "Pereybère, Nord de l'Île Maurice")}
          title={t(
            "Villa rental in Pereybere with private pool",
            "Location de villa à Pereybère avec piscine privée",
          )}
          intro={t(
            "Stay in a quiet residential lane a seven-minute drive from Pereybere's turquoise lagoon, in a new 3-bedroom villa with its own pool, jacuzzi and rooftop.",
            "Séjournez dans une rue résidentielle calme à sept minutes en voiture du lagon turquoise de Pereybère, dans une villa neuve de 3 chambres avec piscine, jacuzzi et toit-terrasse.",
          )}
          image="/lovable-uploads/17d507de-ba3a-4058-abe3-c10f9cde1650.webp"
          imageAlt="Sunset over the lagoon near Pereybere Beach, North Mauritius"
        />
      }
    >
      <Prose>
        <h2>{t("Why rent a villa in Pereybere?", "Pourquoi louer une villa à Pereybère ?")}</h2>
        <p>
          {t(
            "Pereybere is the small village just north of Grand Baie, and for many visitors it is the best base on the island. Its public beach is one of the most sheltered in Mauritius, with calm, deep water that is good for swimming and snorkelling straight from the sand. The village has its own restaurants, bars, a supermarket and a bus stop, yet it stays quieter than Grand Baie in the evenings.",
            "Pereybère est le petit village juste au nord de Grand Baie, et pour beaucoup de visiteurs c'est le meilleur point de chute de l'île. Sa plage publique est l'une des plus abritées de Maurice, avec une eau calme et profonde idéale pour la baignade et le snorkeling depuis le sable. Le village a ses propres restaurants, bars, un supermarché et un arrêt de bus, tout en restant plus calme que Grand Baie le soir.",
          )}
        </p>
        <p>
          {t(
            `Renting a villa rather than a hotel room gives you a private pool, your own kitchen, space for a family or two couples, and a far lower cost per person for a week or more. Luxora Villa was built recently and is rated ${ratingsSentence("en")}.`,
            `Louer une villa plutôt qu'une chambre d'hôtel vous offre une piscine privée, votre propre cuisine, de la place pour une famille ou deux couples, et un coût par personne bien plus bas pour une semaine ou plus. Luxora Villa a été construite récemment et est notée ${ratingsSentence("fr")}.`,
          )}
        </p>

        <PhotoStrip
          photos={[
            {
              src: "/lovable-uploads/dining-pool-villa.webp",
              alt: "Outdoor dining table under the palms in front of the private pool at Luxora Villa, Pereybere",
              caption: t("Lunch by your own pool", "Déjeuner au bord de votre piscine"),
            },
            {
              src: "/lovable-uploads/bedroom-balcony.webp",
              alt: "Upstairs bedroom opening onto a private balcony at Luxora Villa",
              caption: t("Master bedroom with balcony", "Chambre principale avec balcon"),
            },
            {
              src: "/lovable-uploads/e3a75e0b-1d08-435c-a198-a5bb92cd996e.webp",
              alt: "Tropical garden and private pool seen from the rooftop of Luxora Villa",
              caption: t("The garden from the rooftop", "Le jardin vu du toit-terrasse"),
            },
            {
              src: "/lovable-uploads/kitchen-main.webp",
              alt: "Main kitchen with hob, oven and granite worktops at Luxora Villa",
              caption: t("Fully equipped main kitchen", "Cuisine principale tout équipée"),
            },
            {
              src: "/lovable-uploads/bathroom-jacuzzi.webp",
              alt: "Bathroom with jacuzzi bath and twin basins at Luxora Villa",
              caption: t("Jacuzzi bath", "Baignoire jacuzzi"),
            },
            {
              src: "/lovable-uploads/pool-night-lights.webp",
              alt: "Private pool lit up at night under the palms at Luxora Villa",
              caption: t("The pool after dark", "La piscine à la nuit tombée"),
            },
          ]}
        />

        <h2>{t("How far is everything?", "À quelle distance se trouve tout ?")}</h2>
        <p>
          {t(
            "The villa is inland from Pereybere Beach, in a residential lane between Pereybere, Grand Baie and Cap Malheureux. A car is the easiest way around: everything below is ten minutes or less away, except Mont Choisy and the airport. Pereybere Beach is also 2.6 km on foot, about 35 minutes.",
            "La villa se trouve dans les terres, dans une rue résidentielle entre Pereybère, Grand Baie et Cap Malheureux. La voiture est le moyen le plus simple de se déplacer : tout ce qui suit est à dix minutes ou moins, sauf Mont Choisy et l'aéroport. La plage de Pereybère est aussi à 2,6 km à pied, environ 35 minutes.",
          )}
        </p>
        <DistanceTable
          rows={distancesFor([
            "pereybere-beach",
            "super-u",
            "cap-malheureux",
            "bain-boeuf",
            "grand-baie-beach",
            "la-croisette",
            "mont-choisy",
            "airport",
          ])}
        />
        <p>
          {t(
            "Two restaurants are within walking distance: Kalatua Garden Restaurant (280 m) and New Hai Hua (400 m). Catamaran trips to the northern islets leave from Grand Baie.",
            "Deux restaurants sont accessibles à pied : Kalatua Garden Restaurant (280 m) et New Hai Hua (400 m). Les excursions en catamaran vers les îlots du nord partent de Grand Baie.",
          )}{" "}
          <Link to={localize("/location") as any}>{t("See the map", "Voir la carte")}</Link>.
        </p>

        <h2>{t("The villa", "La villa")}</h2>
        <p>
          {t(
            "Three air-conditioned bedrooms sleeping six, two bathrooms with a spa jacuzzi, a fully equipped kitchen plus a second utility kitchen, WiFi, Smart TV, a private pool with loungers, a rooftop terrace and two secure parking spaces.",
            "Trois chambres climatisées pour six personnes, deux salles de bain avec jacuzzi, une cuisine entièrement équipée et une seconde cuisine, WiFi, Smart TV, une piscine privée avec transats, un toit-terrasse et deux places de parking sécurisées.",
          )}{" "}
          <Link to={localize("/amenities") as any}>
            {t("See the full list of amenities.", "Voir la liste complète des équipements.")}
          </Link>
        </p>

        <GuestQuotes
          ids={["hurley-2025-03", "nilshaad-2026-07", "lamlac-2025-10", "imrit-2026-07"]}
          title={t(
            "What guests say about the location",
            "Ce que disent les voyageurs de l'emplacement",
          )}
        />

        <h2>{t("How to book", "Comment réserver")}</h2>
        <p>
          {t(
            "Rates per night are Rs 8,500 from February to June, Rs 9,000 from July to October and Rs 10,000 from November to January, for the whole villa. Use the form on this page or message us on WhatsApp with your dates and the number of guests; the host confirms the price and usually replies within the hour. You can also check live availability first.",
            "Les tarifs par nuit sont de Rs 8 500 de février à juin, Rs 9 000 de juillet à octobre et Rs 10 000 de novembre à janvier, pour toute la villa. Utilisez le formulaire de cette page ou écrivez-nous sur WhatsApp avec vos dates et le nombre de voyageurs ; l'hôte confirme le prix et répond généralement dans l'heure. Vous pouvez aussi consulter les disponibilités en temps réel.",
          )}{" "}
          <Link to={localize("/availability") as any}>
            {t("Check availability", "Voir les disponibilités")}
          </Link>
          .
        </p>
      </Prose>
    </LandingLayout>
  );
}
