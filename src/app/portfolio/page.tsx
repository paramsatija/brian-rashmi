import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/Footer";
import PortfolioGallery from "@/components/portfolio/PortfolioGallery";

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-[#FDF8F0]">
      <Navbar />
      <PortfolioGallery />
      <Footer />
    </main>
  );
}
