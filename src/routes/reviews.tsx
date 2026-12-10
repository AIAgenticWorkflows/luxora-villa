import { createFileRoute } from "@tanstack/react-router";
import SectionPage from "@/components/pages/SectionPage";
import Reviews from "@/components/Reviews";
import { landingHead } from "@/components/LandingPage";
import { reviewsPageJsonLd } from "@/data/reviews";

const TITLE = "Guest Reviews: 9.2/10 Booking.com, 5.0/5 Google | Luxora Villa, Grand Baie";
const DESCRIPTION =
  "Read what guests say about Luxora Villa in Pereybere, Grand Baie: rated 9.2/10 Superb on Booking.com and 5.0/5 on Google for its calm lane, cleanliness, private pool and host.";

export const Route = createFileRoute("/reviews")({
  component: Page,
  head: () =>
    landingHead({
      path: "/reviews",
      title: TITLE,
      description: DESCRIPTION,
      breadcrumb: "Reviews",
      extraJsonLd: [reviewsPageJsonLd()],
    }),
});

function Page() {
  return (
    <SectionPage breadcrumb="Reviews" title="Luxora Villa guest reviews">
      <Reviews all />
    </SectionPage>
  );
}
