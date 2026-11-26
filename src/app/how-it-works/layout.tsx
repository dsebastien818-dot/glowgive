import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How It Works",
  description: "See how a GlowGive donation goes from your screen to the cause in three simple steps.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
