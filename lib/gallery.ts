export type GalleryCategory =
  | "All"
  | "Interior"
  | "Commercial & Strata"
  | "Before & After"
  | "Exterior, Roofs & Decks";

export interface GalleryProject {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  locationLabel: string;
  src: string;
  alt: string;
  description: string;
  isVisualConcept?: boolean;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  "All",
  "Interior",
  "Commercial & Strata",
  "Before & After",
  "Exterior, Roofs & Decks",
];

export const GALLERY_PROJECTS: GalleryProject[] = [
  {
    id: "ba-wainscoting",
    title: "Hallway Wainscoting & Trim Refresh",
    category: "Before & After",
    locationLabel: "North Shore Home",
    src: "/images/optimized/ba-hallway-combined.webp",
    alt: "Before and after hallway wainscoting and cornice repaint transformation by PM Painting",
    description:
      "Full surface prep, patching, stain-blocking primer, cool neutral walls and crisp semi-gloss wainscoting panels.",
  },
  {
    id: "int-kitchen",
    title: "Open-Plan Kitchen & Dining Repaint",
    category: "Interior",
    locationLabel: "Sydney Residence",
    src: "/images/optimized/interior-kitchen.webp",
    alt: "Freshly painted modern open-plan kitchen and dining area with clean ceiling lines in Sydney",
    description:
      "Low-VOC Dulux Wash&Wear walls, flat ceiling white and sharp cutting-in around pendant fixtures and cabinetry.",
  },
  {
    id: "int-stairwell",
    title: "Upstairs Landing & Timber Balustrade",
    category: "Interior",
    locationLabel: "Upper North Shore",
    src: "/images/optimized/interior-stairwell.webp",
    alt: "Freshly painted bright interior hallway and stairwell landing paired with timber balustrade",
    description:
      "Bright contemporary neutral walls and spotless white architraves contrasting warm timber stairs.",
  },
  {
    id: "int-living",
    title: "Living Area & Hallway Refresh",
    category: "Interior",
    locationLabel: "Greater Sydney",
    src: "/images/optimized/interior-living.webp",
    alt: "Newly painted neutral living room and hallway walls with dark timber flooring",
    description:
      "Even satin sheen across wide open walls and clean skirting lines protecting newly finished timber floors.",
  },
  {
    id: "com-boardroom",
    title: "Corporate Boardroom Interior",
    category: "Commercial & Strata",
    locationLabel: "Sydney CBD",
    src: "/images/optimized/commercial-boardroom.webp",
    alt: "Freshly painted commercial boardroom featuring calm pale blue-grey accent wall in Sydney",
    description:
      "After-hours commercial repaint in calm low-VOC pale blue-grey and crisp white with zero disruption to staff.",
  },
  {
    id: "com-office",
    title: "Office Feature Column & Workspace",
    category: "Commercial & Strata",
    locationLabel: "Sydney Metro",
    src: "/images/optimized/commercial-office.webp",
    alt: "Commercial office interior with bold navy feature column and light grey walls painted by PM Painting",
    description:
      "Scuff-resistant commercial coatings balancing a bold navy structural column against bright workspace walls.",
  },
  {
    id: "ext-north-shore",
    title: "Rendered Two-Storey Exterior Finish",
    category: "Exterior, Roofs & Decks",
    locationLabel: "Service Showcase — Concept Visual",
    src: "/images/optimized/exterior-north-shore.webp",
    alt: "Rendered two-storey modern Sydney home exterior in warm off-white and charcoal trims",
    description:
      "Illustrative showcase of our Dulux Weathershield warm-white render and charcoal trim exterior system.",
    isVisualConcept: true,
  },
  {
    id: "ext-roof",
    title: "Heat-Reflective Tile Roof Restoration",
    category: "Exterior, Roofs & Decks",
    locationLabel: "Service Showcase — Concept Visual",
    src: "/images/optimized/roof-restoration.webp",
    alt: "Newly restored satin slate-grey tile roof with pointed ridge capping in NSW",
    description:
      "Illustrative showcase of high-pressure roof cleaning, ridge pointing and solar-reflective slate membrane coating.",
    isVisualConcept: true,
  },
  {
    id: "ext-deck",
    title: "Merbau Timber Deck Cleaning & Oiling",
    category: "Exterior, Roofs & Decks",
    locationLabel: "Service Showcase — Concept Visual",
    src: "/images/optimized/timber-deck.webp",
    alt: "Freshly oiled Australian Merbau hardwood outdoor timber deck in Sydney",
    description:
      "Illustrative showcase of deep timber brightening and UV-protective satin decking oil finish.",
    isVisualConcept: true,
  },
];
