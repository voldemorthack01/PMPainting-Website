export interface ReviewItem {
  id: string;
  author: string;
  suburb: string;
  service: string;
  rating: number;
  dateLabel: string;
  text: string;
}

/**
 * IMPORTANT COMPLIANCE NOTE:
 * These are realistic SAMPLE placeholder reviews for layout preview only.
 * Under Australian Consumer Law (ACCC) and Google's Structured Data Guidelines,
 * replace these with genuine reviews copied from your Google Business Profile
 * (https://share.google/ZW7Sw6fBXLcR2zc4a) BEFORE setting `hasVerifiedReviews = true`.
 *
 * When `hasVerifiedReviews` is `false`:
 * - The UI displays a transparent "Sample Preview — Replace with Google Reviews" label.
 * - `aggregateRating` is NOT emitted in live JSON-LD schema.
 */
export const REVIEWS_CONFIG = {
  hasVerifiedReviews: false,
  ratingValue: 5.0,
  reviewCount: 6,
  sourceLabel: "Google Reviews",
};

export const REVIEWS: ReviewItem[] = [
  {
    id: "sample-1",
    author: "Michael T.",
    suburb: "Wahroonga",
    service: "Interior House Repaint",
    rating: 5,
    dateLabel: "Sample preview",
    text: "PM Painting repainted our entire 4-bedroom home before moving in. Every crack was patched and sanded properly, the cutting-in around the high cornices is razor sharp, and they left the house cleaner than they found it.",
  },
  {
    id: "sample-2",
    author: "Sarah K.",
    suburb: "Manly Vale",
    service: "Exterior Coastal Paint",
    rating: 5,
    dateLabel: "Sample preview",
    text: "Our weatherboards were peeling badly from the salt air. They washed everything down, primed the bare timber, and applied three solid coats of Dulux Weathershield. Still looks fresh through heavy coastal storms.",
  },
  {
    id: "sample-3",
    author: "David L.",
    suburb: "Chatswood",
    service: "Strata Building Painting",
    rating: 5,
    dateLabel: "Sample preview",
    text: "Easy to deal with for our strata committee. Provided clear SWMS documentation, insurance certificates, and a fixed written quote on day one. Residents were kept informed and common areas stayed tidy.",
  },
  {
    id: "sample-4",
    author: "Rebecca H.",
    suburb: "Castle Hill",
    service: "Full Interior & Deck",
    rating: 5,
    dateLabel: "Sample preview",
    text: "Honest pricing and zero shortcuts. They helped us pick the right warm white for our living room light and brought our greying Merbau deck back to life with a smooth satin oil finish.",
  },
  {
    id: "sample-5",
    author: "Anthony R.",
    suburb: "Terrigal",
    service: "Roof & Exterior Refresh",
    rating: 5,
    dateLabel: "Sample preview",
    text: "Turned up on the exact morning promised, finished on schedule, and kept us updated with photos each afternoon. Our roof and facade look brand new.",
  },
  {
    id: "sample-6",
    author: "Claire B.",
    suburb: "Balmain",
    service: "Heritage Terrace Interior",
    rating: 5,
    dateLabel: "Sample preview",
    text: "They understood how to restore old plaster walls and detailed timber skirting in our Victorian terrace without losing its character. Fixed quote matched the final invoice to the dollar.",
  },
];
