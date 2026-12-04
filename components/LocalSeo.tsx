import Link from "next/link";
import { MapPin } from "lucide-react";
import { EVENT } from "@/lib/data";
import { SectionHeading } from "./ui";

const NEARBY = [
  "Chandauli", "Varanasi (Banaras)", "Mughalsarai (Pt. DDU Nagar)", "Sakaldiha", "Saiyadraja", "Ghazipur",
  "Mirzapur", "Jaunpur", "Bhadohi", "Sonbhadra", "Azamgarh", "Ballia", "Prayagraj", "Buxar (Bihar)", "Kaimur (Bihar)",
];

/** Visible, keyword-rich copy about the show's location: helps local search ("dog show near me"). */
export default function LocalSeo() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 md:px-8" aria-labelledby="local-seo-title">
      <SectionHeading
        eyebrow="Dog Show near Varanasi"
        title={<span id="local-seo-title">The Biggest Dog Show in Chandauli & Varanasi — 2026</span>}
        subtitle="Purvanchal's all breed championship dog show, affiliated to the United Kennel Club of India."
      />

      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-4 text-base leading-relaxed text-slate-700">
          <p>
            The <strong>AUC Grand Dog Show 2026</strong> is the <strong>3rd &amp; 4th All Breed Championship Dog Show</strong>{" "}
            organised by the Alliance for Universal Care Foundation. It takes place on <strong>{EVENT.dateLabel}</strong> from{" "}
            {EVENT.time.toLowerCase()} at {EVENT.venue}, <strong>{EVENT.venueCity}</strong>, near Varanasi.
          </p>
          <p>
            Expert all breed judges assess German Shepherds, Labradors, Golden Retrievers, Rottweilers, Dobermans, English
            Mastiffs, Siberian Huskies, Great Danes, Beagles, Indian Indie (desi) and mixed-breed dogs. Competitions include
            breed judging, Best Male &amp; Best Female, Best Puppy, Best Grooming and Best Handling, with trophies, medals and
            certificates for the winners. The <strong>AUC Cat Fashion Show</strong> runs on the same day.
          </p>
          <p>
            Entry is {EVENT.fee} per dog or cat, and the last date is {EVENT.lastEntry}.{" "}
            <Link href="/register" className="font-semibold text-auc-blue underline underline-offset-2">Register your dog for the show</Link>{" "}
            or read the <Link href="/faq" className="font-semibold text-auc-blue underline underline-offset-2">dog show FAQ</Link>.
          </p>
        </div>

        <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <p lang="hi" className="font-hindi text-base leading-relaxed text-slate-700">
            <strong>चंदौली और वाराणसी का सबसे बड़ा डॉग शो!</strong> AUC ग्रैंड डॉग शो 2026 — 20 दिसंबर 2026 (रविवार), सुबह 9 बजे से,
            माँ खंडवारी देवी पी.जी. कॉलेज, चहनिया, चंदौली (उ.प्र.) में। हर नस्ल के कुत्ते — देसी, लैब्राडोर, जर्मन शेफर्ड, रॉटवीलर —
            सभी भाग ले सकते हैं। साथ में कैट फैशन शो भी। एंट्री फीस ₹1,500, अंतिम तिथि 10 दिसंबर 2026।
          </p>
          <div>
            <h3 className="font-display text-lg font-bold text-navy">Dog lovers welcome from</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {NEARBY.map((c) => (
                <li key={c} className="inline-flex items-center gap-1 rounded-full bg-auc-amber/15 px-3 py-1 text-sm text-navy">
                  <MapPin className="h-3.5 w-3.5 text-auc-blue" /> {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
