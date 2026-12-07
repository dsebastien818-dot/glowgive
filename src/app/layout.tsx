import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CookieBanner from "@/components/CookieBanner";
import MotionProvider from "@/components/MotionProvider";
import ScrollProgress from "@/components/ScrollProgress";
import BackToTop from "@/components/BackToTop";
import IntroProvider from "@/components/IntroProvider";
import IntroCurtain from "@/components/IntroCurtain";
import Cursor from "@/components/Cursor";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://glowgivehelp.org";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "GlowGive",
      url: siteUrl,
      logo: `${siteUrl}/icon.svg`,
      email: "hello@glowgivehelp.org",
      description:
        "GlowGive connects donors with verified charitable causes in education, healthcare, clean water and humanitarian aid.",
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "GlowGive",
      inLanguage: "en",
      publisher: { "@id": `${siteUrl}/#organization` },
    },
  ],
};

const inter = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Bricolage_Grotesque({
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
  applicationName: "GlowGive",
  alternates: { canonical: "./" },
  formatDetection: { telephone: false },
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
    url: siteUrl,
    title: "GlowGive — Transparent Donation Platform",
    description: "Support verified charitable causes. 98% of your donation goes directly to those in need.",
  },
  twitter: {
    card: "summary_large_image",
    title: "GlowGive — Transparent Donation Platform",
    description: "Support verified charitable causes. 98% of your donation goes directly to those in need.",
  },
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <MotionProvider>
          <IntroProvider>
          <IntroCurtain />
          <Cursor />
          <ScrollProgress />
          <Navbar />
          <main id="main" className="pt-16">{children}</main>
          <Footer />
          <BackToTop />
          <CookieBanner />
          </IntroProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
