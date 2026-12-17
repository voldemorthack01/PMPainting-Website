export interface PricingGuideItem {
  label: string;
  range: string;
  notes: string;
}

export const BUSINESS = {
  name: "PM Painting",
  legalDisplayName: "PM Painting — Painters & Decorators",
  formerName: "Sydney Gold Star Group",
  tagline: "Paint. Maintain.",
  siteUrl: "https://pmpainting.com.au",
  phoneRaw: "0493332288",
  phoneDisplay: "0493 332 288",
  phoneInternational: "+61493332288",
  whatsappUrl:
    "https://wa.me/61493332288?text=Hi%20PM%20Painting%2C%20I%27d%20like%20a%20free%20quote%20for%20my%20property.",
  smsHref:
    "sms:0493332288?body=Hi%20PM%20Painting%2C%20I%27d%20like%20a%20free%20painting%20quote.",
  email: "info@sydneygs.com",
  googleBusinessProfileUrl: "https://share.google/ZW7Sw6fBXLcR2zc4a",

  // Add your NSW Fair Trading Contractor Licence number here (e.g. "123456C").
  // When empty, licence badge stays generic and licence ID is omitted from schema.
  nswLicenceNumber: "",

  // Optional ABN & social links — add real URLs when ready.
  abn: "",
  socialLinks: {
    facebook: "",
    instagram: "",
    linkedin: "",
  },

  // Primary base location (Upper North Shore HQ, servicing Sydney to Central Coast).
  baseSuburb: "Mount Colah",
  baseRegion: "NSW",
  basePostcode: "2079",
  country: "AU",
  geo: {
    latitude: -33.6713,
    longitude: 151.1149,
  },

  openingHoursDisplay: "Mon–Sat: 7:00am – 5:00pm (After-hours commercial available)",
  openingHoursSpec: [
    {
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "07:00",
      closes: "17:00",
    },
  ],

  priceRange: "$$",
  currency: "AUD",
  yearsExperience: "10+",
  publicLiabilityCoverage: "$20M",
  warrantySummary: "5-Year Workmanship Guarantee (up to 10 years on eligible roof membrane systems)",

  // Edit credentials/badges below if any detail changes.
  credentials: {
    nswLicensed: true,
    insuredAmount: "$20M Public Liability Insured",
    duluxAccredited: true,
    taubmansPartner: true,
    masterPaintersStandards: true,
    workmanshipGuarantee: "100% Workmanship Guarantee",
    freeQuotes: "Free On-Site Quotes",
    quoteTurnaround: "Fixed-price written quote within 24 hours",
  },

  // Gold Star 3-Step Process
  processSteps: [
    {
      step: "01",
      title: "Meticulous Prep",
      shortTitle: "Prep & Protect",
      description:
        "We protect floors and furniture, high-pressure wash exteriors, sand every surface, repair cracks and timber rot, gap-fill trim, and apply tailored primers so paint bonds properly for years.",
    },
    {
      step: "02",
      title: "Premium Application",
      shortTitle: "2–3 Premium Coats",
      description:
        "We apply 2–3 full coats of trade-grade Dulux or Taubmans coatings using precision brushing, rolling, and airless spraying—never watering down paint or skipping undercoats.",
    },
    {
      step: "03",
      title: "Spotless Clean",
      shortTitle: "Final Inspection & Clean",
      description:
        "We vacuum, dust, remove all masking and waste, return furniture to place, and complete a daylight walk-through with you to confirm a Gold Star finish.",
    },
  ],

  // Transparent 2026 Sydney market pricing guides (used for GEO citations & FAQ answers)
  pricingGuide2026: [
    {
      label: "1–2 Bedroom Apartment (Interior)",
      range: "$3,000 – $5,500",
      notes: "Walls, ceilings, doors & trims; excludes major plaster reconstruction.",
    },
    {
      label: "3-Bedroom House (Interior)",
      range: "$6,000 – $10,500",
      notes: "Full 2-coat Dulux Wash&Wear system with standard prep & masking.",
    },
    {
      label: "4+ Bedroom House (Interior)",
      range: "$9,000 – $16,000+",
      notes: "Varies with high ceilings, stairwells, ornate Federation trims & feature walls.",
    },
    {
      label: "Single-Storey House (Exterior)",
      range: "$8,000 – $15,000",
      notes: "Pressure wash, prep, prime & Dulux Weathershield UV/coastal system.",
    },
    {
      label: "Double-Storey House (Exterior)",
      range: "$12,500 – $26,000+",
      notes: "Includes access/scaffolding planning, eaves, fascia, render or weatherboards.",
    },
    {
      label: "Roof Restoration & Heat-Reflective Coating",
      range: "$4,500 – $9,500",
      notes: "High-pressure clean, minor ridge pointing/bedding & membrane coating.",
    },
    {
      label: "Timber Deck Cleaning & Oiling",
      range: "$650 – $1,800+",
      notes: "Average 20–50m² Merbau or Hardwood deck; sanding adds extra.",
    },
  ] as PricingGuideItem[],
} as const;

export const TRUST_BADGES = [
  {
    id: "licensed",
    label: BUSINESS.nswLicenceNumber
      ? `NSW Lic. #${BUSINESS.nswLicenceNumber}`
      : "NSW Licensed",
  },
  { id: "insured", label: BUSINESS.credentials.insuredAmount },
  { id: "dulux", label: "Dulux & Taubmans Pro" },
  { id: "guarantee", label: BUSINESS.credentials.workmanshipGuarantee },
] as const;

export function getSameAsUrls(): string[] {
  const urls: string[] = [BUSINESS.googleBusinessProfileUrl];
  if (BUSINESS.socialLinks.facebook) urls.push(BUSINESS.socialLinks.facebook);
  if (BUSINESS.socialLinks.instagram) urls.push(BUSINESS.socialLinks.instagram);
  if (BUSINESS.socialLinks.linkedin) urls.push(BUSINESS.socialLinks.linkedin);
  return urls;
}
