import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";
import { ServiceJsonLd, FAQPageJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";
import services from "@/data/services.json";

// Commercial page (added 2026-12-02 to match the commercial hero slides).
// Image rule: the hero/card image is licensed stock (Pexels) and keeps a
// general alt ("commercial floor coating"); it is never presented as an MGP
// job. The gallery holds only gallery-7.jpg, the verified real MGP commercial
// hallway (see IMAGE_MANIFEST.md).
const service = services.find((s) => s.slug === "commercial-floor-coatings")!;
const PAGE_URL = "https://mgpcoatings.solutions/commercial-floor-coatings/";

export const metadata: Metadata = {
  title: "Commercial Floor Coatings San Luis Obispo | Epoxy & Polyurea",
  description: service.description,
  keywords: [
    "commercial floor coating san luis obispo",
    "commercial floor coatings slo county",
    "commercial epoxy flooring san luis obispo",
    "polyaspartic commercial floor",
    "warehouse floor coating",
    "shop floor coating",
    "paso robles",
    "atascadero",
  ],
  openGraph: {
    type: "website",
    url: PAGE_URL,
    title: "Commercial Floor Coatings, San Luis Obispo County | MGP Coatings",
    description: service.description,
    siteName: "MGP Coatings",
    images: [{ url: service.image, width: 1920, height: 1080, alt: "Commercial floor coating" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Commercial Floor Coatings, San Luis Obispo County | MGP Coatings",
    description: service.description,
    images: [service.image],
  },
  alternates: { canonical: PAGE_URL },
};

export default function CommercialFloorCoatingsPage() {
  return (
    <>
      <ServiceJsonLd name={service.title} description={service.description} url={PAGE_URL} />
      <FAQPageJsonLd faqs={service.faqs} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://mgpcoatings.solutions/" },
          { name: service.title, url: PAGE_URL },
        ]}
      />
      <ServicePageTemplate {...service} />
    </>
  );
}
