"use client";

import Image from "next/image";
import { Gavel, Users } from "lucide-react";
import { JUDGES, TEAM } from "@/lib/data";
import { Reveal, SectionHeading } from "./ui";

export default function Judges() {
  return (
    <section className="relative overflow-hidden bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Show Officials"
          title={<>Our <span className="text-brand-gradient">Judges & Team</span></>}
          subtitle="All-breed championship judging, with the organising committee on the ground."
        />

        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-gold/40 shadow-xl">
              <Image
                src="/images/poster-judges-2026.jpg"
                alt="AUC Grand Dog Show 2026 official judges poster"
                width={1024}
                height={1536}
                className="h-auto w-full"
              />
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-auc-blue">
                <Gavel className="h-4 w-4" /> Our Judges
              </p>
            </Reveal>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {JUDGES.map((j, i) => (
                <Reveal key={j.name} delay={i * 0.08}>
                  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="btn-gold flex h-14 w-14 items-center justify-center rounded-full font-display text-lg font-black">
                      {j.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-bold text-navy">{j.name}</h3>
                    <p className="text-sm font-semibold uppercase tracking-widest text-auc-blue">{j.role}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.15}>
              <p className="mt-10 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-auc-blue">
                <Users className="h-4 w-4" /> Organising Committee
              </p>
            </Reveal>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {TEAM.map((m, i) => (
                <Reveal key={m.name} delay={0.08 + i * 0.05}>
                  <div className="rounded-2xl border border-slate-200 bg-white px-4 py-4">
                    <p className="font-display text-lg font-bold text-navy">{m.name}</p>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{m.role}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
