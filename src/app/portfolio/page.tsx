import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/Footer";
import PortfolioGallery from "@/components/portfolio/PortfolioGallery";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfolio | Rashmi Agarwal - Art & Design Works",
  description: "Explore Rashmi Agarwal's diverse portfolio - from silk paintings to royal commissions, QIAF exhibitions, and innovative design projects spanning two decades.",
  openGraph: {
    title: "Portfolio | Rashmi Agarwal - Art & Design Works",
    description: "Explore Rashmi Agarwal's diverse portfolio - from silk paintings to royal commissions and innovative design projects.",
    url: "https://www.rashmiagarwal.net/portfolio",
  },
};

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-[#fae6e6]">
      <Navbar />
      <PortfolioGallery />
      <Footer />
    </main>
  );
}
