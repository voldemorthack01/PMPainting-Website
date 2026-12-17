import { BUSINESS, getSameAsUrls } from "@/lib/business";
import { SERVICES, type ServiceFaq, type ServiceItem } from "@/lib/services";
import { AREAS, type AreaItem } from "@/lib/areas";
import { REVIEWS_CONFIG } from "@/lib/reviews";

export interface BreadcrumbItem {
  name: string;
  href: string;
}

export function buildLocalBusinessSchema() {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "HousePainter",
    "@id": `${BUSINESS.siteUrl}/#business`,
    name: BUSINESS.name,
    alternateName: [BUSINESS.legalDisplayName, BUSINESS.formerName],
    description:
      "PM Painting (formerly Sydney Gold Star Group) is a family-owned, licensed and $20M insured painting and decorating company based in Mount Colah, servicing Sydney Metro, North Shore, Northern Beaches, Eastern Suburbs, Inner West, Western Sydney, Hills District, and the Central Coast, NSW.",
    url: BUSINESS.siteUrl,
    logo: `${BUSINESS.siteUrl}/images/optimized/logo-v4.webp`,
    image: `${BUSINESS.siteUrl}/images/optimized/exterior-north-shore.webp`,
    telephone: BUSINESS.phoneInternational,
    email: BUSINESS.email,
    priceRange: BUSINESS.priceRange,
    currenciesAccepted: BUSINESS.currency,
    paymentAccepted: "Bank Transfer, Cash, EFTPOS",
    address: {
      "@type": "PostalAddress",
      addressLocality: BUSINESS.baseSuburb,
      addressRegion: BUSINESS.baseRegion,
      postalCode: BUSINESS.basePostcode,
      addressCountry: BUSINESS.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS.geo.latitude,
      longitude: BUSINESS.geo.longitude,
    },
    openingHoursSpecification: BUSINESS.openingHoursSpec.map((spec) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: spec.dayOfWeek,
      opens: spec.opens,
      closes: spec.closes,
    })),
    areaServed: AREAS.map((area) => ({
      "@type": "AdministrativeArea",
      name: `${area.name}, NSW`,
    })),
    sameAs: getSameAsUrls(),
    knowsAbout: [
      "Residential Interior Painting",
      "Residential Exterior Painting",
      "Commercial Painting",
      "Strata Building Painting",
      "Roof Restoration & Heat-Reflective Coatings",
      "Timber Deck Staining & Oiling",
      "Heritage Federation & Victorian Restoration",
      "Colour Consultation",
      "Plaster & Timber Repairs",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Painting & Decorating Services",
      itemListElement: SERVICES.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          url: `${BUSINESS.siteUrl}/services/${service.slug}`,
          description: service.summary,
        },
      })),
    },
  };

  if (BUSINESS.nswLicenceNumber) {
    schema.hasCredential = {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "NSW Fair Trading Contractor Licence",
      identifier: BUSINESS.nswLicenceNumber,
    };
  }

  // Only emit aggregateRating when verified real reviews are configured.
  if (REVIEWS_CONFIG.hasVerifiedReviews) {
    schema.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: REVIEWS_CONFIG.ratingValue,
      reviewCount: REVIEWS_CONFIG.reviewCount,
      bestRating: 5,
      worstRating: 1,
    };
  }

  return schema;
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${BUSINESS.siteUrl}/#website`,
    url: BUSINESS.siteUrl,
    name: BUSINESS.name,
    inLanguage: "en-AU",
    publisher: { "@id": `${BUSINESS.siteUrl}/#business` },
  };
}

export function buildServiceSchema(service: ServiceItem) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.shortTitle,
    description: service.summary,
    url: `${BUSINESS.siteUrl}/services/${service.slug}`,
    image: `${BUSINESS.siteUrl}${service.heroImage}`,
    provider: { "@id": `${BUSINESS.siteUrl}/#business` },
    areaServed: AREAS.map((area) => ({
      "@type": "AdministrativeArea",
      name: `${area.name}, NSW`,
    })),
    offers: service.priceGuide.map((item) => ({
      "@type": "Offer",
      name: item.label,
      description: `${item.range} — ${item.detail}`,
      priceCurrency: "AUD",
      availability: "https://schema.org/InStock",
    })),
  };
}

export function buildAreaServiceSchema(area: AreaItem) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Painters & Decorators ${area.name}`,
    serviceType: "House, Commercial & Strata Painting",
    description: area.metaDescription,
    url: `${BUSINESS.siteUrl}/areas/${area.slug}`,
    provider: { "@id": `${BUSINESS.siteUrl}/#business` },
    areaServed: {
      "@type": "AdministrativeArea",
      name: `${area.name}, NSW`,
      containsPlace: area.suburbs.map((suburb) => ({
        "@type": "Place",
        name: `${suburb}, NSW`,
      })),
    },
  };
}

export function buildFaqSchema(faqs: ServiceFaq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${BUSINESS.siteUrl}${item.href}`,
    })),
  };
}

export function buildArticleSchema(params: {
  title: string;
  description: string;
  slug: string;
  datePublished: string;
  dateModified?: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: params.title,
    description: params.description,
    url: `${BUSINESS.siteUrl}${params.slug}`,
    datePublished: params.datePublished,
    dateModified: params.dateModified ?? params.datePublished,
    inLanguage: "en-AU",
    image: params.image
      ? `${BUSINESS.siteUrl}${params.image}`
      : `${BUSINESS.siteUrl}/images/optimized/exterior-north-shore.webp`,
    author: {
      "@type": "Organization",
      name: BUSINESS.name,
      url: BUSINESS.siteUrl,
    },
    publisher: { "@id": `${BUSINESS.siteUrl}/#business` },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${BUSINESS.siteUrl}${params.slug}`,
    },
  };
}
