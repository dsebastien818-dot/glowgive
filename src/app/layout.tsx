import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CookieBanner from "@/components/CookieBanner";
import MotionProvider from "@/components/MotionProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://glowgivehelp.org"),
  title: {
    default: "GlowGive — Transparent Donation Platform | Support Verified Causes",
    template: "%s | GlowGive",
  },
  description: "GlowGive connects donors with verified charitable causes. 98% of every donation goes directly to those in need. Support education, healthcare, clean water and more.",
  keywords: ["donation platform", "charity", "nonprofit", "donate online", "transparent giving", "verified causes", "help others", "charitable giving", "support education", "healthcare donations"],
  authors: [{ name: "GlowGive" }],
  creator: "GlowGive",
  publisher: "GlowGive",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    siteName: "GlowGive",
    type: "website",
    locale: "en_US",
    title: "GlowGive — Transparent Donation Platform",
    description: "Support verified charitable causes. 98% of your donation goes directly to those in need.",
    images: [
      {
        url: "/images/hero.jpg",
        width: 1200,
        height: 630,
        alt: "GlowGive - Make an Impact",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GlowGive — Transparent Donation Platform",
    description: "Support verified charitable causes. 98% of your donation goes directly to those in need.",
    images: ["/images/hero.jpg"],
  },
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
  verification: {
    google: "GOOGLE_VERIFICATION_CODE",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans antialiased bg-surface-white text-ink-dark min-h-screen">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:bg-white focus:text-ink-dark focus:rounded-lg focus:shadow-lg"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Navbar />
          <main id="main" className="pt-16">{children}</main>
          <Footer />
          <CookieBanner />
        </MotionProvider>
      </body>
    </html>
  );
}
