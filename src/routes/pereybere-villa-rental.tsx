import { createFileRoute } from "@tanstack/react-router";
import PereyberePage from "@/components/pages/PereyberePage";
import { landingHead } from "@/components/LandingPage";
import { villaPageJsonLd } from "@/data/villa-jsonld";

const TITLE = "Villa in Pereybere with Private Pool, Sleeps 6 | Luxora Villa";
const DESCRIPTION =
  "Rent a whole villa in Pereybere, North Mauritius: 3 bedrooms, private pool, jacuzzi and rooftop terrace, 7 minutes' drive from Pereybere Beach. Rated 9.2/10. Book direct with the owner.";

export const Route = createFileRoute("/pereybere-villa-rental")({
  component: PereyberePage,
  head: () =>
    landingHead({
      path: "/pereybere-villa-rental",
      title: TITLE,
      description: DESCRIPTION,
      breadcrumb: "Villa in Pereybere",
      image: "https://www.luxoravilla.com/lovable-uploads/villa-garden-balcony-og.jpg",
      extraJsonLd: [
        villaPageJsonLd({
          path: "/pereybere-villa-rental",
          name: TITLE,
          description: DESCRIPTION,
          lang: "en",
          dateModified: "2026-12-22",
        }),
      ],
    }),
});
