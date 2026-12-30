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

export default function GrandBaiePage() {
  const { t, localize } = useLang();
  return (
    <LandingLayout
      breadcrumb={t("Grand Baie villa with private pool", "Villa à Grand Baie avec piscine privée")}
      related={[
        {
          to: "/pereybere-villa-rental",
          label: t("Villa rental in Pereybere", "Location à Pereybère"),
        },
        {
          to: "/blog/things-to-do-in-grand-baie-mauritius",
          label: t("Things to do in Grand Baie", "Que faire à Grand Baie"),
        },
        {
          to: "/blog/north-mauritius-with-kids",
          label: t("North Mauritius with kids", "Le nord avec des enfants"),
        },
        {
          to: "/blog/villa-or-hotel-in-mauritius",
          label: t("Villa or hotel in Mauritius?", "Villa ou hôtel à l'Île Maurice ?"),
        },
        { to: "/reviews", label: t("All guest reviews", "Tous les avis des voyageurs") },
      ]}
      hero={
        <PageHero
          eyebrow={t("Grand Baie, Mauritius", "Grand Baie, Île Maurice")}
          title={t(
            "A Grand Baie villa with its own private pool",
            "Une villa à Grand Baie avec sa propre piscine privée",
          )}
          intro={t(
            "Skip the shared hotel pool. Luxora Villa gives you a private pool, three bedrooms and a rooftop terrace, minutes from Grand Baie's beaches, restaurants and nightlife.",
            "Oubliez la piscine partagée de l'hôtel. Luxora Villa vous offre une piscine privée, trois chambres et un toit-terrasse, à quelques minutes des plages, restaurants et de la vie nocturne de Grand Baie.",
          )}
          image="/lovable-uploads/abb57903-7d11-459c-9ffe-7005a3f030b6.webp"
          imageAlt="Private swimming pool at Luxora Villa, Grand Baie, Mauritius"
        />
      }
    >
      <Prose>
        <h2>{t("Private pool villas in Grand Baie", "Villas avec piscine privée à Grand Baie")}</h2>
        <p>
          {t(
            "Grand Baie is the liveliest resort town in Mauritius, with the island's best selection of restaurants, bars, boutiques and boat trips. Most accommodation here is in hotels and apartment blocks with shared pools. A villa with a private pool is rarer, and it changes the holiday: swim whenever you like, let the children play without crowds, and have dinner by the water with nobody else around.",
            "Grand Baie est la station balnéaire la plus animée de l'Île Maurice, avec le meilleur choix de restaurants, bars, boutiques et sorties en mer de l'île. La plupart des hébergements sont des hôtels et résidences avec piscines partagées. Une villa avec piscine privée est plus rare, et cela change les vacances : nagez quand vous voulez, laissez les enfants jouer sans la foule, et dînez au bord de l'eau en toute intimité.",
          )}
        </p>
        <p>
          {t(
            "Luxora Villa sits in Pereybere, the quiet northern edge of Grand Baie, about 3 km and under ten minutes by car from Sunset Boulevard in the centre. You get the calm of a residential lane and the town on your doorstep.",
            "Luxora Villa se trouve à Pereybère, la partie nord et calme de Grand Baie, à environ 3 km et moins de dix minutes en voiture de Sunset Boulevard, au centre. Vous profitez du calme d'une rue résidentielle avec la ville à portée de main.",
          )}
        </p>

        <h2>{t("What you get", "Ce que vous obtenez")}</h2>
        <ul>
          <li>
            {t(
              "Private swimming pool with sun loungers and outdoor dining",
              "Piscine privée avec transats et coin repas extérieur",
            )}
          </li>
          <li>
            {t(
              "3 air-conditioned bedrooms (two king beds, one queen), sleeps 6",
              "3 chambres climatisées (deux lits king-size, un lit queen-size), jusqu'à 6 personnes",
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
              "Rooftop terrace with sunset views",
              "Toit-terrasse avec vue sur le coucher du soleil",
            )}
          </li>
          <li>{t("Full kitchen, WiFi, Smart TV", "Cuisine complète, WiFi, Smart TV")}</li>
          <li>
            {t(
              "Two secure parking spaces behind the gate",
              "Deux places de parking sécurisées derrière le portail",
            )}
          </li>
          <li>{t("A host who lives nearby", "Un hôte qui habite à proximité")}</li>
          <li>
            {t(
              "Check-in from 15:00, check-out by 11:00, minimum stay of 2 nights",
              "Arrivée à partir de 15h00, départ avant 11h00, séjour minimum de 2 nuits",
            )}
          </li>
        </ul>
        <p>
          {t(
            `You rent the whole house directly from the owner. Guests rate it ${ratingsSentence("en")}.`,
            `Vous louez toute la maison, directement auprès du propriétaire. Les voyageurs la notent ${ratingsSentence("fr")}.`,
          )}
        </p>

        <PhotoStrip
          photos={[
            {
              src: "/lovable-uploads/dining-pool-villa.webp",
              alt: "Outdoor dining table under the palms in front of the private pool at Luxora Villa, Grand Baie",
              caption: t(
                "Dining under the palms by the pool",
                "Repas sous les palmiers au bord de la piscine",
              ),
            },
            {
              src: "/lovable-uploads/bedroom-pool-view.webp",
              alt: "Bedroom with glass doors opening straight onto the private pool at Luxora Villa",
              caption: t("Bedroom that opens onto the pool", "Chambre qui donne sur la piscine"),
            },
            {
              src: "/lovable-uploads/living-room-pool-view.webp",
              alt: "Living room opening onto the private pool at Luxora Villa",
              caption: t(
                "Living room onto the pool terrace",
                "Salon ouvert sur la terrasse de la piscine",
              ),
            },
            {
              src: "/lovable-uploads/villa-pool-exterior.webp",
              alt: "Private pool and sun terrace in front of Luxora Villa, Grand Baie, Mauritius",
              caption: t("Sun terrace and loungers", "Terrasse et transats"),
            },
            {
              src: "/lovable-uploads/dining-palms.webp",
              alt: "Outdoor dining table for six on the stone terrace at Luxora Villa",
              caption: t("Table for six outdoors", "Table pour six en plein air"),
            },
            {
              src: "/lovable-uploads/pool-night-lights.webp",
              alt: "Private pool lit up at night under the palms at Luxora Villa",
              caption: t("Evening swims under the lights", "Baignade du soir sous les lumières"),
            },
          ]}
        />

        <h2>
          {t(
            "Distances to Grand Baie's beaches and town",
            "Distances jusqu'aux plages et au centre de Grand Baie",
          )}
        </h2>
        <p>
          {t(
            "Everything in Grand Baie is a short drive. Grand Baie Public Beach and the shops of Sunset Boulevard are under ten minutes away, and the quieter beaches of Pereybere, Bain Boeuf and La Cuvette are just as close.",
            "Tout Grand Baie est à quelques minutes en voiture. La plage publique de Grand Baie et les boutiques de Sunset Boulevard sont à moins de dix minutes, et les plages plus calmes de Pereybère, Bain Bœuf et La Cuvette sont tout aussi proches.",
          )}
        </p>
        <DistanceTable
          rows={distancesFor([
            "sunset-boulevard",
            "grand-baie-beach",
            "la-croisette",
            "super-u",
            "la-cuvette",
            "pereybere-beach",
            "bain-boeuf",
            "mont-choisy",
            "airport",
          ])}
        />

        <h2>{t("Is this villa right for your trip?", "Cette villa vous convient-elle ?")}</h2>
        <p>
          {t(
            "Luxora Villa suits a family or a group of friends of up to six who want a pool to themselves, a quiet street at night and a kitchen to cook in, with a car to reach the beaches and Grand Baie's restaurants in under ten minutes.",
            "Luxora Villa convient à une famille ou à un groupe d'amis, jusqu'à six personnes, qui veulent une piscine rien que pour eux, une rue calme la nuit et une cuisine pour préparer leurs repas, avec une voiture pour rejoindre les plages et les restaurants de Grand Baie en moins de dix minutes.",
          )}
        </p>
        <p>
          {t(
            "Pereybere Beach is 6 minutes away by car. There is no daily housekeeping or chef, and pets are not allowed. A cot is available on request.",
            "La plage de Pereybère est à 6 minutes en voiture. Il n'y a ni ménage quotidien ni chef, et les animaux ne sont pas acceptés. Un lit bébé est disponible sur demande.",
          )}
        </p>

        <h2>{t("Things to do in Grand Baie", "Que faire à Grand Baie")}</h2>
        <p>
          {t(
            "Catamaran cruises to Gabriel and Flat Island leave from Grand Baie, along with glass-bottom boats, diving and parasailing. In town you have the Grand Baie Bazaar, La Croisette mall and dozens of restaurants and bars. For a full list, read our guide to",
            "Les croisières en catamaran vers l'île Gabriel et l'île Plate partent de Grand Baie, tout comme les bateaux à fond de verre, la plongée et le parachute ascensionnel. En ville, vous trouverez le Bazar de Grand Baie, le centre commercial La Croisette et des dizaines de restaurants et bars. Pour la liste complète, lisez notre guide",
          )}{" "}
          <Link to={localize("/blog/things-to-do-in-grand-baie-mauritius") as any}>
            {t("25 things to do in Grand Baie", "25 choses à faire à Grand Baie")}
          </Link>
          .
        </p>

        <GuestQuotes
          ids={["akshay-2024-12", "chutkai-2024-12", "jessie-2026-11", "imrit-2026-07"]}
          title={t("What guests say about the villa", "Ce que disent les voyageurs de la villa")}
        />

        <h2>{t("Booking direct", "Réserver en direct")}</h2>
        <p>
          {t(
            "Rates per night are Rs 8,500 from February to June, Rs 9,000 from July to October and Rs 10,000 from November to January. Send your dates through the form on this page or on WhatsApp and the host will reply with a personalised quote. Luxora Villa is also listed on Booking.com if you prefer to book there.",
            "Les tarifs par nuit sont de Rs 8 500 de février à juin, Rs 9 000 de juillet à octobre et Rs 10 000 de novembre à janvier. Envoyez vos dates via le formulaire de cette page ou sur WhatsApp et l'hôte vous répondra avec un devis personnalisé. Luxora Villa est aussi sur Booking.com si vous préférez réserver là-bas.",
          )}
        </p>
      </Prose>
    </LandingLayout>
  );
}
