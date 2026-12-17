import type { ServiceFaq } from "@/lib/services";

export interface AreaItem {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  heroAlt: string;
  suburbs: string[];
  climateProfile: string;
  housingStyle: string;
  localInsights: {
    heading: string;
    body: string;
  }[];
  recommendedServices: {
    label: string;
    href: string;
    reason: string;
  }[];
  faqs: ServiceFaq[];
}

export const AREAS: AreaItem[] = [
  {
    slug: "north-shore",
    name: "North Shore",
    metaTitle: "House Painters North Shore Sydney | Hornsby to Mosman",
    metaDescription:
      "Local Mount Colah painters servicing Upper & Lower North Shore — Wahroonga, Pymble, Turramurra, Hornsby, Chatswood & Mosman. Heritage & modern homes, Dulux finishes.",
    heroTitle: "Painters & Decorators North Shore",
    heroSubtitle:
      "Proudly based in Mount Colah. Trusted local painters for Federation homes, family residences & strata blocks from Berowra to Mosman.",
    heroImage: "/images/optimized/exterior-north-shore.webp",
    heroAlt: "Freshly painted two-storey family home on Sydney's North Shore",
    suburbs: [
      "Mount Colah",
      "Hornsby",
      "Wahroonga",
      "Turramurra",
      "Pymble",
      "Gordon",
      "Killara",
      "Lindfield",
      "Chatswood",
      "Lane Cove",
      "Crows Nest",
      "Mosman",
      "Neutral Bay",
      "Berowra",
    ],
    climateProfile: "Leafy bushland shade, high humidity & tree-sap fallout",
    housingStyle:
      "Heritage Federation & Californian Bungalows, double-brick family homes, and Chatswood/St Leonards strata apartments",
    localInsights: [
      {
        heading: "Heritage Timber & Federation Restoration",
        body: "Upper North Shore suburbs like Wahroonga, Warrawee, Turramurra, and Lindfield are rich in ornate timber eaves, fretwork, leadlight surrounds, and wide cedar verandahs. We strip failing layers carefully, consolidate minor timber rot, prime bare wood thoroughly, and match heritage-friendly gloss and matte palettes without losing architectural crispness.",
      },
      {
        heading: "Managing Leafy Canopy Mould & Shade Dampness",
        body: "Shaded blocks around Mount Colah, Hornsby, and Lane Cove attract persistent algae, moss, and eucalyptus tannin marks on south-facing render and gutters. Every North Shore exterior repaint starts with anti-fungal wash-down and mould-resistant Dulux Weathershield systems so walls stay clean longer.",
      },
      {
        heading: "Strata & High-Rise Experience in Chatswood & Lower North Shore",
        body: "From boutique walk-ups in Neutral Bay to modern apartment complexes around Chatswood and Crows Nest, we supply complete SWMS documentation, $20M liability certificates, and respectful resident scheduling.",
      },
    ],
    recommendedServices: [
      {
        label: "Residential Painting",
        href: "/services/residential-painting",
        reason: "Full interior & heritage exterior transformations.",
      },
      {
        label: "Commercial & Strata",
        href: "/services/commercial-strata-painting",
        reason: "Chatswood, Lane Cove & Neutral Bay body corporates.",
      },
      {
        label: "Plaster & Timber Repairs",
        href: "/services/plaster-timber-repairs",
        reason: "Sash windows, fascia rot & pre-paint mould wash.",
      },
    ],
    faqs: [
      {
        question: "Are you genuinely local to the Upper North Shore?",
        answer:
          "Yes. PM Painting operates from Mount Colah (NSW 2079), giving us fast on-site quote turnarounds across Hornsby, Wahroonga, Turramurra, Pymble, Chatswood, and the Lower North Shore.",
      },
      {
        question: "How do you paint Federation homes in Wahroonga or Killara?",
        answer:
          "We protect original timber profiles with careful scraping and fine sanding rather than heavy modern fillers, seal raw cedar or pine with oil-based primers, and apply durable low-sheen/gloss systems suited to period exteriors and heritage conservation areas.",
      },
    ],
  },
  {
    slug: "northern-beaches",
    name: "Northern Beaches",
    metaTitle: "Coastal Painters Northern Beaches | Manly, Dee Why & Mona Vale",
    metaDescription:
      "Salt-air resistant exterior & interior house painters servicing Manly, Freshwater, Dee Why, Collaroy, Narrabeen, Mona Vale & Avalon. Dulux Weathershield specialists.",
    heroTitle: "Coastal Painters Northern Beaches",
    heroSubtitle:
      "Heavy-duty salt-air protection, beach-house interiors & weatherboard/deck restorations from Manly to Palm Beach.",
    heroImage: "/images/optimized/timber-deck.webp",
    heroAlt: "Freshly oiled Merbau deck at a coastal Northern Beaches Sydney home",
    suburbs: [
      "Manly",
      "Manly Vale",
      "Freshwater",
      "Curl Curl",
      "Dee Why",
      "Collaroy",
      "Narrabeen",
      "Mona Vale",
      "Newport",
      "Avalon Beach",
      "Balgowlah",
      "Forestville",
    ],
    climateProfile: "Direct Pacific salt spray, fierce afternoon UV & coastal winds",
    housingStyle:
      "Beachside weatherboard cottages, coastal rendered homes, strata units & Merbau entertaining decks",
    localInsights: [
      {
        heading: "Salt-Air Wash & Corrosion-Fighting Primers",
        body: "Salt crystals cling to eaves, balustrades, and exposed facades in Manly, Freshwater, and Collaroy, causing standard paint to blister and chalk rapidly. We perform thorough fresh-water high-pressure washing, treat rusted fixings and metal flashings with anti-corrosive primers, and seal edges thoroughly before applying flexible UV topcoats.",
      },
      {
        heading: "Coastal Timber Decking & Weatherboard Longevity",
        body: "Hardwood decks and cedar cladding across Avalon, Newport, and Mona Vale bleach grey quickly under reflected sea light. We strip tired film, sand splinters, and apply breathable penetrating oils or UV-matte exterior stains that flex with seasonal humidity.",
      },
    ],
    recommendedServices: [
      {
        label: "Roof & Deck Restoration",
        href: "/services/deck-roof-restoration",
        reason: "Salt-proof roof coatings & Merbau deck oiling.",
      },
      {
        label: "Residential Painting",
        href: "/services/residential-painting",
        reason: "Bright coastal interiors & Weathershield exteriors.",
      },
      {
        label: "Colour Consultation",
        href: "/services/colour-consultation",
        reason: "Calm coastal whites that stay true in bright glare.",
      },
    ],
    faqs: [
      {
        question: "How long does exterior paint last on the Northern Beaches?",
        answer:
          "Direct oceanfront homes typically need exterior repainting every 5–7 years, while sheltered streets back from the beach achieve 7–10 years when thoroughly washed, primed, and coated with two full coats of Dulux Weathershield or Taubmans All Weather.",
      },
      {
        question: "Can you fix rust bleed around nail heads and coastal metal trims?",
        answer:
          "Yes. We grind or wire-brush corroded fixings, apply rust-inhibiting metal primer, seal with exterior filler, and overcoat with flexible acrylic membranes to prevent rust staining returning through the fresh finish.",
      },
    ],
  },
  {
    slug: "eastern-suburbs",
    name: "Eastern Suburbs",
    metaTitle: "Painters Eastern Suburbs Sydney | Bondi, Paddington & Double Bay",
    metaDescription:
      "Licensed Eastern Suburbs house, terrace & strata painters servicing Bondi, Randwick, Coogee, Paddington, Woollahra, Double Bay & Maroubra. Coastal & heritage experts.",
    heroTitle: "Painters & Decorators Eastern Suburbs",
    heroSubtitle:
      "Precision terrace restorations, salt-shielded coastal exteriors & strata apartment painting from Paddington to Bondi & Maroubra.",
    heroImage: "/images/optimized/interior-stairwell.webp",
    heroAlt: "Freshly painted modern interior stairwell and balustrade in Sydney's Eastern Suburbs",
    suburbs: [
      "Bondi",
      "Bondi Junction",
      "Bronte",
      "Coogee",
      "Clovelly",
      "Randwick",
      "Maroubra",
      "Paddington",
      "Woollahra",
      "Double Bay",
      "Rose Bay",
      "Vaucluse",
    ],
    climateProfile: "Marine salt exposure, tight terrace access & strong easterly winds",
    housingStyle:
      "Victorian terraces, Art Deco strata apartments, architect-designed coastal villas",
    localInsights: [
      {
        heading: "Victorian Terrace & Art Deco Precision",
        body: "Properties in Paddington, Woollahra, and Randwick feature ornate cornices, deep skirting boards, narrow stairwells, and lace ironwork. We use dust-controlled sanding, stain-blocking primers over legacy plaster repairs, and silky Aquanamel trims for crisp gallery-grade contrast.",
      },
      {
        heading: "Strata & Narrow-Access Logistics",
        body: "From Art Deco blocks in Bondi and Coogee to boutique residences in Double Bay, our team plans parking, quiet hours, common-area drop sheets, and tight stairwell scaffolding carefully so neighbours and body corporates stay happy.",
      },
    ],
    recommendedServices: [
      {
        label: "Residential Painting",
        href: "/services/residential-painting",
        reason: "Terrace interiors, crisp trims & coastal facades.",
      },
      {
        label: "Commercial & Strata",
        href: "/services/commercial-strata-painting",
        reason: "Art Deco blocks, balconies & boutique retail.",
      },
      {
        label: "Plaster & Timber Repairs",
        href: "/services/plaster-timber-repairs",
        reason: "Heritage plaster cracks & salt-damaged render.",
      },
    ],
    faqs: [
      {
        question: "Do you paint narrow Paddington and Woollahra terraces?",
        answer:
          "Yes. We regularly work inside multi-level terraces with tight stairwells, high ceilings, and narrow side passages, planning safe ladder/platform setups and protecting timber floorboards throughout.",
      },
      {
        question: "How do you protect Bondi and Coogee apartments from salt blistering?",
        answer:
          "We neutralise surface salt residue with controlled washing, repair hairline masonry cracks with elastomeric filler, prime powdery render, and finish with breathable UV-resistant coastal coatings.",
      },
    ],
  },
  {
    slug: "inner-west",
    name: "Inner West",
    metaTitle: "Painters Inner West Sydney | Balmain, Newtown & Strathfield",
    metaDescription:
      "Experienced Inner West house & terrace painters servicing Balmain, Leichhardt, Newtown, Marrickville, Drummoyne, Burwood & Strathfield. Heritage plaster & safe prep.",
    heroTitle: "Painters & Decorators Inner West",
    heroSubtitle:
      "Heritage Victorian terraces, Californian Bungalows & modern apartments painted with spotless prep across Balmain, Newtown & Strathfield.",
    heroImage: "/images/optimized/ba-hallway-after.webp",
    heroAlt: "Restored heritage hallway with painted wainscoting and cornice detail in Inner West Sydney",
    suburbs: [
      "Balmain",
      "Rozelle",
      "Leichhardt",
      "Annandale",
      "Newtown",
      "Marrickville",
      "Petersham",
      "Stanmore",
      "Drummoyne",
      "Five Dock",
      "Burwood",
      "Strathfield",
    ],
    climateProfile: "Warm urban heat, older masonry rising damp & heritage paint layers",
    housingStyle:
      "1890s Victorian terraces, semi-detached cottages, warehouse conversions & Strathfield family estates",
    localInsights: [
      {
        heading: "Safe Prep for Pre-1970s Heritage Homes",
        body: "Older cottages across Balmain, Annandale, Newtown, and Petersham frequently carry decades of layered enamel and legacy coatings. We use careful wet-sanding/dust extraction practices and appropriate containment so preparation stays clean and safe for families and adjoining neighbours.",
      },
      {
        heading: "Cracked Lath-and-Plaster & High Ceiling Care",
        body: "Inner West homes are famous for settlement cracks, efflorescence from legacy damp, and lofty ornate ceilings. We seal repaired areas properly before applying flat ceiling whites and washable low-sheen wall systems.",
      },
    ],
    recommendedServices: [
      {
        label: "Plaster & Timber Repairs",
        href: "/services/plaster-timber-repairs",
        reason: "Crack skimming, stain-blocking & wainscoting prep.",
      },
      {
        label: "Residential Painting",
        href: "/services/residential-painting",
        reason: "Full terrace interiors & heritage exterior facades.",
      },
      {
        label: "Colour Consultation",
        href: "/services/colour-consultation",
        reason: "Brighten darker terrace hallways naturally.",
      },
    ],
    faqs: [
      {
        question: "How do you brighten dim hallways in Inner West terraces?",
        answer:
          "Pairing warm, light-reflecting neutrals (such as Dulux Natural White or Whisper White) with crisp semi-gloss trims and flat ceiling whites opens narrow hallways noticeably without feeling stark or cold under artificial downlights.",
      },
      {
        question: "Can you repaint painted brickwork and timber shutters on terrace facades?",
        answer:
          "Yes. We clean, fill mortar and render hairline cracks, prime bare spots, and apply durable masonry coatings alongside smooth UV-enamel finishes for shutters, iron lacework, and front doors.",
      },
    ],
  },
  {
    slug: "hills-district",
    name: "Hills District",
    metaTitle: "Painters Hills District | Castle Hill, Kellyville & Baulkham Hills",
    metaDescription:
      "Reliable house painters in the Hills District — Castle Hill, Kellyville, Baulkham Hills, Bella Vista, Cherrybrook & Rouse Hill. Interiors, exteriors, roofs & decks.",
    heroTitle: "Painters & Decorators Hills District",
    heroSubtitle:
      "Quality painting for large family homes, rendered double-storeys, alfresco decks & roofs from Cherrybrook to Rouse Hill.",
    heroImage: "/images/optimized/interior-kitchen.webp",
    heroAlt: "Modern open-plan kitchen and living space painted in crisp neutral tones in the Hills District",
    suburbs: [
      "Castle Hill",
      "Baulkham Hills",
      "Cherrybrook",
      "West Pennant Hills",
      "Kellyville",
      "Bella Vista",
      "Norwest",
      "Glenhaven",
      "Dural",
      "Rouse Hill",
      "Box Hill",
      "Winston Hills",
    ],
    climateProfile: "Intense summer heat, strong UV radiation & cooler winter mornings",
    housingStyle:
      "Spacious 4–6 bedroom rendered homes, acreage properties, modern estates & Norwest offices",
    localInsights: [
      {
        heading: "UV & Heat-Reflective Exterior Protection",
        body: "West-facing walls and expansive concrete-tile roofs in Castle Hill, Kellyville, and Rouse Hill cop harsh western sun above 38°C in summer. Heat-reflective roof membranes and UV-flexible acrylic systems prevent chalking and micro-cracking across large rendered facades.",
      },
      {
        heading: "Fast, Tidy Repaints for Busy Family Homes",
        body: "Large double-storey layouts with voids and open-plan kitchens need disciplined staging. We complete rooms cleanly in logical sequences using low-VOC Dulux Wash&Wear so your household stays comfortable throughout the repaint.",
      },
    ],
    recommendedServices: [
      {
        label: "Residential Painting",
        href: "/services/residential-painting",
        reason: "Double-storey homes, voids, stairwells & exteriors.",
      },
      {
        label: "Roof & Deck Restoration",
        href: "/services/deck-roof-restoration",
        reason: "Heat-reflective roof membranes & alfresco decks.",
      },
      {
        label: "Commercial & Strata",
        href: "/services/commercial-strata-painting",
        reason: "Norwest Business Park offices & medical suites.",
      },
    ],
    faqs: [
      {
        question: "How long does it take to paint a large 4–5 bedroom Hills District home?",
        answer:
          "A full interior repaint for a spacious 4–5 bedroom home typically takes 5–8 working days with our experienced crew, depending on ceiling voids, stairwell height, and the number of doors and built-in trims.",
      },
      {
        question: "Do you work in Norwest Business Park for commercial office make-goods?",
        answer:
          "Yes. We complete end-of-lease make-goods, medical suite refreshes, and after-hours office repaints across Norwest, Bella Vista, and Castle Hill.",
      },
    ],
  },
  {
    slug: "western-sydney",
    name: "Western Sydney",
    metaTitle: "Painters Western Sydney | Parramatta, Blacktown & Penrith",
    metaDescription:
      "Affordable, high-standard house, commercial & roof painters servicing Parramatta, Ryde, Blacktown, Penrith & Liverpool. Fixed quotes & heat-reflective coatings.",
    heroTitle: "Painters & Decorators Western Sydney",
    heroSubtitle:
      "Durable heat-reflective house painting, roof restorations & commercial fit-outs from Parramatta to Penrith.",
    heroImage: "/images/optimized/roof-restoration.webp",
    heroAlt: "Restored tile roof with heat-reflective coating in Western Sydney",
    suburbs: [
      "Parramatta",
      "Westmead",
      "Epping",
      "Ryde",
      "Blacktown",
      "Seven Hills",
      "Penrith",
      "Glenmore Park",
      "St Marys",
      "Liverpool",
      "Merrylands",
      "Granville",
    ],
    climateProfile: "Extreme summer heat extremes, dry UV & thermal expansion stress",
    housingStyle:
      "Brick veneer & rendered homes, duplexes, commercial offices & industrial units",
    localInsights: [
      {
        heading: "Thermal-Flex Paint & Heat-Reflective Roofs",
        body: "Summer temperatures in Parramatta, Blacktown, and Penrith push standard cheap paints past their limit within 3 years. We apply flexible UV-resistant exterior systems and solar-reflective roof coatings engineered to move with thermal expansion while helping keep interiors cooler.",
      },
      {
        heading: "Commercial & Medical Fit-Outs in Parramatta & Westmead",
        body: "From high-rise commercial floors in Parramatta CBD to clinics around Westmead and retail units in Penrith, we deliver SWMS-compliant after-hours painting that gets you back trading on Monday morning.",
      },
    ],
    recommendedServices: [
      {
        label: "Roof & Deck Restoration",
        href: "/services/deck-roof-restoration",
        reason: "Solar-reflective roof coatings for western heat.",
      },
      {
        label: "Residential Painting",
        href: "/services/residential-painting",
        reason: "Duplexes, family homes & pre-sale refreshes.",
      },
      {
        label: "Commercial & Strata",
        href: "/services/commercial-strata-painting",
        reason: "Parramatta offices, warehouses & strata blocks.",
      },
    ],
    faqs: [
      {
        question: "Do you travel all the way to Penrith and Blacktown for free quotes?",
        answer:
          "Yes. We provide free, no-obligation on-site inspections and fixed-price written quotes across Parramatta, Blacktown, Penrith, and surrounding Western Sydney suburbs.",
      },
      {
        question: "What exterior paint colour stays coolest in Western Sydney?",
        answer:
          "Lighter warm neutrals, off-whites, and pale greys reflect far more solar heat than dark charcoal tones—especially when paired with a light-to-mid tone heat-reflective roof membrane.",
      },
    ],
  },
  {
    slug: "central-coast",
    name: "Central Coast",
    metaTitle: "Painters Central Coast NSW | Gosford, Terrigal, Woy Woy & Wyong",
    metaDescription:
      "Coastal house, roof, deck & strata painters servicing Gosford, Terrigal, Erina, Avoca Beach, Woy Woy, Umina Beach & Wyong. Built for NSW coastal weather.",
    heroTitle: "Painters & Decorators Central Coast",
    heroSubtitle:
      "Complete residential, holiday-home, strata & deck painting engineered for coastal UV and salt air from Woy Woy to Wyong.",
    heroImage: "/images/optimized/hero-roller.webp",
    heroAlt: "Roller applying protective exterior paint coating on a Central Coast NSW home",
    suburbs: [
      "Gosford",
      "West Gosford",
      "Erina",
      "Terrigal",
      "Avoca Beach",
      "Wamberal",
      "Woy Woy",
      "Umina Beach",
      "Ettalong Beach",
      "Kincumber",
      "Tuggerah",
      "Wyong",
      "Bateau Bay",
      "The Entrance",
    ],
    climateProfile: "High coastal humidity, salt spray, lichen growth & storm-driven rain",
    housingStyle:
      "Coastal fibro & weatherboard cottages, holiday rentals, brick homes & Erina/Gosford commercial sites",
    localInsights: [
      {
        heading: "Coastal Salt-Spray & Lichen Protection",
        body: "Homes in Terrigal, Avoca Beach, Umina, and Bateau Bay face constant salt-laden sea breezes and rapid dampness-driven mould under eaves. Our thorough pre-paint washing, anti-fungal treatment, and Dulux Weathershield coastal systems protect timber and render far longer than quick patch-and-roll jobs.",
      },
      {
        heading: "Reliable Scheduling for Holiday Homes & Weekenders",
        body: "Many Central Coast owners live in Sydney during the week. We handle lockbox access, daily photo progress updates via SMS or WhatsApp, and dependable handover dates so your property is guest-ready before the next weekend.",
      },
    ],
    recommendedServices: [
      {
        label: "Residential Painting",
        href: "/services/residential-painting",
        reason: "Coastal homes, weatherboards & weekender refreshes.",
      },
      {
        label: "Roof & Deck Restoration",
        href: "/services/deck-roof-restoration",
        reason: "Lichen removal, roof sealing & Merbau decks.",
      },
      {
        label: "Commercial & Strata",
        href: "/services/commercial-strata-painting",
        reason: "Gosford, Erina & Tuggerah businesses & units.",
      },
    ],
    faqs: [
      {
        question: "Do you charge extra travel fees for Central Coast quotes?",
        answer:
          "No. The Central Coast corridor from Woy Woy and Gosford through Terrigal, Erina, and Wyong is one of our core regular service zones with free on-site quotes.",
      },
      {
        question: "Can you manage painting a holiday home while we are in Sydney?",
        answer:
          "Yes. We happily coordinate access with your property manager or lockbox, send daily progress photos via WhatsApp/SMS, and leave the property locked and spotless on completion.",
      },
    ],
  },
  {
    slug: "sydney-metro",
    name: "Sydney Metro & CBD",
    metaTitle: "Painters Sydney Metro & CBD | Commercial, Strata & Residential",
    metaDescription:
      "Licensed & $20M insured painters for Sydney CBD, North Sydney, Surry Hills, Pyrmont & Greater Metro. After-hours commercial fit-outs, strata & apartment repaints.",
    heroTitle: "Painters & Decorators Sydney Metro",
    heroSubtitle:
      "CBD offices, Surry Hills terraces, Pyrmont strata apartments & Greater Sydney homes delivered on time with zero fuss.",
    heroImage: "/images/optimized/commercial-boardroom.webp",
    heroAlt: "Freshly painted corporate boardroom in Sydney CBD by PM Painting",
    suburbs: [
      "Sydney CBD",
      "North Sydney",
      "Pyrmont",
      "Ultimo",
      "Surry Hills",
      "Redfern",
      "Darlinghurst",
      "Alexandria",
      "Zetland",
      "Waterloo",
      "Mascot",
      "Chatswood",
    ],
    climateProfile: "High-traffic urban interiors, tight building rules & coastal harbour air",
    housingStyle:
      "Commercial towers, retail fit-outs, harbourside strata apartments & inner-city terraces",
    localInsights: [
      {
        heading: "Building Management & After-Hours Precision",
        body: "CBD and North Sydney commercial jobs require strict loading-dock bookings, freight-lift padding, fire-alarm awareness, low-VOC coatings, and night/weekend execution. PM Painting supplies all SWMS and insurance paperwork up front so approvals move swiftly.",
      },
      {
        heading: "Fast Apartment Turnarounds for Owners & Agents",
        body: "Whether refreshing a Pyrmont apartment between tenants or repainting a Surry Hills townhouse before auction, we lock in tight schedules and deliver spotless, scent-free rooms on handover day.",
      },
    ],
    recommendedServices: [
      {
        label: "Commercial & Strata",
        href: "/services/commercial-strata-painting",
        reason: "Offices, retail make-goods & building foyers.",
      },
      {
        label: "Residential Painting",
        href: "/services/residential-painting",
        reason: "Apartments, townhouses & pre-sale repaints.",
      },
      {
        label: "Colour Consultation",
        href: "/services/colour-consultation",
        reason: "Modern workplace & high-value apartment palettes.",
      },
    ],
    faqs: [
      {
        question: "Do you carry the required insurance and SWMS for Sydney CBD towers?",
        answer:
          "Yes. We hold $20M Public Liability Insurance and provide site-specific Safe Work Method Statements (SWMS) tailored to building management induction requirements.",
      },
      {
        question: "Can you repaint an occupied apartment or office over a single weekend?",
        answer:
          "For smaller tenancies and 1–2 bedroom apartments, yes—using fast-drying, low-VOC paints allows multiple coats and full clean-up inside a single weekend window.",
      },
    ],
  },
];

export function getAreaBySlug(slug: string): AreaItem | undefined {
  return AREAS.find((a) => a.slug === slug);
}
