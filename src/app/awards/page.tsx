import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/Footer";
import AwardsHero from "@/components/awards/AwardsHero";
import AwardsGallery from "@/components/awards/AwardsGallery";
import PressFeatures from "@/components/awards/PressFeatures";

export default function AwardsPage() {
  return (
    <main className="min-h-screen bg-[#FDF8F0]">
      <Navbar />
      <AwardsHero />
      <AwardsGallery />
      <PressFeatures />
      <Footer />
    </main>
  );
}
