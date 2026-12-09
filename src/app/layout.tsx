import type { Metadata } from "next";
import { Playfair_Display, Montserrat, Inter } from "next/font/google";
import "./globals.css";
import SiteChrome from "@/components/SiteChrome";
import { LocalBusinessJsonLd, WebSiteJsonLd, OrganizationJsonLd } from "@/components/JsonLd";
import { AnalyticsHead, AnalyticsNoScript } from "@/components/Analytics";
import AutoTracking from "@/components/AutoTracking";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = "https://mgpcoatings.solutions";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "MGP Coatings | Premium Concrete Coatings in San Luis Obispo County",
    template: "%s | MGP Coatings",
  },
  description:
    "Epoxy and polyurea concrete coatings across San Luis Obispo County: garage floors, pool decks, patios, driveways and commercial floors. Most installs take 1-2 days. Call (805) 952-5301.",
  keywords: [
    "concrete coatings san luis obispo",
    "epoxy flooring slo county",
    "garage floor coatings",
    "pool deck coatings",
    "patio coatings",
    "driveway coatings",
    "epoxy countertops",
    "polyaspartic flooring",
    "metallic epoxy",
    "concrete resurfacing",
    "concrete sealing",
    "central coast contractor",
    "san luis obispo",
    "slo county",
    "paso robles",
    "atascadero",
    "templeton",
    "morro bay",
    "pismo beach",
    "cambria",
    "los osos",
    "cayucos",
    "nipomo",
    "central coast california",
    "MGP Coatings",
    "Matt Gifford",
    "licensed contractor 1061424",
    "free estimate",
    "fast installation",
  ],
  authors: [{ name: "MGP Coatings" }],
  creator: "TrueXpanse",
  openGraph: {
    title: "MGP Coatings | Premium Concrete Coatings in SLO County",
    description:
      "Epoxy and polyurea floor coatings for garages, pool decks, patios, driveways and commercial floors across SLO County. CA License #1061424. Call (805) 952-5301.",
    url: siteUrl,
    siteName: "MGP Coatings",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "MGP Coatings - Premium Concrete Coatings in San Luis Obispo County",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MGP Coatings | Premium Concrete Coatings in SLO County",
    description:
      "Epoxy and polyurea floor coatings across SLO County. CA License #1061424. Call (805) 952-5301.",
    images: ["/images/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${montserrat.variable} ${inter.variable}`}>
      <head>
        <LocalBusinessJsonLd />
        <WebSiteJsonLd />
        <OrganizationJsonLd />
        <AnalyticsHead />
        {/* RSS autodiscovery (2026-12-09) so feed readers and directory tools find /rss.xml */}
        <link
          rel="alternate"
          type="application/rss+xml"
          title="MGP Coatings Blog"
          href="https://mgpcoatings.solutions/rss.xml"
        />
      </head>
      <body className="font-inter antialiased bg-primary text-cream">
        <AnalyticsNoScript />
        {/* MAT first-party traffic beacon — counts EVERY visit (direct, Maps,
            social, referral), which Google-organic SEO estimates cannot see.
            No cookies, nothing personal collected. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{navigator.sendBeacon('https://truexpansemat.com/api/site-visit',JSON.stringify({t:'a3f19c58d02b7e64',p:location.pathname,s:location.search,r:document.referrer}))}catch(e){}",
          }}
        />
        <AutoTracking />
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
