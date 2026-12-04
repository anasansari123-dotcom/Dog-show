import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import CtaBand from "@/components/CtaBand";
import Gallery from "@/components/Gallery";
import PageHeader from "@/components/PageHeader";
import Videos from "@/components/Videos";

export const metadata: Metadata = pageMetadata({
  title: "Dog Show Photos & Videos Varanasi | AUC Dog Show",
  description:
    "Photos & videos from the AUC Championship Dog Show Varanasi: German Shepherd, Labrador, Great Dane, Rottweiler & Husky winners, plus 2026 posters.",
  path: "/gallery",
  image: "/images/poster-judges-2026.jpg",
  keywords: ["dog show photos","dog show Varanasi photos","dog show video","dog show gallery India","German Shepherd dog show photo","Great Dane dog show","Labrador dog show","dog show trophies","dog show poster 2026"],
});

export default function GalleryPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("Gallery & Videos", "/gallery")} />
      <PageHeader
        eyebrow="Gallery"
        title={<>Gallery & <span className="text-gold-gradient">Videos</span></>}
        subtitle="Ring action, winners, ceremonies and trophies from our last show — plus every official poster to view, download and share."
        image="/images/poster-judges-2026.jpg"
      />
      <Gallery />
      <Videos />
      <CtaBand />
    </>
  );
}
