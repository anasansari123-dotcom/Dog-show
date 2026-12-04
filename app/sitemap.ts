import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

const PAGES: { path: string; priority: number; freq: "daily" | "weekly" | "monthly" }[] = [
  { path: "", priority: 1, freq: "daily" },
  { path: "/register", priority: 0.95, freq: "daily" },
  { path: "/event", priority: 0.9, freq: "weekly" },
  { path: "/participate", priority: 0.85, freq: "weekly" },
  { path: "/faq", priority: 0.8, freq: "weekly" },
  { path: "/sponsorship", priority: 0.75, freq: "weekly" },
  { path: "/gallery", priority: 0.7, freq: "weekly" },
  { path: "/about", priority: 0.7, freq: "monthly" },
  { path: "/media", priority: 0.6, freq: "weekly" },
  { path: "/contact", priority: 0.7, freq: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return PAGES.map((p) => ({
    url: `${SITE_URL}${p.path}`,
    lastModified,
    changeFrequency: p.freq,
    priority: p.priority,
  }));
}
