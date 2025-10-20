import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/Footer";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Rashmi Agarwal",
  description: "Privacy policy for Rashmi Agarwal's portfolio website. Learn how we handle and protect your personal information.",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#fae6e6]">
      <Navbar />
      
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-bold text-[#301822] mb-8">
            Privacy Policy
          </h1>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-[#2d2d2d]/70 text-lg leading-relaxed mb-6">
              Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>

            <section className="mb-8">
              <h2 className="text-3xl font-bold text-[#2d2d2d] mb-4">Introduction</h2>
              <p className="text-[#2d2d2d]/70 leading-relaxed mb-4">
                Welcome to Rashmi Agarwal's portfolio website. This Privacy Policy explains how we collect, 
                use, and protect your personal information when you visit our website.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-3xl font-bold text-[#2d2d2d] mb-4">Information We Collect</h2>
              <p className="text-[#2d2d2d]/70 leading-relaxed mb-4">
                We may collect the following types of information:
              </p>
              <ul className="list-disc pl-6 text-[#2d2d2d]/70 space-y-2">
                <li>Contact information (name, email address) when you reach out to us</li>
                <li>Usage data (pages visited, time spent on site) through analytics</li>
                <li>Device information (browser type, IP address) for security purposes</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-3xl font-bold text-[#2d2d2d] mb-4">How We Use Your Information</h2>
              <p className="text-[#2d2d2d]/70 leading-relaxed mb-4">
                Your information is used to:
              </p>
              <ul className="list-disc pl-6 text-[#2d2d2d]/70 space-y-2">
                <li>Respond to your inquiries and communication</li>
                <li>Improve our website and user experience</li>
                <li>Ensure website security and prevent fraud</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-3xl font-bold text-[#2d2d2d] mb-4">Data Protection</h2>
              <p className="text-[#2d2d2d]/70 leading-relaxed mb-4">
                We implement appropriate security measures to protect your personal information. 
                However, no method of transmission over the internet is 100% secure.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-3xl font-bold text-[#2d2d2d] mb-4">Third-Party Services</h2>
              <p className="text-[#2d2d2d]/70 leading-relaxed mb-4">
                This website may contain links to third-party websites. We are not responsible for 
                the privacy practices of these external sites.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-3xl font-bold text-[#2d2d2d] mb-4">Contact Us</h2>
              <p className="text-[#2d2d2d]/70 leading-relaxed mb-4">
                If you have questions about this Privacy Policy, please contact us at:
              </p>
              <p className="text-[#2d2d2d]/70 leading-relaxed">
                Email: <a href="mailto:rashmi.maps@gmail.com" className="text-[#301822] hover:underline">rashmi.maps@gmail.com</a>
              </p>
            </section>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

