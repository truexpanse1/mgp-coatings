import Link from "next/link";
import FadeIn from "./FadeIn";
import SectionLabel from "./SectionLabel";
import { FAQPageJsonLd } from "./JsonLd";

// Homepage FAQ (2026-12-02). Short, self-contained answers that AI answers can
// quote. Verified facts only: system per Simiron, cure times per Matt, license
// and insurance per the CSLB record (cslb.ca.gov, #1061424). The same list
// feeds the visible section and the FAQPage schema so they can't drift.
const faqs = [
  {
    q: "What kind of floor coating does MGP Coatings install?",
    a: "A polyurea basecoat, a broadcast of decorative chip, and a UV-stable polyaspartic topcoat: Simiron's SIMFLAKE SB 1-Day Polyurea system, made in the USA. It goes on garage floors, patios, pool decks, driveways and commercial floors across San Luis Obispo County.",
  },
  {
    q: "Is polyaspartic better than epoxy?",
    a: "For floors that see sunlight, usually yes. Polyaspartic is UV stable and cures fast enough for a one-day install, while epoxy tends to yellow under UV. Epoxy is still a good high-build basecoat for indoor floors out of the sun.",
  },
  {
    q: "How long does a garage floor coating take?",
    a: "Most garage floors are installed in one day. You can walk on it the next day and drive on it after 5 days.",
  },
  {
    q: "What areas do you serve?",
    a: "All of San Luis Obispo County, including San Luis Obispo, Paso Robles, Atascadero, Templeton, Morro Bay, Pismo Beach, Los Osos, Cayucos, Cambria, Santa Margarita and Avila Beach. We're based at 8810 El Camino Real in Atascadero.",
  },
  {
    q: "Are you licensed and insured?",
    a: "Yes. California contractor license #1061424, issued in 2019, with liability insurance and workers' compensation on file with the Contractors State License Board. You can check it at cslb.ca.gov.",
  },
  {
    q: "Do you coat commercial floors?",
    a: "Yes. We coat shops, warehouses, showrooms and back-of-house floors, and we can work in sections so a business stays open. Matt scopes every commercial job in person.",
  },
];

export default function HomeFAQ() {
  return (
    <section className="bg-primary py-20">
      <FAQPageJsonLd faqs={faqs} />
      <div className="max-w-3xl mx-auto px-6">
        <FadeIn>
          <div className="text-center mb-10">
            <SectionLabel label="FAQ" />
            <h2 className="font-playfair text-3xl md:text-4xl text-cream mt-3">
              Floor Coating Questions, Answered
            </h2>
          </div>
          <div className="space-y-6">
            {faqs.map((f) => (
              <div key={f.q} className="bg-surface rounded-xl p-6 border border-white/5">
                <h3 className="font-playfair text-xl text-gold mb-2">{f.q}</h3>
                <p className="text-cream/80 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-cream/70 mt-8">
            More detail:{" "}
            <Link href="/blog/polyaspartic-vs-epoxy-floor-coating/" className="text-gold underline underline-offset-4">
              Polyaspartic vs. Epoxy guide
            </Link>{" "}
            ·{" "}
            <Link href="/commercial-floor-coatings/" className="text-gold underline underline-offset-4">
              Commercial floor coatings
            </Link>
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
