import { createFileRoute } from "@tanstack/react-router";
import SectionPage from "@/components/pages/SectionPage";
import Reviews from "@/components/Reviews";
import { landingHead } from "@/components/LandingPage";
import { reviewsPageJsonLd } from "@/data/reviews";

const TITLE = "Avis des voyageurs : 9,2/10 Booking.com, 5,0/5 Google | Luxora Villa, Grand Baie";
const DESCRIPTION =
  "Lisez les avis des voyageurs sur Luxora Villa à Pereybère, Grand Baie : notée 9,2/10 Fabuleux sur Booking.com et 5,0/5 sur Google pour son calme, sa propreté, sa piscine privée et son hôte.";

export const Route = createFileRoute("/fr/reviews")({
  component: Page,
  head: () =>
    landingHead({
      lang: "fr",
      path: "/fr/reviews",
      title: TITLE,
      description: DESCRIPTION,
      breadcrumb: "Avis",
      extraJsonLd: [reviewsPageJsonLd()],
    }),
});

function Page() {
  return (
    <SectionPage breadcrumb="Avis" title="Avis des voyageurs sur Luxora Villa">
      <Reviews all />
    </SectionPage>
  );
}
