"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, Star } from "lucide-react";
import { REVIEWS, REVIEWS_CONFIG } from "@/lib/reviews";
import { BUSINESS } from "@/lib/business";
import { trackEvent } from "@/lib/tracking";

export function ReviewsCarousel() {
  const [startIndex, setStartIndex] = useState(0);
  const visibleDesktop = 3;
  const maxStart = Math.max(0, REVIEWS.length - visibleDesktop);

  const prev = () => setStartIndex((i) => (i <= 0 ? maxStart : i - 1));
  const next = () => setStartIndex((i) => (i >= maxStart ? 0 : i + 1));

  const visibleReviews = [
    REVIEWS[startIndex],
    REVIEWS[(startIndex + 1) % REVIEWS.length],
    REVIEWS[(startIndex + 2) % REVIEWS.length],
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-1.5 mb-3">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 fill-gold-400 text-gold-400"
                  aria-hidden="true"
                />
              ))}
              <span className="ml-2 text-sm font-bold text-navy-900">
                {REVIEWS_CONFIG.hasVerifiedReviews
                  ? `${REVIEWS_CONFIG.ratingValue.toFixed(1)} on Google (${REVIEWS_CONFIG.reviewCount} reviews)`
                  : "Client Feedback Preview"}
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900">
              Trusted Across Sydney &amp; the Central Coast
            </h2>
            {!REVIEWS_CONFIG.hasVerifiedReviews && (
              <p className="mt-2 text-xs text-amber-800 bg-amber-50 border border-amber-200 inline-block px-3 py-1 rounded-md">
                Sample preview copy — replace with live reviews from your Google Business Profile in{" "}
                <code className="font-mono">lib/reviews.ts</code> before publishing.
              </p>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous reviews"
              className="h-11 w-11 rounded-full border border-slate-300 flex items-center justify-center text-navy-900 hover:bg-navy-900 hover:text-white hover:border-navy-900 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next reviews"
              className="h-11 w-11 rounded-full border border-slate-300 flex items-center justify-center text-navy-900 hover:bg-navy-900 hover:text-white hover:border-navy-900 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <a
              href={BUSINESS.googleBusinessProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("click_google_reviews")}
              className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800 transition-colors"
            >
              Read Google Reviews
              <ExternalLink className="w-4 h-4 text-gold-400" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visibleReviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50/60 p-7 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                  {[...Array(review.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-gold-400 text-gold-400"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <span className="text-xs font-medium text-slate-500">
                  {review.dateLabel}
                </span>
              </div>

              <blockquote className="text-slate-700 leading-relaxed flex-grow mb-6">
                &ldquo;{review.text}&rdquo;
              </blockquote>

              <div className="border-t border-slate-200 pt-4 flex items-center justify-between gap-2">
                <div>
                  <div className="font-bold text-navy-900">{review.author}</div>
                  <div className="text-xs text-slate-500">
                    {review.suburb}, NSW
                  </div>
                </div>
                <span className="text-xs font-semibold text-navy-800 bg-navy-100/70 px-2.5 py-1 rounded-full">
                  {review.service}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
