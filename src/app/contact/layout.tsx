import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Questions about donations or want to submit a cause? Send us a message and we reply within a day.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
