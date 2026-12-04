import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import CtaBand from "@/components/CtaBand";
import PageHeader from "@/components/PageHeader";
import Participate from "@/components/Participate";

export const metadata: Metadata = pageMetadata({
  title: "Dog Show Categories, Breeds & Rules | AUC Dog Show 2026",
  description:
    "German Shepherd, Labrador, Rottweiler, Doberman, desi & mixed breeds welcome. Best Puppy, Grooming & Handling contests. Handlers available. Join now!",
  path: "/participate",
  image: "/images/poster-palace-2026.jpg",
  keywords: ["dog show categories","dog show breeds","dog competition categories India","best puppy competition","best grooming competition","dog handler Varanasi","Indian Indie dog show","desi dog competition","mixed breed dog show","German Shepherd dog show","Labrador dog show","Rottweiler dog show","Doberman dog show"],
});

export default function ParticipatePage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("Participate", "/participate")} />
      <PageHeader
        eyebrow="Participate"
        title={<>Bring Your <span className="text-gold-gradient">Best Friend</span></>}
        subtitle="No pedigree or training required — every dog and every owner is welcome on our stage."
        image="/images/poster-palace-2026.jpg"
      />
      <Participate />
      <CtaBand />
    </>
  );
}
