import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Calendar, User } from "lucide-react";
import { buildArticleSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Benefits of Premium Paint for Australian Weather",
  description:
    "Why investing in Dulux Weathershield & Taubmans trade coatings protects Sydney & Central Coast homes against UV radiation, storms, and salt air.",
  alternates: { canonical: "/blog/benefits-of-premium-paint" },
};

export default function PremiumPaintBenefitsPage() {
  return (
    <div className="bg-white min-h-screen">
      <JsonLd
        data={buildArticleSchema({
          title: "The Benefits of Premium Paint for Australian Weather",
          description:
            "Why investing in UV-resistant trade coatings is crucial for Sydney and Central Coast homes.",
          slug: "/blog/benefits-of-premium-paint",
          datePublished: "2026-01-10",
        })}
      />

      <div className="bg-navy-900 py-14 pb-24 text-white border-b-4 border-gold-400">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Guides", href: "/blog" },
              { name: "Premium Paint Benefits", href: "/blog/benefits-of-premium-paint" },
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
              <Calendar className="w-4 h-4 text-gold-600" /> Jan 10, 2026
            </span>
            <span className="inline-flex items-center gap-1.5">
              <User className="w-4 h-4 text-gold-600" /> PM Painting Team
            </span>
            <span className="px-3 py-1 bg-navy-50 text-navy-900 rounded-full font-bold text-xs uppercase tracking-wider">
              Materials
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-navy-900 leading-tight">
            The Benefits of Premium Paint for Australian Weather
          </h1>

          <div className="space-y-7 text-base sm:text-lg text-slate-600 leading-relaxed">
            <p>
              Australia&apos;s UV index breaks down budget exterior coatings inside 2–3 summers,
              leading to chalking, fading, hairline cracking, and damp timber underneath.
              Because labour makes up roughly 70–80% of any painting job, cutting corners on
              paint quality is almost always a false economy.
            </p>

            <div>
              <h2 className="text-2xl font-bold text-navy-900 mb-3">
                1. UV Flex Technology &amp; Salt-Air Resistance
              </h2>
              <p>
                Premium exterior membranes such as <strong>Dulux Weathershield</strong> and{" "}
                <strong>Taubmans All Weather</strong> flex subtly as walls expand in hot
                afternoons and contract overnight—helping prevent micro-cracks that let
                coastal rain and salt spray penetrate render or weatherboards.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-navy-900 mb-3">
                2. True Washability Indoors
              </h2>
              <p>
                Low-VOC trade systems like <strong>Dulux Wash&amp;Wear</strong> cure into a
                tough, scuff-resistant surface so fingerprints and marks wipe off cleanly
                without burnishing shiny patches or pulling pigment off the wall.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-navy-900 mb-3">
                3. Lower Lifetime Cost
              </h2>
              <p>
                Spending a modest premium per tin routinely adds 4–6 extra years before your
                next repaint—halving the real annual cost across a decade of ownership.
              </p>
            </div>

            <div className="rounded-xl bg-gold-50 border border-gold-200 p-6 space-y-2">
              <p className="font-bold text-navy-900">
                Every PM Painting quote specifies exact Dulux or Taubmans trade products.
              </p>
              <div className="flex flex-wrap gap-4 text-sm font-bold">
                <Link href="/services/residential-painting" className="text-gold-800 underline">
                  Residential Painting
                </Link>
                <Link href="/services/deck-roof-restoration" className="text-gold-800 underline">
                  Roof &amp; Deck Coatings
                </Link>
                <Link href="/areas/northern-beaches" className="text-gold-800 underline">
                  Coastal Painting (Northern Beaches)
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
