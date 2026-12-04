import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import PageHeader from "@/components/PageHeader";
import Payment from "@/components/Payment";
import RegisterInfo, { RegisterSteps } from "@/components/RegisterInfo";
import Vaccination from "@/components/Vaccination";

export const metadata: Metadata = pageMetadata({
  title: "Dog Show Registration 2026, Entry ₹1,500 | AUC Chandauli",
  description:
    "Register your dog or cat for AUC Grand Dog Show 2026, Chandauli. Entry ₹1,500, last date 10 Dec 2026. Pay by UPI & WhatsApp +91 93355 52233.",
  path: "/register",
  image: "/images/entry-form.jpeg",
  keywords: ["dog show registration","dog show registration 2026","dog show entry form","dog show online registration","register dog for dog show","dog show entry fee","cat show registration","dog show registration Varanasi","dog show registration Chandauli","डॉग शो रजिस्ट्रेशन"],
});

export default function RegisterPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("Register", "/register")} />
      <PageHeader
        eyebrow="Register"
        title={<>Entry <span className="text-gold-gradient">Registration</span></>}
        subtitle="Entry fee ₹1,500 per dog or cat · Last date for entry: 10 December 2026"
        image="/images/entry-form.jpeg"
      />
      <RegisterInfo />
      <Payment />
      <RegisterSteps />
      <Vaccination />
    </>
  );
}
