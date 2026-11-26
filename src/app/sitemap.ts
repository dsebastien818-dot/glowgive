import type { MetadataRoute } from "next";
import { causes } from "@/lib/data";

const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/causes", "/how-it-works", "/about", "/contact", "/privacy", "/terms", "/cookies"];
  return [
    ...pages.map((p) => ({ url: `${base}${p}` })),
    ...causes.map((c) => ({ url: `${base}/causes/${c.slug}` })),
  ];
}
