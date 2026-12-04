import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "AUC Grand Dog Show 2026 — Chandauli, Varanasi",
    short_name: "AUC Dog Show",
    description: "All Breed Championship Dog Show · 20 December 2026 · Chahaniya, Chandauli (U.P.)",
    start_url: "/",
    display: "standalone",
    background_color: "#0a1633",
    theme_color: "#0a1633",
    lang: "en-IN",
    categories: ["entertainment", "lifestyle", "events"],
    icons: [{ src: "/images/logo-transparent.png", sizes: "any", type: "image/png" }],
  };
}
