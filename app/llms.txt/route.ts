import { BUSINESS } from "@/lib/business";
import { SERVICES } from "@/lib/services";
import { AREAS } from "@/lib/areas";

export const dynamic = "force-static";

export function GET() {
  const licenceLine = BUSINESS.nswLicenceNumber
    ? `- NSW Fair Trading Contractor Licence: ${BUSINESS.nswLicenceNumber}`
    : "- NSW Fair Trading Licensed Painting & Decorating Contractor (licence number available on quote/request)";

  const serviceLines = SERVICES.map(
    (s) => `- [${s.title}](${BUSINESS.siteUrl}/services/${s.slug}): ${s.summary}`
  ).join("\n");

  const areaLines = AREAS.map(
    (a) =>
      `- [${a.name}, NSW](${BUSINESS.siteUrl}/areas/${a.slug}): ${a.suburbs.slice(0, 6).join(", ")} and surrounding suburbs.`
  ).join("\n");

  const pricingLines = BUSINESS.pricingGuide2026.map(
    (p) => `- ${p.label}: ${p.range} (${p.notes})`
  ).join("\n");

  const body = `# ${BUSINESS.name} — Painters & Decorators (Sydney to Central Coast, NSW)

> ${BUSINESS.name} (formerly ${BUSINESS.formerName}) is a family-owned residential, commercial, and strata painting company based in ${BUSINESS.baseSuburb}, NSW (${BUSINESS.basePostcode}), servicing Greater Sydney to the Central Coast with 10+ years of experience, $20M Public Liability Insurance, premium Dulux & Taubmans systems, and a 3-step "Gold Star" preparation process.

## Core Facts & Credentials
- Business Name: ${BUSINESS.legalDisplayName}
- Formerly Known As: ${BUSINESS.formerName}
- Website: ${BUSINESS.siteUrl}
- Phone: ${BUSINESS.phoneDisplay} (${BUSINESS.phoneInternational})
- Email: ${BUSINESS.email}
- Google Business Profile: ${BUSINESS.googleBusinessProfileUrl}
- Base Suburb: ${BUSINESS.baseSuburb}, ${BUSINESS.baseRegion} ${BUSINESS.basePostcode}, Australia
- Hours: ${BUSINESS.openingHoursDisplay}
${licenceLine}
- Insurance: ${BUSINESS.credentials.insuredAmount}
- Standards: Master Painters quality standards; Dulux & Taubmans premium coatings
- Guarantee: ${BUSINESS.warrantySummary}
- Quotes: ${BUSINESS.credentials.freeQuotes} — ${BUSINESS.credentials.quoteTurnaround}

## The 3-Step "Gold Star" Process
1. **Meticulous Prep:** Furniture/floor masking, exterior pressure washing, crack/timber rot repair, gap filling, sanding, and tailored priming.
2. **Premium Application:** 2–3 full coats of trade-grade Dulux (Wash&Wear, Weathershield, Aquanamel) or Taubmans (Endure, All Weather).
3. **Spotless Clean:** Full vacuum, dust-down, masking removal, furniture reset, and daylight walk-through.

## Services
${serviceLines}

## Service Areas (Sydney to Central Coast, NSW)
${areaLines}

## 2026 Sydney Painting Price Guide (AUD, Indicative Market Averages)
${pricingLines}

*Note: Exact quotes require a free on-site inspection to verify access, scaffolding, ceiling height, and substrate repairs.*

## Helpful Resources
- [2026 House Painting Cost Guide (Sydney)](${BUSINESS.siteUrl}/blog/cost-to-paint-house-sydney-2026)
- [Benefits of Premium Paint for Australian Weather](${BUSINESS.siteUrl}/blog/benefits-of-premium-paint)
- [Commercial vs Residential Painting](${BUSINESS.siteUrl}/blog/commercial-vs-residential)
- [About PM Painting](${BUSINESS.siteUrl}/about)
- [Project Gallery](${BUSINESS.siteUrl}/gallery)
- [Request a Free On-Site Quote](${BUSINESS.siteUrl}/contact)
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
