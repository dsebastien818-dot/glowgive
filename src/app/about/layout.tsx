import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us — Our Mission & Team",
  description: "GlowGive was founded to make charitable giving transparent and impactful. Meet our team and learn how 98% of every donation reaches those in need.",
  keywords: ["about GlowGive", "charity mission", "transparent donations", "nonprofit team", "charitable giving"],
  openGraph: {
    title: "About GlowGive — Our Mission & Team",
    description: "Learn how we make charitable giving transparent and impactful.",
    images: ["/images/stats-bg.jpg"],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
