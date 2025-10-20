import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/Footer";
import AwardsHero from "@/components/awards/AwardsHero";
import AwardsGallery from "@/components/awards/AwardsGallery";
import PressFeatures from "@/components/awards/PressFeatures";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Awards & Recognition | Rashmi Agarwal",
  description: "Celebrating achievements and recognition - Best NRI Women Entrepreneur Award 2019, American Global Business Awards 2025, and features in international media.",
  openGraph: {
    title: "Awards & Recognition | Rashmi Agarwal",
    description: "Celebrating achievements and recognition spanning entrepreneurship, art, and women's empowerment.",
    url: "https://www.rashmiagarwal.net/awards",
  },
};

export default function AwardsPage() {
  return (
    <main className="min-h-screen bg-[#fae6e6]">
      <Navbar />
      <AwardsHero />
      <AwardsGallery />
      <PressFeatures />
      <Footer />
    </main>
  );
}
