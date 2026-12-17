import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Calendar, User } from "lucide-react";
import { buildArticleSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Commercial vs Residential Painting: Key Differences",
  description:
    "Understand the differences between residential house painting and commercial strata painting in Sydney — coatings, SWMS compliance, access gear & scheduling.",
  alternates: { canonical: "/blog/commercial-vs-residential" },
};

export default function CommercialVsResidentialPage() {
  return (
    <div className="bg-white min-h-screen">
      <JsonLd
        data={buildArticleSchema({
          title: "Commercial vs Residential Painting: What's the Difference?",
          description:
            "Key differences in materials, access equipment, WHS/SWMS compliance, and scheduling.",
          slug: "/blog/commercial-vs-residential",
          datePublished: "2026-01-20",
        })}
      />

      <div className="bg-navy-900 py-14 pb-24 text-white border-b-4 border-gold-400">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Guides", href: "/blog" },
              { name: "Commercial vs Residential", href: "/blog/commercial-vs-residential" },
            ]}
          />
          <Link
            href="/blog"
            className="inline-flex items-center text-gold-300 hover:text-white transition-colors text-sm font-semibold"
          >
            <ArrowLeft className="w-4 h-4 mr-1.5" /> Back to Guides
          </Link>
        </div>
      </div>

      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 pb-16">
        <div className="bg-white rounded-2xl p-7 sm:p-12 shadow-xl border border-slate-200 space-y-8">
          <div className="flex flex-wrap items-center gap-5 text-sm text-slate-500 border-b border-slate-200 pb-6">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-gold-600" /> Jan 20, 2026
            </span>
            <span className="inline-flex items-center gap-1.5">
              <User className="w-4 h-4 text-gold-600" /> PM Painting Team
            </span>
            <span className="px-3 py-1 bg-navy-50 text-navy-900 rounded-full font-bold text-xs uppercase tracking-wider">
              Guide
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-navy-900 leading-tight">
            Commercial vs Residential Painting: What&apos;s the Difference?
          </h1>

          <div className="space-y-7 text-base sm:text-lg text-slate-600 leading-relaxed">
            <p>
              Both require crisp workmanship, yet residential homes and commercial or strata
              properties differ significantly in compliance paperwork, access equipment, paint
              formulations, and scheduling.
            </p>

            <div>
              <h2 className="text-2xl font-bold text-navy-900 mb-3">
                1. Compliance, SWMS &amp; Access
              </h2>
              <p>
                <strong>Commercial &amp; strata sites</strong> require Safe Work Method
                Statements (SWMS), $20M Public Liability Certificates of Currency, resident
                access notices, and often compliant scaffolding or boom lifts.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-navy-900 mb-3">
                2. Coating Selection
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Residential:</strong> Prioritises low-VOC indoor air quality,
                  washability (Dulux Wash&amp;Wear), and refined colour undertones.
                </li>
                <li>
                  <strong>Commercial &amp; Strata:</strong> Adds high-traffic scuff
                  resistance, anti-graffiti barriers, epoxy coatings, and heavy UV masonry
                  membranes.
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-navy-900 mb-3">
                3. Scheduling &amp; Zero Downtime
              </h2>
              <p>
                Homes are typically painted during standard weekday hours. For offices,
                retail stores, and medical clinics, we regularly schedule evening or weekend
                shifts so trading never pauses.
              </p>
            </div>

            <div className="rounded-xl bg-navy-50 border-l-4 border-navy-900 p-6 space-y-3">
              <p className="font-semibold text-navy-900">
                Need a strata tender or after-hours office quote between Sydney CBD and
                Gosford?
              </p>
              <Link
                href="/services/commercial-strata-painting"
                className="inline-flex items-center gap-1.5 font-bold text-gold-700 hover:underline"
              >
                Explore Commercial &amp; Strata Painting <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
