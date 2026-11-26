import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Causes",
  description: "Browse causes in education, health, environment, animals and humanitarian aid, and donate in a few clicks.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
