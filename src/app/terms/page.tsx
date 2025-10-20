import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/Footer";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use | Rashmi Agarwal",
  description: "Terms of use for Rashmi Agarwal's portfolio website. Please read these terms carefully before using our services.",
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#fae6e6]">
      <Navbar />
      
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-bold text-[#301822] mb-8">
            Terms of Use
          </h1>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-[#2d2d2d]/70 text-lg leading-relaxed mb-6">
              Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>

            <section className="mb-8">
              <h2 className="text-3xl font-bold text-[#2d2d2d] mb-4">Acceptance of Terms</h2>
              <p className="text-[#2d2d2d]/70 leading-relaxed mb-4">
                By accessing and using this website, you accept and agree to be bound by the terms 
                and provisions of this agreement. If you do not agree to these terms, please do not 
                use this website.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-3xl font-bold text-[#2d2d2d] mb-4">Intellectual Property</h2>
              <p className="text-[#2d2d2d]/70 leading-relaxed mb-4">
                All content on this website, including but not limited to text, images, artwork, 
                designs, and multimedia, is the property of Rashmi Agarwal or used with permission. 
                Unauthorized use, reproduction, or distribution is strictly prohibited.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-3xl font-bold text-[#2d2d2d] mb-4">Use License</h2>
              <p className="text-[#2d2d2d]/70 leading-relaxed mb-4">
                Permission is granted to temporarily view and navigate the materials on this website 
                for personal, non-commercial use only. This license does not include:
              </p>
              <ul className="list-disc pl-6 text-[#2d2d2d]/70 space-y-2">
                <li>Modifying or copying the materials</li>
                <li>Using the materials for commercial purposes</li>
                <li>Attempting to reverse engineer any software on this website</li>
                <li>Removing any copyright or proprietary notations</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-3xl font-bold text-[#2d2d2d] mb-4">Artwork and Images</h2>
              <p className="text-[#2d2d2d]/70 leading-relaxed mb-4">
                All artwork, photographs, and creative works displayed on this website are original 
                works by Rashmi Agarwal or used with proper authorization. Any reproduction, 
                distribution, or commercial use requires explicit written permission.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-3xl font-bold text-[#2d2d2d] mb-4">Disclaimer</h2>
              <p className="text-[#2d2d2d]/70 leading-relaxed mb-4">
                The materials on this website are provided "as is." We make no warranties, 
                expressed or implied, and hereby disclaim all other warranties. Furthermore, 
                we do not warrant or make any representations concerning the accuracy, likely 
                results, or reliability of the use of the materials on this website.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-3xl font-bold text-[#2d2d2d] mb-4">Links to Third-Party Websites</h2>
              <p className="text-[#2d2d2d]/70 leading-relaxed mb-4">
                This website may contain links to external websites. We have no control over the 
                content and nature of these sites and are not responsible for their availability 
                or content.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-3xl font-bold text-[#2d2d2d] mb-4">Modifications</h2>
              <p className="text-[#2d2d2d]/70 leading-relaxed mb-4">
                We reserve the right to revise these terms of use at any time without notice. 
                By using this website, you agree to be bound by the current version of these terms.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-3xl font-bold text-[#2d2d2d] mb-4">Contact Information</h2>
              <p className="text-[#2d2d2d]/70 leading-relaxed mb-4">
                For questions about these Terms of Use, please contact:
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

