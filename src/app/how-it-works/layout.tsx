import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How It Works — Simple & Transparent Giving",
  description: "Donate in 3 simple steps: browse verified causes, make a secure donation, and track your impact. 98% goes directly to those in need.",
  keywords: ["how to donate", "donation process", "transparent charity", "track donations", "secure giving"],
  openGraph: {
    title: "How GlowGive Works — Simple & Transparent Giving",
    description: "Donate in 3 simple steps. 98% goes directly to those in need.",
    images: ["/images/how-it-works-bg.jpg"],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
