import type { Metadata } from "next";
import LandingPage, { LandingPageData } from "@/components/lp/LandingPage";
import landingPages from "@/data/landing-pages.json";

const data = (landingPages as Record<string, LandingPageData>)["driveways"];

export const metadata: Metadata = {
  title: "Driveway Coatings in SLO County | Polyurea, Hot-Tire Resistant",
  description:
    "Hot-tire resistant polyurea driveway coatings with a polyaspartic topcoat, done in 1-2 days. We stand behind our work. Rated 5.0 on Google. Free estimate. (805) 952-5301.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://mgpcoatings.solutions/lp/driveways/" },
};

export default function Page() {
  return <LandingPage data={data} />;
}
