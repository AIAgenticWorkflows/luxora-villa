import { createFileRoute } from "@tanstack/react-router";
import PereyberePage from "@/components/pages/PereyberePage";
import { landingHead } from "@/components/LandingPage";
import { villaPageJsonLd } from "@/data/villa-jsonld";

const TITLE = "Location villa à Pereybère avec piscine privée | Luxora Villa";
const DESCRIPTION =
  "Louez une villa entière à Pereybère, nord de l'Île Maurice : 3 chambres, piscine privée, jacuzzi et toit-terrasse, à 7 minutes en voiture de la plage. Notée 9,2/10. Réservez en direct.";

export const Route = createFileRoute("/fr/pereybere-villa-rental")({
  component: PereyberePage,
  head: () =>
    landingHead({
      lang: "fr",
      path: "/fr/pereybere-villa-rental",
      title: TITLE,
      description: DESCRIPTION,
      breadcrumb: "Villa à Pereybère",
      image: "https://www.luxoravilla.com/lovable-uploads/villa-garden-balcony-og.jpg",
      extraJsonLd: [
        villaPageJsonLd({
          path: "/fr/pereybere-villa-rental",
          name: TITLE,
          description: DESCRIPTION,
          lang: "fr",
          dateModified: "2026-12-22",
        }),
      ],
    }),
});
