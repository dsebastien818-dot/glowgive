import type { Metadata } from "next";
import { causes } from "@/lib/data";

export function generateStaticParams() {
  return causes.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const cause = causes.find((c) => c.slug === params.slug);
  if (!cause) return { title: "Cause not found" };
  return {
    title: cause.title,
    description: cause.description,
    openGraph: { title: cause.title, description: cause.description, images: [cause.image] },
  };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
