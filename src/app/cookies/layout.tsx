import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "How GlowGive uses cookies and how you can control them.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
