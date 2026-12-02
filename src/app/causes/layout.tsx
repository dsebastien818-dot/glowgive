import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Browse Verified Charitable Causes",
  description: "Explore 120+ verified charitable causes in education, healthcare, clean water, wildlife protection and humanitarian aid. 98% of your donation goes directly to those in need.",
  keywords: ["charitable causes", "donate to education", "healthcare charity", "clean water projects", "wildlife protection", "humanitarian aid", "verified nonprofits"],
  openGraph: {
    title: "Browse Verified Charitable Causes | GlowGive",
    description: "Explore 120+ verified causes. 98% of your donation goes directly to those in need.",
    images: ["/images/causes-hero.jpg"],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
