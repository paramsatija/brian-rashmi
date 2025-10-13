import Navbar from "@/components/navigation/Navbar";
import HeroSection from "@/components/hero/HeroSection";
import QuickIntroduction from "@/components/about/QuickIntroduction";
import FeaturedCarousel from "@/components/home/FeaturedCarousel";
import PartnersSection from "@/components/home/PartnersSection";
import ArtistShowcase from "@/components/home/ArtistShowcase";
import CommunityCTA from "@/components/home/CommunityCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <QuickIntroduction />
      <FeaturedCarousel />
      <PartnersSection />
      <ArtistShowcase />
      <CommunityCTA />
      <Footer />
    </main>
  );
}
