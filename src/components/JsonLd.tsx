import { reviewsData } from "@/data/reviews-schema";
import offersData from "@/data/offers.json";
import googleData from "@/data/google-reviews.json";

const SITE_URL = "https://mgpcoatings.solutions";

type GoogleReviewsFile = {
  rating?: number | null;
  total?: number;
  reviews?: Array<{ name: string; rating?: number; text: string }>;
};

export function LocalBusinessJsonLd() {
  const google = googleData as GoogleReviewsFile;
  const googleReviews = Array.isArray(google.reviews) ? google.reviews : [];

  // Prefer Google data for AggregateRating; fall back to reviews.json.
  const reviewCount =
    google.total && google.total > 0 ? google.total : reviewsData.length;
  const avgRating =
    typeof google.rating === "number" && google.rating > 0
      ? google.rating
      : reviewsData.reduce((sum, r) => sum + r.rating, 0) /
        Math.max(reviewsData.length, 1);

  const reviewsForSchema =
    googleReviews.length > 0
      ? googleReviews.slice(0, 5).map((r) => ({
          rating: r.rating ?? 5,
          name: r.name,
          text: r.text,
        }))
      : reviewsData.slice(0, 5).map((r) => ({
          rating: r.rating,
          name: r.name,
          text: r.text,
        }));

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "GeneralContractor", "HomeAndConstructionBusiness"],
    "@id": `${SITE_URL}/#business`,
    name: "MGP Coatings",
    alternateName: "MGP Coatings",
    legalName: "Gifford Matt Painting LLC",
    description:
      "Polyaspartic and polyurea concrete coatings for garage floors, pool decks, patios, driveways and commercial floors across San Luis Obispo County. Polyurea base with a polyaspartic topcoat. Most projects completed in 1-2 days. Family owned; CSLB license issued 2019.",
    slogan: "Transforming Surfaces.",
    url: SITE_URL,
    telephone: "+1-805-952-5301",
    email: "matt.gifford@mgpcoatings.com",
    image: `${SITE_URL}/images/og-image.jpg`,
    logo: `${SITE_URL}/images/mgp-logo.png`,
    priceRange: "$$",
    foundingDate: "2019",
    founder: {
      "@type": "Person",
      name: "Matt Gifford",
      jobTitle: "Owner",
      description: "Owner of MGP Coatings; qualifying individual on CA License #1061424.",
    },
    // Matches the Google Business Profile and the CSLB license record (2026-12-02).
    address: {
      "@type": "PostalAddress",
      streetAddress: "8810 El Camino Real",
      addressLocality: "Atascadero",
      addressRegion: "CA",
      postalCode: "93422",
      addressCountry: "US",
    },
    // Decoded from the Google Business Profile plus code F8CW+FH Atascadero.
    geo: {
      "@type": "GeoCoordinates",
      latitude: 35.4712,
      longitude: -120.6533,
    },
    areaServed: [
      { "@type": "City", name: "San Luis Obispo", "@id": "https://www.wikidata.org/wiki/Q486868" },
      { "@type": "City", name: "Paso Robles" },
      { "@type": "City", name: "Atascadero" },
      { "@type": "City", name: "Templeton" },
      { "@type": "City", name: "Pismo Beach" },
      { "@type": "City", name: "Morro Bay" },
      { "@type": "City", name: "Los Osos" },
      { "@type": "City", name: "Cayucos" },
      { "@type": "City", name: "Cambria" },
      { "@type": "City", name: "Santa Margarita" },
      { "@type": "City", name: "Avila Beach" },
    ],
    knowsAbout: [
      "Concrete Coatings",
      "Epoxy Flooring",
      "Polyaspartic Coatings",
      "Garage Floor Coatings",
      "Commercial Floor Coatings",
      "Pool Deck Coatings",
      "Patio Coatings",
      "Driveway Coatings",
      "Epoxy Countertops",
      "Surface Preparation",
      "Diamond Grinding",
    ],
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "license",
      name: "California State Contractor License",
      identifier: "1061424",
      recognizedBy: {
        "@type": "GovernmentOrganization",
        name: "California Contractors State License Board (CSLB)",
      },
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "06:00",
      closes: "18:00",
    },
    sameAs: [
      "https://www.facebook.com/MGPcoatings",
      "https://www.instagram.com/mgpcoatings/",
      "https://www.yelp.com/biz/mgp-coatings",
      "https://search.google.com/local/reviews?placeid=ChIJ5Y3hV6sYQkkRdsjLN37SP6c",
      "https://www.google.com/maps/place/?q=place_id:ChIJ5Y3hV6sYQkkRdsjLN37SP6c",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Coating Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: "Garage Floor Coatings", url: `${SITE_URL}/garage-floor-coatings/` },
        },
        {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: "Commercial Floor Coatings", url: `${SITE_URL}/commercial-floor-coatings/` },
        },
        {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: "Pool Deck Coatings", url: `${SITE_URL}/pool-deck-coatings/` },
        },
        {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: "Patio Coatings", url: `${SITE_URL}/patio-coatings/` },
        },
        {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: "Driveway Coatings", url: `${SITE_URL}/driveway-coatings/` },
        },
        {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: "Epoxy Flooring", url: `${SITE_URL}/epoxy-flooring/` },
        },
        {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: "Epoxy Countertops", url: `${SITE_URL}/epoxy-countertops/` },
        },
      ],
    },
    makesOffer: {
      "@type": "Offer",
      name: offersData.current.headline,
      description: offersData.current.valueProposition,
      priceCurrency: "USD",
      eligibleRegion: { "@type": "AdministrativeArea", name: "San Luis Obispo County, CA" },
      validThrough: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    },
  };

  if (reviewCount > 0) {
    schema.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: avgRating.toFixed(1),
      reviewCount: String(reviewCount),
      bestRating: "5",
      worstRating: "1",
    };
    schema.review = reviewsForSchema.map((r) => ({
      "@type": "Review",
      reviewRating: {
        "@type": "Rating",
        ratingValue: String(r.rating),
        bestRating: "5",
      },
      author: { "@type": "Person", name: r.name },
      reviewBody: r.text,
    }));
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function WebSiteJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: "MGP Coatings",
    description:
      "Premium concrete coatings, epoxy flooring, and epoxy countertops across San Luis Obispo County, CA.",
    publisher: { "@id": `${SITE_URL}/#business` },
    inLanguage: "en-US",
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function OrganizationJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "MGP Coatings",
    legalName: "Gifford Matt Painting LLC",
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/images/mgp-logo.png`,
      width: 512,
      height: 512,
    },
    sameAs: [
      "https://www.facebook.com/MGPcoatings",
      "https://www.instagram.com/mgpcoatings/",
      "https://www.yelp.com/biz/mgp-coatings",
      "https://search.google.com/local/reviews?placeid=ChIJ5Y3hV6sYQkkRdsjLN37SP6c",
      "https://www.google.com/maps/place/?q=place_id:ChIJ5Y3hV6sYQkkRdsjLN37SP6c",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+1-805-952-5301",
      contactType: "customer service",
      areaServed: "US-CA",
      availableLanguage: "en",
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function BreadcrumbJsonLd({
  items,
}: {
  items: { name: string; url: string }[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function ServiceJsonLd({
  name,
  description,
  url,
  areaServedCity,
}: {
  name: string;
  description: string;
  url: string;
  areaServedCity?: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url,
    serviceType: name,
    provider: {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#business`,
      name: "MGP Coatings",
      telephone: "+1-805-952-5301",
      address: {
        "@type": "PostalAddress",
        streetAddress: "8810 El Camino Real",
        addressLocality: "Atascadero",
        addressRegion: "CA",
        postalCode: "93422",
        addressCountry: "US",
      },
    },
    areaServed: areaServedCity
      ? { "@type": "City", name: areaServedCity, containedInPlace: { "@type": "AdministrativeArea", name: "San Luis Obispo County, CA" } }
      : { "@type": "AdministrativeArea", name: "San Luis Obispo County, CA" },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function FAQPageJsonLd({
  faqs,
}: {
  faqs: { q: string; a: string }[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function ArticleJsonLd({
  title,
  description,
  datePublished,
  dateModified,
  author,
  image,
  url,
}: {
  title: string;
  description: string;
  datePublished: string;
  dateModified?: string;
  author: string;
  image?: string;
  url: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    datePublished,
    dateModified: dateModified ?? datePublished,
    author: {
      "@type": "Person",
      name: author,
    },
    publisher: {
      "@type": "Organization",
      name: "MGP Coatings",
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/mgp-logo.png`,
      },
    },
    image: image ? `${SITE_URL}${image}` : `${SITE_URL}/images/og-image.jpg`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function OfferJsonLd() {
  const o = offersData.current;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Offer",
    name: o.headline,
    description: o.valueProposition,
    seller: {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#business`,
      name: "MGP Coatings",
    },
    priceCurrency: "USD",
    eligibleRegion: { "@type": "AdministrativeArea", name: "San Luis Obispo County, CA" },
    validThrough: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
