import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/Footer";
import JourneyTimeline from "@/components/about/JourneyTimeline";
import Philosophy from "@/components/about/Philosophy";
import AwardsPress from "@/components/about/AwardsPress";
import AnimatedImageGallery from "@/components/about/AnimatedImageGallery";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#FDF8F0]">
      <Navbar />
      <AnimatedImageGallery />
      <JourneyTimeline />
      <Philosophy />
      <AwardsPress />
      <Footer />
    </main>
  );
}
