import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/Footer";
import ContactSection from "@/components/contact/ContactSection";
import CommunityCTA from "@/components/home/CommunityCTA";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Rashmi Agarwal | Get in Touch",
  description: "Connect with Rashmi Agarwal for collaborations, commissions, speaking engagements, or inquiries about MAPS International and QIAF.",
  openGraph: {
    title: "Contact Rashmi Agarwal | Get in Touch",
    description: "Connect with Rashmi Agarwal for collaborations, commissions, and speaking engagements.",
    url: "https://www.rashmiagarwal.net/contact",
  },
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#fae6e6]">
      <Navbar />
            <CommunityCTA />
      <ContactSection />
      <Footer />
    </main>
  );
}
