import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description: "Meet the team behind GlowGive and learn why we make giving simple and transparent.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
