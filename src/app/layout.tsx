import type { Metadata } from "next";
import {  Outfit, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import PageTransitionProvider from "@/components/transitions/PageTransitionProvider";



const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Base URL for metadata - change this when deploying to production
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Rashmi Agarwal - Artist, Entrepreneur, Designer",
  description: "Portfolio of Rashmi Agarwal - Celebrated entrepreneur, artist, and designer. Founder of MAPS International and Qatar International Art Festival.",
  keywords: ["Rashmi Agarwal", "Artist", "Entrepreneur", "Designer", "MAPS International", "Qatar International Art Festival", "QIAF", "Silk Painting", "Women Entrepreneur"],
  authors: [{ name: "Rashmi Agarwal" }],
  creator: "Rashmi Agarwal",
  publisher: "Rashmi Agarwal",
  
  // Open Graph tags for social media sharing
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "Rashmi Agarwal - Artist, Entrepreneur, Designer",
    description: "Celebrated entrepreneur, artist, and designer. Founder of MAPS International and Qatar International Art Festival.",
    siteName: "Rashmi Agarwal Portfolio",
    images: [
      {
        url: "/images/rashmi feature photo.jpg",
        width: 1200,
        height: 630,
        alt: "Rashmi Agarwal - Artist and Entrepreneur",
      },
    ],
  },
  
  // Twitter Card tags
  twitter: {
    card: "summary_large_image",
    title: "Rashmi Agarwal - Artist, Entrepreneur, Designer",
    description: "Celebrated entrepreneur, artist, and designer. Founder of MAPS International and Qatar International Art Festival.",
    images: ["/images/rashmi feature photo.jpg"],
    creator: "@rashmi",
  },
  
  // Additional metadata
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  
  // Verification tags (add your actual verification codes when available)
  verification: {
    // google: "your-google-verification-code",
    // yandex: "your-yandex-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${outfit.variable} ${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <PageTransitionProvider>
          {children}
        </PageTransitionProvider>
      </body>
    </html>
  );
}
