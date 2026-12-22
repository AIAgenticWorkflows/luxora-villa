import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FreeDatesBand from "@/components/FreeDatesBand";
import Gallery from "@/components/Gallery";
import VideoTour from "@/components/VideoTour";
import Features from "@/components/Features";
import AvailabilityCalendar from "@/components/AvailabilityCalendar";
import Reviews from "@/components/Reviews";
import Location from "@/components/Location";
import FAQ from "@/components/FAQ";
import BlogHighlights from "@/components/BlogHighlights";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import type { BlogCard } from "@/lib/blog-cards";

/** Home page body, shared by / (English) and /fr (French). */
export default function HomePage({ guides }: { guides: BlogCard[] }) {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main id="main">
        <HeroSection />
        <FreeDatesBand />
        <Gallery preview />
        <VideoTour />
        <Reviews />
        <Features compact />
        <AvailabilityCalendar />
        <Location />
        <BlogHighlights posts={guides} />
        <FAQ />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
