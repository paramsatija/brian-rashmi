import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/Footer";
import ContactSection from "@/components/contact/ContactSection";
import CommunityCTA from "@/components/home/CommunityCTA";
export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#FDF8F0]">
      <Navbar />
            <CommunityCTA />
      <ContactSection />
      <Footer />
    </main>
  );
}
