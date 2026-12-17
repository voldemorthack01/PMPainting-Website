export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  metaTitle: string;
  metaDescription: string;
  heroImage: string;
  heroAlt: string;
  secondaryImage: string;
  secondaryAlt: string;
  summary: string;
  overviewParagraphs: string[];
  idealFor: string[];
  inclusions: string[];
  coatingsUsed: string[];
  priceGuide: {
    label: string;
    range: string;
    detail: string;
  }[];
  timeline: string;
  warranty: string;
  faqs: ServiceFaq[];
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "residential-painting",
    title: "Residential Interior & Exterior Painting",
    shortTitle: "Residential Painting",
    eyebrow: "Home Transformations",
    metaTitle: "Residential House Painters Sydney & Central Coast",
    metaDescription:
      "Licensed interior and exterior house painters servicing Sydney to the Central Coast. Dulux & Taubmans 3-step Gold Star prep, fixed quotes & workmanship guarantee.",
    heroImage: "/images/optimized/exterior-north-shore.webp",
    heroAlt:
      "Freshly painted two-storey rendered family home exterior in Sydney North Shore by PM Painting",
    secondaryImage: "/images/optimized/interior-kitchen.webp",
    secondaryAlt:
      "Freshly painted open-plan modern kitchen and dining room interior in Sydney",
    summary:
      "Complete interior and exterior house painting tailored for Sydney homes, from single-room refreshes and heritage Federation restorations to full coastal exterior repaints.",
    overviewParagraphs: [
      "Your home is typically your biggest asset, and quality house painting protects it against Australia's intense UV radiation, humidity, and seasonal storms while lifting street appeal and resale value.",
      "Based in Mount Colah and servicing Sydney Metro to the Central Coast, PM Painting follows the 3-step Gold Star process: thorough surface prep and masking, 2–3 full coats of premium Dulux or Taubmans paint, and a spotless handover clean.",
      "Whether you are preparing a home for sale, refreshing a tired family living space, or protecting timber weatherboards and cement render on the coast, every quote is fixed-price and itemized in writing within 24 hours.",
    ],
    idealFor: [
      "Owner-occupiers refreshing living spaces, bedrooms, kitchens & stairwells",
      "Pre-sale & auction presentation repaints with fast turnaround",
      "Heritage Federation, Californian Bungalow & Victorian terrace restorations",
      "Rendered, brick, weatherboard & fibro exterior repaints",
      "End-of-lease, investment & landlord maintenance repaints",
    ],
    inclusions: [
      "Full floor, cabinetry & furniture masking with drop sheets",
      "Crack patching, nail-hole filling, sanding & stain-blocking priming",
      "Razor-sharp cutting-in around cornices, architraves & skirting boards",
      "2–3 full coats of Dulux Wash&Wear, Taubmans Endure or Dulux Weathershield",
      "Doors, window frames, eaves, fascia, gutters & feature walls",
      "Daily tidy-up and full vacuum/clean on completion",
    ],
    coatingsUsed: [
      "Dulux Wash&Wear (Low-VOC Interior)",
      "Dulux Weathershield (UV & Coastal Exterior)",
      "Taubmans Endure & All Weather",
      "Dulux Aquanamel (Hard-wearing Trims & Doors)",
    ],
    priceGuide: [
      {
        label: "1–2 Bed Apartment Interior",
        range: "$3,000 – $5,500",
        detail: "Walls, ceilings, doors & trims with standard prep.",
      },
      {
        label: "3-Bedroom House Interior",
        range: "$6,000 – $10,500",
        detail: "Full interior repaint including cornices & skirting.",
      },
      {
        label: "Single-Storey Exterior",
        range: "$8,000 – $15,000",
        detail: "Pressure wash, sanding, priming & 2 coats Weathershield.",
      },
      {
        label: "Double-Storey Exterior",
        range: "$12,500 – $26,000+",
        detail: "Includes access/scaffold planning & timber/render prep.",
      },
    ],
    timeline: "3–5 days (interior average) • 5–10 days (full exterior, weather permitting)",
    warranty: "5-Year Workmanship Guarantee + manufacturer coating warranty",
    faqs: [
      {
        question: "How much does it cost to paint a 3-bedroom house in Sydney in 2026?",
        answer:
          "In 2026, a full interior repaint for a standard 3-bedroom Sydney house typically ranges from $6,000 to $10,500 including walls, ceilings, doors, and trims. Exterior repaints generally start around $8,000–$15,000 for single-storey homes and $12,500–$26,000+ for double-storey properties depending on access, scaffolding, and substrate repairs.",
      },
      {
        question: "Do I need to move all my furniture before painters arrive?",
        answer:
          "No. We carefully move lighter furniture to the centre of each room, cover large pieces and floors with heavy drop sheets and plastic film, and put everything back cleanly before final inspection. We only ask that fragile ornaments and wall art be tucked away.",
      },
      {
        question: "How long does exterior house paint last in Sydney's coastal climate?",
        answer:
          "With meticulous preparation and two full coats of UV-resistant acrylic such as Dulux Weathershield, exterior paint typically lasts 8–12 years inland (Hills District, Western Sydney) and 6–9 years on salt-exposed facades along the Northern Beaches, Eastern Suburbs, and Central Coast.",
      },
      {
        question: "Are your interior paints safe for children, pets, and allergy sufferers?",
        answer:
          "Yes. We use low-VOC, water-based interior systems like Dulux Wash&Wear and Taubmans Endure that emit minimal odour, dry fast, and resist mould and scuffs—ideal for occupied family homes.",
      },
    ],
  },
  {
    slug: "commercial-strata-painting",
    title: "Commercial & Strata Painting",
    shortTitle: "Commercial & Strata",
    eyebrow: "Business & Body Corporate",
    metaTitle: "Commercial & Strata Painters Sydney | SWMS & Insured",
    metaDescription:
      "Licensed commercial and strata painters across Sydney & Central Coast. $20M insured, full SWMS compliance, after-hours scheduling for offices, retail & body corporates.",
    heroImage: "/images/optimized/commercial-boardroom.webp",
    heroAlt:
      "Freshly painted commercial boardroom and office interior in Sydney by PM Painting",
    secondaryImage: "/images/optimized/commercial-office.webp",
    secondaryAlt:
      "Commercial office workspace painted in crisp navy and neutral tones in Sydney",
    summary:
      "Compliant, minimal-disruption painting for strata schemes, body corporates, offices, retail fit-outs, medical suites, and commercial facades from the Sydney CBD to Gosford.",
    overviewParagraphs: [
      "Strata managers and business owners need painters who communicate clearly, turn up on schedule, and arrive with complete WHS paperwork before a single ladder is placed.",
      "PM Painting carries $20M Public Liability Insurance, NSW Workers Compensation compliance where applicable, and site-specific Safe Work Method Statements (SWMS) for every commercial and strata project.",
      "We coordinate resident notices for common-area repaints, stage works logically to keep foyers and carparks accessible, and offer evening and weekend scheduling so offices and retail stores never lose trading hours.",
    ],
    idealFor: [
      "Strata schemes, apartments & townhouse complexes (common areas & facades)",
      "Corporate office fit-outs, boardrooms & end-of-lease make-goods",
      "Retail shops, cafes, gyms & customer-facing showrooms",
      "Medical centres, childcare facilities & schools (low-VOC coatings)",
      "Scheduled 5–10 year building maintenance plans",
    ],
    inclusions: [
      "Site-specific SWMS, risk assessments & Certificates of Currency",
      "Clear resident/tenant scheduling notices & signage",
      "Scaffolding, boom-lift & abseil coordination where required",
      "Scuff-resistant, high-traffic commercial & anti-graffiti coatings",
      "Flexible after-hours, night & weekend execution options",
      "Detailed scope breakdown ready for committee/AGM approval",
    ],
    coatingsUsed: [
      "Dulux Commercial & Wash&Wear Plus",
      "Dulux Acratex (Render & Masonry Protection)",
      "Anti-graffiti & epoxy line/floor coatings",
      "Low-VOC quick-turnaround office systems",
    ],
    priceGuide: [
      {
        label: "Small Office / Retail Repaint",
        range: "$2,500 – $8,500",
        detail: "Up to ~150m² tenancy; after-hours available.",
      },
      {
        label: "Strata Common Areas (Stairwells & Foyers)",
        range: "$4,500 – $18,000+",
        detail: "Low-rise to mid-rise blocks with resident access planning.",
      },
      {
        label: "Full Strata Exterior Facade",
        range: "Custom Tender",
        detail: "Site inspection & fixed tender after access/scaffold review.",
      },
    ],
    timeline: "Flexible staging — weekend office turnarounds to multi-week strata programs",
    warranty: "5-Year Workmanship Guarantee + commercial coating specifications",
    faqs: [
      {
        question: "Do you handle strata body corporate compliance and SWMS?",
        answer:
          "Yes. Every commercial and strata job includes site-specific Safe Work Method Statements (SWMS), WHS documentation, and our $20M Public Liability Insurance Certificate of Currency prior to commencement. We also prepare itemized written quotes suitable for strata committee and AGM sign-off.",
      },
      {
        question: "Can you paint our Sydney office or shop after hours?",
        answer:
          "Yes. We regularly work evenings, weekends, and holiday shutdown periods to minimise disruption to staff, clients, and retail foot traffic—using fast-drying, low-VOC coatings so rooms are ready for business the next morning.",
      },
      {
        question: "Do you manage scaffolding and working-at-heights access?",
        answer:
          "Yes. We coordinate compliant scaffolding, scissor lifts, and boom lifts for multi-storey strata buildings and commercial exteriors, ensuring SafeWork NSW standards are met throughout the job.",
      },
    ],
  },
  {
    slug: "deck-roof-restoration",
    title: "Roof & Deck Protective Coatings",
    shortTitle: "Roof & Deck Restoration",
    eyebrow: "Exterior Shield & Timber Care",
    metaTitle: "Roof Painting & Deck Restoration Sydney & Central Coast",
    metaDescription:
      "Heat-reflective roof membrane coatings plus Merbau & hardwood deck cleaning, sanding and oiling across Sydney & the Central Coast. Protect against UV & salt air.",
    heroImage: "/images/optimized/roof-restoration.webp",
    heroAlt:
      "Newly restored slate-grey tile roof with heat-reflective coating in Sydney NSW",
    secondaryImage: "/images/optimized/timber-deck.webp",
    secondaryAlt:
      "Freshly oiled Australian Merbau hardwood outdoor timber deck in Sydney",
    summary:
      "Extend the lifespan of your roof and outdoor timber decks with high-pressure cleaning, repairs, heat-reflective membrane coatings, and penetrating UV-resistant decking oils.",
    overviewParagraphs: [
      "Roofs and timber decks take the absolute worst of the NSW climate—intense summer UV, heavy coastal humidity, salt spray, lichen, and torrential rain.",
      "Our roof restoration service removes moss and oxidised coating via high-pressure cleaning, addresses minor ridge capping and pointing defects, seals porous tiles or metal sheets, and finishes with heat-reflective membrane coatings designed to lower roof-cavity temperatures.",
      "For timber decks, pergolas, screens, and fences, we deep-clean weathered grey boards, sand splinters smooth, treat tannins or mould, and apply premium oil- or water-based decking systems that nourish timber grain and prevent splitting and rot.",
    ],
    idealFor: [
      "Faded or lichen-covered concrete tile, terracotta & Colorbond metal roofs",
      "Homeowners looking to reduce summer heat gain & boost street appeal",
      "Greying or dry Merbau, Spotted Gum, Blackbutt & Treated Pine decks",
      "Timber pergolas, privacy screens, verandahs & pool-area fencing",
      "Annual coastal maintenance programs before peak summer",
    ],
    inclusions: [
      "High-pressure roof cleaning (tile & metal) with runoff management",
      "Replacement of broken tiles & ridge-cap re-bedding/re-pointing (as quoted)",
      "Primer/sealer plus 2 coats of UV & heat-reflective roof membrane",
      "Deep deck wash, timber brightener & mechanical sanding (where required)",
      "2–3 coats of premium UV-protective decking oil or anti-slip coating",
      "Gutters, surrounding paths & landscaping rinsed spotless afterwards",
    ],
    coatingsUsed: [
      "Dulux AcraTex Roof Membrane (Heat-Reflective options)",
      "Intergrain Ultradeck & Nature's Timber Oil",
      "Cabot's Aquadeck & Natural Decking Oil",
      "Non-slip outdoor step & verandah coatings",
    ],
    priceGuide: [
      {
        label: "Tile / Metal Roof Restoration & Coating",
        range: "$4,500 – $9,500",
        detail: "Typical single-storey Sydney roof incl. clean, seal & 2 membrane coats.",
      },
      {
        label: "Deck Wash & Re-Oil (20–50m²)",
        range: "$650 – $1,800+",
        detail: "Deep clean, brighten & 2 coats oil; full sanding quoted separately.",
      },
      {
        label: "High-Pressure Exterior Wash",
        range: "$350 – $950",
        detail: "Driveways, paths, eaves, render & weatherboards pre-paint clean.",
      },
    ],
    timeline: "2–4 days (roof restoration) • 1–2 days (deck clean & oil)",
    warranty: "Up to 10-year manufacturer warranty on eligible roof membrane systems",
    faqs: [
      {
        question: "Do heat-reflective roof coatings actually make a difference in Sydney summers?",
        answer:
          "Yes. Solar-reflective membranes reduce heat absorbed by dark tiles and metal roofs, helping lower roof-cavity temperatures and easing air-conditioning load—especially noticeable in Western Sydney, the Hills District, and north-facing Central Coast homes.",
      },
      {
        question: "How often should a timber deck be re-oiled in NSW?",
        answer:
          "Full-sun, coastal, or heavily used timber decks typically need a light clean and maintenance re-coat every 12–18 months. Covered decks may last 2–3 years between coats before greying or drying begins.",
      },
      {
        question: "Should I choose water-based or oil-based decking stain?",
        answer:
          "Oil-based decking oils penetrate deeply and enrich natural red/brown hardwood tones like Merbau, while modern water-based systems (such as Cabot's Aquadeck or Intergrain Ultradeck) dry faster, resist fading longer in harsh UV, and show less yellowing on lighter timbers.",
      },
    ],
  },
  {
    slug: "colour-consultation",
    title: "Colour Consultation & Finish Advice",
    shortTitle: "Colour Consultation",
    eyebrow: "Design With Confidence",
    metaTitle: "House Colour Consultation Sydney | Interior & Exterior Advice",
    metaDescription:
      "Avoid costly paint mistakes with practical colour consultation included with PM Painting quotes. Test undertones in natural Sydney light across Dulux & Taubmans palettes.",
    heroImage: "/images/optimized/interior-stairwell.webp",
    heroAlt:
      "Balanced white interior stairwell paired with warm natural timber balustrade in Sydney",
    secondaryImage: "/images/optimized/interior-living.webp",
    secondaryAlt:
      "Freshly painted neutral living room with warm timber flooring in Sydney",
    summary:
      "Practical, light-aware interior and exterior colour advice included with your project—helping you pick whites, neutrals, trims, and coastal facades that look right morning to night.",
    overviewParagraphs: [
      "The exact same white can look crisp in a Chatswood showroom, chilly in a south-facing Inner West terrace, and glaringly bright on a sunlit Central Coast veranda.",
      "PM Painting guides you through Dulux and Taubmans trade palettes right inside your home, matching undertones to your timber floors, stone benchtops, brickwork, Colorbond roofing, and surrounding foliage.",
      "Whether you are refreshing a heritage Federation facade to align with council palettes or choosing timeless neutral tones to maximise auction appeal, we test sample pots in real daylight before the first coat rolls on.",
    ],
    idealFor: [
      "Homeowners torn between warm vs cool whites (e.g. Natural White vs Lexicon)",
      "Pre-sale sellers wanting broad buyer appeal without bland finishes",
      "Exterior transformations balancing brick, roof tiles, gutters & garage doors",
      "Heritage Federation & Victorian homes matching period-appropriate trims",
      "Strata committees selecting modern, fade-resistant exterior schemes",
    ],
    inclusions: [
      "On-site daylight assessment of room orientation & fixed finishes",
      "Shortlist of 2–3 curated interior or exterior schemes",
      "Sheen guidance (matte, low-sheen, semi-gloss, gloss & UV-matte)",
      "Coordination of Dulux/Taubmans sample pot testing before full coat",
      "Written colour & coating schedule kept on file for future touch-ups",
    ],
    coatingsUsed: [
      "Full Dulux Colour Forecast & Heritage Palettes",
      "Taubmans Coloursmith & Endure Range",
      "Colorbond-matched exterior trim & roof tones",
    ],
    priceGuide: [
      {
        label: "Included With Full Painting Quote",
        range: "Included (Free)",
        detail: "Complimentary colour & sheen guidance on booked painting jobs.",
      },
      {
        label: "Standalone Colour Consult",
        range: "$250 – $450",
        detail: "Full room-by-room schedule credited back if you book with us.",
      },
    ],
    timeline: "60–90 minute on-site walkthrough with written schedule within 24 hours",
    warranty: "Recorded colour codes & batch log for seamless future touch-ups",
    faqs: [
      {
        question: "What is the most popular white interior paint in Sydney right now?",
        answer:
          "Dulux Natural White remains a versatile favourite because its gentle warmth suits both coastal and leafy Sydney homes without skewing yellow or stark blue. Lexicon Quarter works well in brighter modern interiors with cool stone and dark window frames, while Antique White U.S.A. pairs nicely with Federation timber trims.",
      },
      {
        question: "Which paint sheen should I use for walls, ceilings, and trims?",
        answer:
          "Use flat matte on ceilings to hide imperfections, low-sheen acrylic (like Dulux Wash&Wear) on living room and bedroom walls for easy wipe-down cleaning, and semi-gloss or gloss enamel on doors, architraves, and skirting boards for durability and crisp contrast.",
      },
    ],
  },
  {
    slug: "plaster-timber-repairs",
    title: "Plaster, Timber Repairs & Pressure Washing",
    shortTitle: "Repairs & Pressure Washing",
    eyebrow: "The Prep That Makes Paint Last",
    metaTitle: "Plaster Repairs, Timber Restoration & Pressure Washing Sydney",
    metaDescription:
      "Pre-paint gyprock/plaster patching, timber rot repairs, flaking paint removal and high-pressure exterior washing across Sydney & the Central Coast.",
    heroImage: "/images/optimized/hero-roller.webp",
    heroAlt:
      "Fresh primer and exterior paint applied smoothly over prepared cement render with a roller",
    secondaryImage: "/images/optimized/ba-hallway-after.webp",
    secondaryAlt:
      "Restored and freshly painted hallway wainscoting panels and cornice mouldings",
    summary:
      "Great paint cannot hide damaged plaster, swollen timber, or chalky mould. We repair substrates properly and pressure-wash exteriors before priming so your finish stays flawless.",
    overviewParagraphs: [
      "Most premature peeling happens because previous painters painted straight over damp plaster, soft timber rot, mildew, or flaking render.",
      "Our tradesmen handle the essential preparation in-house—patching gyprock holes and cornice cracks, sanding peeling layers back to a sound edge, consolidating weathered fascia or weatherboards with timber hardener and two-part epoxy fillers, and removing salt, lichen, and grime with controlled high-pressure washing.",
      "Handling repairs and painting under one roof saves you coordinating multiple trades and ensures every patch blends invisibly under the finished coat.",
    ],
    idealFor: [
      "Gyprock holes, settlement cracks, water-stain sealing & flaking ceilings",
      "Weatherboard, window-sill, fascia & verandah timber rot repairs",
      "Blistering, peeling or chalking exterior paint remediation",
      "Salt-air, mould, cobweb & mildew wash-down before coastal repaints",
      "Wainscoting, heritage skirting & decorative plaster restoration",
    ],
    inclusions: [
      "Controlled high-pressure exterior washing with anti-mould treatment",
      "Gyprock patching, joint taping, skimming & dust-controlled sanding",
      "Rotted timber scraping, wood hardener, epoxy filling & priming",
      "Flexible exterior/interior gap filling along architraves & cornices",
      "Oil-based stain-blocking primers over water marks, smoke & knots",
    ],
    coatingsUsed: [
      "Two-part structural timber epoxy fillers",
      "Dulux 1 Step Prep & Precision Stain-Blocker",
      "Anti-fungal exterior pre-paint wash solutions",
    ],
    priceGuide: [
      {
        label: "High-Pressure Exterior Wash",
        range: "$350 – $950",
        detail: "House walls, eaves, driveways & patios (standalone or pre-paint).",
      },
      {
        label: "Plaster Patching & Crack Remediation",
        range: "Quoted On-Site",
        detail: "Bundled seamlessly with interior room/house repaints.",
      },
      {
        label: "Minor Timber Rot & Sill Repairs",
        range: "Quoted On-Site",
        detail: "Major structural carpentry referred transparently if required.",
      },
    ],
    timeline: "Integrated into your painting schedule (typically 1–2 prep days)",
    warranty: "Covered under PM Painting's 5-Year Workmanship Guarantee",
    faqs: [
      {
        question: "Why should a house be pressure washed before exterior painting?",
        answer:
          "Sydney exteriors accumulate airborne grime, pollen, mould spores, chalking oxidised paint, and coastal salt film. Painting over these contaminants traps moisture and stops new coatings from bonding, leading to early blistering and peeling within 1–2 years.",
      },
      {
        question: "Can you fix water stains and hairline plaster cracks before painting?",
        answer:
          "Yes. Once the leak source is resolved, we rake and fill cracks with flexible compound, skim and sand smooth, seal stubborn water or tannin marks with stain-blocking primer, and blend the finish coats so patches disappear completely.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
