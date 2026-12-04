import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import About from "@/components/About";
import CtaBand from "@/components/CtaBand";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = pageMetadata({
  title: "About AUC Foundation | Dog Show Organisers, Varanasi",
  description:
    "AUC Foundation organises the AUC Grand Dog Show in Chandauli near Varanasi, promoting canine excellence and animal welfare across Purvanchal, U.P.",
  path: "/about",
  image: "/images/poster-landscape-2026.jpg",
  keywords: ["AUC Foundation","Alliance for Universal Care Foundation","dog show organisers Varanasi","animal welfare NGO Chandauli","animal welfare Varanasi","dog lovers club Varanasi","kennel club Purvanchal","pet NGO Uttar Pradesh"],
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("About Us", "/about")} />
      <PageHeader
        eyebrow="About"
        title={<>About <span className="text-gold-gradient">AUC Foundation</span></>}
        subtitle="Promoting canine excellence and supporting animal welfare — for every dog, and every dog lover."
        image="/images/poster-landscape-2026.jpg"
      />
      <About />
      <CtaBand title="Be part of our story" text="Join hundreds of dog lovers at the AUC Grand Dog Show 2026." />
    </>
  );
}
