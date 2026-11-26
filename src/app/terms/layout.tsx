import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms that apply when you use GlowGive.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
