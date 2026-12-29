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
      breadcrumb={t("Villa in Pereybere", "Villa à Pereybère")}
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
            "Villa in Pereybere with private pool",
            "Location villa à Pereybère avec piscine privée",
          )}
          intro={t(
            "Luxora Villa is a new 3-bedroom villa for up to six, with its own pool, jacuzzi and rooftop, in a quiet residential lane seven minutes' drive from Pereybere Beach.",
            "Luxora Villa est une villa neuve de 3 chambres pour six personnes, avec piscine, jacuzzi et toit-terrasse, dans une rue résidentielle calme à sept minutes en voiture de la plage de Pereybère.",
          )}
          image="/lovable-uploads/villa-pool-exterior.webp"
          imageAlt={t(
            "Private pool and sun terrace in front of Luxora Villa, Pereybere, Mauritius",
            "Piscine privée et terrasse devant Luxora Villa, Pereybère, Île Maurice",
          )}
        />
      }
    >
      <Prose>
        <h2>{t("The villa at a glance", "La villa en bref")}</h2>
        <ul>
          <li>
            {t(
              "3 air-conditioned bedrooms (two king beds, one queen), sleeps 6",
              "3 chambres climatisées (deux lits king-size, un lit queen-size), 6 personnes",
            )}
          </li>
          <li>
            {t(
              "Private pool with loungers and an outdoor dining table, not shared with anyone",
              "Piscine privée avec transats et table extérieure, rien n'est partagé",
            )}
          </li>
          <li>
            {t(
              "2 bathrooms, one with a jacuzzi bath",
              "2 salles de bain, dont une avec baignoire jacuzzi",
            )}
          </li>
          <li>
            {t(
              "Rooftop terrace for the sunset, and a balcony over the pool",
              "Toit-terrasse pour le coucher du soleil, et un balcon qui donne sur la piscine",
            )}
          </li>
          <li>
            {t(
              "Fully equipped kitchen plus a second kitchen, WiFi and Smart TV",
              "Cuisine entièrement équipée et une seconde cuisine, WiFi et Smart TV",
            )}
          </li>
          <li>
            {t(
              "Two secure parking spaces behind the gate",
              "Deux places de parking sécurisées derrière le portail",
            )}
          </li>
          <li>{t("Minimum stay of 2 nights", "Séjour minimum de 2 nuits")}</li>
        </ul>
        <p>
          {t(
            `You rent the whole house directly from the owner. Guests rate it ${ratingsSentence("en")}.`,
            `Vous louez toute la maison, directement auprès du propriétaire. Les voyageurs la notent ${ratingsSentence("fr")}.`,
          )}{" "}
          <Link to={localize("/amenities") as any}>
            {t("See the full list of amenities", "Voir la liste complète des équipements")}
          </Link>
          .
        </p>

        <PhotoStrip
          photos={[
            {
              src: "/lovable-uploads/dining-pool-villa.webp",
              alt: t(
                "Outdoor dining table under the palms in front of the private pool at Luxora Villa, Pereybere",
                "Table extérieure sous les palmiers devant la piscine privée de Luxora Villa, Pereybère",
              ),
              caption: t("Lunch by your own pool", "Déjeuner au bord de votre piscine"),
            },
            {
              src: "/lovable-uploads/bedroom-balcony.webp",
              alt: t(
                "Upstairs bedroom opening onto a private balcony at Luxora Villa",
                "Chambre à l'étage ouverte sur un balcon privé, Luxora Villa",
              ),
              caption: t("Upstairs bedroom with balcony", "Chambre à l'étage avec balcon"),
            },
            {
              src: "/lovable-uploads/e3a75e0b-1d08-435c-a198-a5bb92cd996e.webp",
              alt: t(
                "Tropical garden and private pool seen from the rooftop of Luxora Villa",
                "Jardin tropical et piscine privée vus depuis le toit-terrasse de Luxora Villa",
              ),
              caption: t("The garden from the rooftop", "Le jardin vu du toit-terrasse"),
            },
            {
              src: "/lovable-uploads/kitchen-main.webp",
              alt: t(
                "Main kitchen with hob, oven and granite worktops at Luxora Villa",
                "Cuisine principale avec plaques, four et plans de travail en granit, Luxora Villa",
              ),
              caption: t("Fully equipped main kitchen", "Cuisine principale tout équipée"),
            },
            {
              src: "/lovable-uploads/bathroom-jacuzzi.webp",
              alt: t(
                "Bathroom with jacuzzi bath and twin basins at Luxora Villa",
                "Salle de bain avec baignoire jacuzzi et double vasque, Luxora Villa",
              ),
              caption: t("Jacuzzi bath", "Baignoire jacuzzi"),
            },
            {
              src: "/lovable-uploads/pool-night-lights.webp",
              alt: t(
                "Private pool lit up at night under the palms at Luxora Villa",
                "Piscine privée éclairée la nuit sous les palmiers, Luxora Villa",
              ),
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

        <h2>{t("Why stay in Pereybere?", "Pourquoi séjourner à Pereybère ?")}</h2>
        <p>
          {t(
            "Pereybere is the small village just north of Grand Baie. Its public beach is one of the most sheltered in the north, with a calm lagoon that is good for swimming, and snorkelling around the rocks at either end. The village has its own restaurants, bars, a supermarket and a bus stop, yet it stays quieter than Grand Baie in the evenings.",
            "Pereybère est le petit village juste au nord de Grand Baie. Sa plage publique est l'une des plus abritées du nord, avec un lagon calme idéal pour la baignade et du snorkeling autour des rochers à chaque extrémité. Le village a ses propres restaurants, bars, un supermarché et un arrêt de bus, tout en restant plus calme que Grand Baie le soir.",
          )}{" "}
          <Link to={localize("/blog/pereybere-beach-guide") as any}>
            {t("Read our Pereybere Beach guide", "Lire notre guide de la plage de Pereybère")}
          </Link>
          .
        </p>
        <p>
          {t(
            "Holiday homes here are advertised as villas, bungalows or campements, and the words are used loosely, so check what is private and what is shared before you book. Luxora Villa is a two-storey house with its own gate, garden and pool, and there are no other guests on site.",
            "Ici, les locations de vacances s'appellent villas, bungalows ou campements, et ces mots sont employés assez librement : vérifiez ce qui est privé et ce qui est partagé avant de réserver. Luxora Villa est une maison à étage avec son propre portail, son jardin et sa piscine, sans aucun autre client sur place.",
          )}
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
