import type { Metadata } from "next";
import {  Outfit, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";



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

export const metadata: Metadata = {
  title: "Rashmi Agarwal - Artist, Entrepreneur, Designer",
  description: "Portfolio of Rashmi Agarwal - Celebrated entrepreneur, artist, and designer. Founder of MAPS International and Qatar International Art Festival.",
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
        {children}
      </body>
    </html>
  );
}
