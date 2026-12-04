import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import CtaBand from "@/components/CtaBand";
import FaqSection from "@/components/FaqSection";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = pageMetadata({
  title: "Dog Show FAQ: Registration, Fees, Vaccination | AUC",
  description:
    "How to register your dog, ₹1,500 entry fee, UPI payment, anti-rabies vaccination, desi dog entry and show-day timings: all dog show answers here.",
  path: "/faq",
  image: "/images/past-show/lab-gaiting.jpg",
  keywords: ["dog show FAQ","how to register dog for dog show","dog show rules India","dog show vaccination requirement","can desi dog participate in dog show","dog show entry fee India","UKC registration dog show","dog show kaise participate kare"],
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("FAQ", "/faq")} />
      <JsonLd data={faqJsonLd()} />
      <PageHeader
        eyebrow="FAQ"
        title={<>Got <span className="text-gold-gradient">Questions?</span></>}
        subtitle="Everything about registration, payment, vaccination and show day — in one place."
        image="/images/past-show/lab-gaiting.jpg"
      />
      <FaqSection />
      <CtaBand />
    </>
  );
}
