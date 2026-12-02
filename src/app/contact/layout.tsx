import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us — Get in Touch",
  description: "Have questions about donations or want to submit a cause? Contact the GlowGive team. We respond within 24 hours.",
  keywords: ["contact GlowGive", "donation questions", "submit cause", "charity support", "nonprofit contact"],
  openGraph: {
    title: "Contact GlowGive — Get in Touch",
    description: "Have questions? Contact our team. We respond within 24 hours.",
    images: ["/images/contact-bg.jpg"],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
