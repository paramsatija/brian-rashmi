import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/Footer";
import JourneyTimeline from "@/components/about/JourneyTimeline";
import Philosophy from "@/components/about/Philosophy";
import AnimatedImageGallery from "@/components/about/AnimatedImageGallery";
import QuickIntroduction from "@/components/about/QuickIntroduction";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#FDF8F0]">
      <Navbar />
      <QuickIntroduction />
      <AnimatedImageGallery />
      <JourneyTimeline />
      <Philosophy />
      <Footer />
    </main>
  );
}
