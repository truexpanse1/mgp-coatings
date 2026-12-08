import type { Metadata } from "next";
import HeroSlider from "@/components/HeroSlider";
import StatsBar from "@/components/StatsBar";
import ServicesGrid from "@/components/ServicesGrid";
import WhyMGP from "@/components/WhyMGP";
import ProcessSteps from "@/components/ProcessSteps";
import MeetMatt from "@/components/MeetMatt";
import GalleryPreview from "@/components/GalleryPreview";
import Reviews from "@/components/Reviews";
import Partners from "@/components/Partners";
import CTASection from "@/components/CTASection";
import IrresistibleOffer from "@/components/IrresistibleOffer";
import RelatedLinks from "@/components/RelatedLinks";
import HomeFAQ from "@/components/HomeFAQ";

export const metadata: Metadata = {
  title: "Epoxy & Polyurea Floor Coatings, San Luis Obispo County | MGP Coatings",
  description:
    "Epoxy and polyurea coatings with a polyaspartic topcoat for garage floors, pool decks, patios, driveways and commercial floors in San Luis Obispo County. Most installs take 1-2 days. (805) 952-5301.",
  openGraph: {
    type: "website",
    url: "https://mgpcoatings.solutions/",
    title: "MGP Coatings | Premium Concrete Coatings in SLO County",
    description:
      "Epoxy and polyurea garage floors, pool decks, patios, driveways and commercial floors. CA License #1061424. Free on-site estimate. Call (805) 952-5301.",
    siteName: "MGP Coatings",
    images: [{ url: "/images/og-image.jpg", width: 1200, height: 630, alt: "MGP Coatings — Premium Concrete Coatings in SLO County" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "MGP Coatings | Premium Concrete Coatings in SLO County",
    description: "Epoxy and polyurea garage floors, pool decks, patios, driveways and commercial floors in SLO County.",
    images: ["/images/og-image.jpg"],
  },
  alternates: {
    canonical: "https://mgpcoatings.solutions/",
  },
};

export default function HomePage() {
  return (
    <>
      {/* Visually hidden h1 for SEO — visible headline is in HeroSlider */}
      <h1 className="sr-only">
        Epoxy and Polyurea Garage Floor, Pool Deck, Driveway and Commercial Floor Coatings in San Luis Obispo County, California — MGP Coatings
      </h1>
      <HeroSlider />
      <StatsBar />
      <IrresistibleOffer variant="band" />
      <ServicesGrid />
      <WhyMGP />
      <ProcessSteps />
      <MeetMatt />
      <GalleryPreview />
      <Reviews />
      <Partners />
      <HomeFAQ />
      <CTASection />
      <RelatedLinks />
    </>
  );
}
