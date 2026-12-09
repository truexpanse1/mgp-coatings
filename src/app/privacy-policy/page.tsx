import type { Metadata } from "next";
import Link from "next/link";

// Privacy policy (2026-12-09, Don's pro-proof sweep). Written from what this
// site actually does, checked in the code: Netlify Forms (estimate, contact,
// lead-magnet), Google Analytics / Google Tag Manager when an ID is set, the
// cookie-free MAT visit beacon (path, query string, referrer), and the
// CompanyCam / Trusty gallery embeds on /results/. Update this page whenever
// a form, tracker or embed is added or removed. Matt should review it.

const PAGE_URL = "https://mgpcoatings.solutions/privacy-policy/";
const EFFECTIVE = "December 9, 2026";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How MGP Coatings collects, uses and protects the information you share through mgpcoatings.solutions, and how to reach us about it.",
  alternates: { canonical: PAGE_URL },
};

const h2 = "font-playfair text-2xl md:text-3xl text-cream mt-10 mb-3";
const p = "text-cream/80 leading-relaxed mb-4";
const ul = "list-disc pl-6 space-y-2 text-cream/80 leading-relaxed mb-4";

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-primary pt-32 pb-20">
      <div className="max-w-3xl mx-auto px-6">
        <h1 className="font-playfair text-4xl md:text-5xl text-cream">Privacy Policy</h1>
        <p className="text-cream/60 text-sm mt-3">Effective {EFFECTIVE}</p>

        <p className={`${p} mt-8`}>
          This policy explains what information MGP Coatings (Gifford Matt Painting LLC, doing
          business as MGP Coatings) collects through mgpcoatings.solutions, how we use it, and the
          choices you have.
        </p>

        <h2 className={h2}>Information you give us</h2>
        <p className={p}>
          When you request an estimate, send a message, or download one of our guides, the form
          asks for details such as your name, phone number, email address, project address, the
          service you&apos;re interested in, and any notes you add. We use this only to respond to
          you, prepare and schedule your estimate, and do the work you hire us for.
        </p>
        <p className={p}>
          Forms on this site are processed by our website host, Netlify, which stores the
          submission and emails it to us.
        </p>

        <h2 className={h2}>Information collected automatically</h2>
        <ul className={ul}>
          <li>
            <strong>Google Analytics.</strong> We use Google Analytics (through the Google tag) to
            understand which pages people visit and how they found us. Google may use cookies and
            collects information such as pages viewed, device and browser type, and approximate
            location. See{" "}
            <a
              href="https://policies.google.com/technologies/partner-sites"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold underline"
            >
              how Google uses information from sites that use its services
            </a>
            . You can opt out with the{" "}
            <a
              href="https://tools.google.com/dlpage/gaoptout"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold underline"
            >
              Google Analytics opt-out browser add-on
            </a>
            .
          </li>
          <li>
            <strong>Visit counter.</strong> A simple counter run by our web and marketing provider,
            TrueXpanse, records the page visited, the page&apos;s web address parameters and the
            referring page. It sets no cookies and does not collect your name or contact details.
          </li>
          <li>
            <strong>Project galleries.</strong> Our results page shows project photo galleries from
            CompanyCam and Trusty. Those services may collect information under their own privacy policies
            when their content loads.
          </li>
        </ul>

        <h2 className={h2}>How we share information</h2>
        <p className={p}>
          MGP Coatings does not sell your personal information. We share it only with the service
          providers that help us run this website and our business (such as our website host and
          analytics provider), or when the law requires it.
        </p>

        <h2 className={h2}>Your choices and rights</h2>
        <p className={p}>
          You can ask us what personal information we have about you, ask us to correct it, or ask
          us to delete it. California residents have these rights under California law. To make a
          request, email or call us using the details below. We won&apos;t treat you differently
          for asking.
        </p>

        <h2 className={h2}>Children</h2>
        <p className={p}>
          This site is meant for adults arranging work on their property. We don&apos;t knowingly
          collect information from children under 13.
        </p>

        <h2 className={h2}>Changes</h2>
        <p className={p}>
          If we change how we handle information, we&apos;ll update this page and its effective
          date.
        </p>

        <h2 className={h2}>Contact us</h2>
        <p className={p}>
          MGP Coatings, 8810 El Camino Real, Atascadero, CA 93422
          <br />
          Email:{" "}
          <a href="mailto:matt.gifford@mgpcoatings.com" className="text-gold underline">
            matt.gifford@mgpcoatings.com
          </a>
          <br />
          Phone:{" "}
          <a href="tel:8059525301" className="text-gold underline">
            (805) 952-5301
          </a>
        </p>

        <p className="text-cream/60 text-sm mt-10">
          <Link href="/" className="underline hover:text-gold">
            Back to home
          </Link>
        </p>
      </div>
    </section>
  );
}
