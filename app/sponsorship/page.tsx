import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import CtaBand from "@/components/CtaBand";
import PageHeader from "@/components/PageHeader";
import Sponsorship from "@/components/Sponsorship";
import StallBooking from "@/components/StallBooking";

export const metadata: Metadata = pageMetadata({
  title: "Dog Show Sponsorship & Stall Booking Varanasi | AUC",
  description:
    "Sponsor the AUC Grand Dog Show 2026: packages ₹11,000 to ₹2,50,000, trophy & ring branding, catalogue ads and pet stall booking at ₹10,000.",
  path: "/sponsorship",
  image: "/images/sponsorship.jpeg",
  keywords: ["dog show sponsorship","event sponsorship Varanasi","pet brand sponsorship India","pet stall booking","pet expo stall Varanasi","kennel stall booking","pet shop stall","dog show advertisement","trophy sponsorship"],
});

export default function SponsorshipPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("Sponsorship", "/sponsorship")} />
      <PageHeader
        eyebrow="Sponsorship"
        title={<>Partner <span className="text-gold-gradient">With Us</span></>}
        subtitle="Partner · Promote · Support the canine community"
        image="/images/sponsorship.jpeg"
      />
      <Sponsorship />
      <StallBooking />
      <CtaBand
        title="Let's build something great"
        text="Talk to the AUC team about the right package for your brand."
        href="/contact"
        label="Contact the Team"
      />
    </>
  );
}
