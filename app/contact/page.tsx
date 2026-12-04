import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import Contact, { Invitation } from "@/components/Contact";
import PageHeader from "@/components/PageHeader";
import Register from "@/components/Register";

export const metadata: Metadata = pageMetadata({
  title: "Contact AUC Dog Show | Registration Helpline Chandauli",
  description:
    "Call or WhatsApp the AUC Dog Show team: Rahul Singh 7007050774, Rahul Ratan Maurya 9335552233. Send your dog or cat entry on WhatsApp today.",
  path: "/contact",
  image: "/images/invitation.jpeg",
  keywords: ["dog show contact number","dog show WhatsApp registration","AUC dog show helpline","dog show Chandauli contact","dog show Varanasi contact","Rahul Ratan Maurya","Rahul Pets Chandauli"],
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("Contact", "/contact")} />
      <PageHeader
        eyebrow="Contact"
        title={<>Get In <span className="text-gold-gradient">Touch</span></>}
        subtitle="Questions about entries, sponsorship or the event? We're a call or WhatsApp away."
        image="/images/invitation.jpeg"
        dark
      />
      <Contact />
      <Register />
      <Invitation />
    </>
  );
}
