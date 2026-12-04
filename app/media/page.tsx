import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import CtaBand from "@/components/CtaBand";
import MediaKit from "@/components/MediaKit";
import PageHeader from "@/components/PageHeader";
import Videos from "@/components/Videos";

export const metadata: Metadata = pageMetadata({
  title: "Media & Press Kit | AUC Grand Dog Show 2026",
  description:
    "Videos, official logo, posters and press kit of the AUC Grand Dog Show 2026, Chandauli near Varanasi. Media enquiries and event coverage.",
  path: "/media",
  image: "/images/poster-gsd-night-2026.jpg",
  keywords: ["dog show press kit","dog show news Varanasi","dog show news Chandauli","dog show media coverage","dog show poster download","AUC logo"],
});

export default function MediaPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("Media", "/media")} />
      <PageHeader
        eyebrow="Media"
        title={<>Media & <span className="text-gold-gradient">Press</span></>}
        subtitle="Watch our videos, download the press kit and get in touch to cover the show."
        image="/images/poster-gsd-night-2026.jpg"
      />
      <Videos light />
      <MediaKit />
      <CtaBand title="Spread the word" text="Share the official posters with your dog-loving friends and community." href="/register" label="Register Your Dog" />
    </>
  );
}
