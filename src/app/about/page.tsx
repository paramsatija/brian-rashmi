import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/Footer";
import AboutHero from "@/components/about/AboutHero";
import ThroughMyEyes from "@/components/about/ThroughMyEyes";
import QuickIntroduction from "@/components/about/QuickIntroduction";
import AnimatedImageGallery from "@/components/about/AnimatedImageGallery";
import ArtistCurator from "@/components/about/ArtistCurator";
import VolunteerLeadership from "@/components/about/VolunteerLeadership";
import GlobalLeaders from "@/components/about/GlobalLeaders";
import PressRecognition from "@/components/about/PressRecognition";
import Philosophy from "@/components/about/Philosophy";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Rashmi Agarwal | Journey of Excellence",
  description: "Discover the inspiring journey of Rashmi Agarwal - from artist to entrepreneur. Founder of MAPS International and Qatar International Art Festival, based in Qatar since 2005.",
  openGraph: {
    title: "About Rashmi Agarwal | Journey of Excellence",
    description: "Discover the inspiring journey of Rashmi Agarwal - from artist to entrepreneur.",
    url: "https://www.rashmiagarwal.net/about",
  },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#fae6e6]">
      <Navbar />
      <AboutHero />
      <ThroughMyEyes />
      <QuickIntroduction />
      <AnimatedImageGallery />
      <ArtistCurator />
      <VolunteerLeadership />
      <GlobalLeaders />
      <PressRecognition />
      <Philosophy />
      <Footer />
    </main>
  );
}
