import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import CatShow from "@/components/CatShow";
import CtaBand from "@/components/CtaBand";
import EventDetails from "@/components/EventDetails";
import Judges from "@/components/Judges";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = pageMetadata({
  title: "Dog Show 20 Dec 2026 Venue, Chahaniya Chandauli | AUC",
  description:
    "Sunday 20 Dec 2026, 9 AM onwards at Maa Khandwari Devi P.G. College, Chahaniya, Chandauli near Varanasi. Judges, vet desk, food, parking & Cat Show.",
  path: "/event",
  image: "/images/poster-india-gate-2026.jpg",
  keywords: ["dog show venue Chandauli","Maa Khandwari Devi PG College Chahaniya","dog show date 2026","dog show schedule","dog show judges India","V. P. Yadav judge","Amar Singh Rajpoot judge","cat fashion show Varanasi","dog show near Mughalsarai","dog show near Varanasi December 2026"],
});

export default function EventPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("Event & Venue", "/event")} />
      <PageHeader
        eyebrow="Event"
        title={<>Show Day <span className="text-gold-gradient">Details</span></>}
        subtitle="Sunday, 20 December 2026 · 9:00 AM onwards · Chahaniya, Chandauli (U.P.)"
        image="/images/poster-india-gate-2026.jpg"
      />
      <EventDetails />
      <Judges />
      <CatShow />
      <CtaBand />
    </>
  );
}
