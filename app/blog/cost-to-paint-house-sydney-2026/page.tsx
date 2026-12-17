import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Calendar, User } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { buildArticleSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "How Much Does It Cost to Paint a House in Sydney? (2026 Guide)",
  description:
    "A transparent 2026 guide to house painting costs in Sydney & the Central Coast — interior, exterior, roof coating, and timber deck price ranges in AUD.",
  alternates: { canonical: "/blog/cost-to-paint-house-sydney-2026" },
};

const COST_FAQS = [
  {
    question: "How much does it cost to paint a 3-bedroom house in Sydney in 2026?",
    answer:
      "A standard 3-bedroom house interior repaint in Sydney typically costs $6,000–$10,500 in 2026 including walls, ceilings, doors, and trims. Exterior repaints generally cost $8,000–$15,000 for single-storey homes.",
  },
  {
    question: "What pushes a Sydney painting quote higher or lower?",
    answer:
      "The biggest drivers are surface preparation needs (peeling paint, plaster cracks, timber rot), ceiling height or stairwells, scaffolding/access requirements, drastic dark-to-light colour changes requiring extra coats, and heritage detailing.",
  },
];

export default function CostToPaintPage() {
  return (
    <div className="bg-white min-h-screen">
      <JsonLd
        data={buildArticleSchema({
          title: "How Much Does It Cost to Paint a House in Sydney? (2026 Guide)",
          description:
            "A transparent 2026 breakdown of interior, exterior, roof, and deck painting costs in Sydney and the Central Coast.",
          slug: "/blog/cost-to-paint-house-sydney-2026",
          datePublished: "2026-01-15",
          dateModified: "2026-12-17",
        })}
      />

      <div className="bg-navy-900 py-14 pb-24 text-white border-b-4 border-gold-400">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Guides", href: "/blog" },
              { name: "2026 Sydney Cost Guide", href: "/blog/cost-to-paint-house-sydney-2026" },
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

      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 pb-12">
        <div className="bg-white rounded-2xl p-7 sm:p-12 shadow-xl border border-slate-200 space-y-8">
          <div className="flex flex-wrap items-center gap-5 text-sm text-slate-500 border-b border-slate-200 pb-6">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-gold-600" /> Jan 15, 2026
            </span>
            <span className="inline-flex items-center gap-1.5">
              <User className="w-4 h-4 text-gold-600" /> PM Painting Team
            </span>
            <span className="px-3 py-1 bg-gold-50 border border-gold-200 text-gold-800 rounded-full font-bold text-xs uppercase tracking-wider">
              2026 Cost Guide
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-navy-900 leading-tight">
            How Much Does It Cost to Paint a House in Sydney? (2026 Guide)
          </h1>

          <div className="space-y-8 text-base sm:text-lg text-slate-600 leading-relaxed">
            <p>
              Price is the #1 question homeowners ask before planning a repaint. Below are
              realistic <strong>2026 market averages in AUD</strong> for licensed, insured
              professional painting across Sydney and the Central Coast—assuming proper
              surface preparation and 2 full coats of Dulux or Taubmans paint.
            </p>

            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left border-collapse text-sm">
                <thead className="bg-navy-900 text-white">
                  <tr>
                    <th className="py-3.5 px-4 font-bold">Project Type</th>
                    <th className="py-3.5 px-4 font-bold">2026 Guide Range</th>
                    <th className="py-3.5 px-4 font-bold">Typical Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {BUSINESS.pricingGuide2026.map((item) => (
                    <tr key={item.label} className="hover:bg-slate-50">
                      <td className="py-3.5 px-4 font-bold text-navy-900">{item.label}</td>
                      <td className="py-3.5 px-4 font-extrabold text-gold-700 whitespace-nowrap">
                        {item.range}
                      </td>
                      <td className="py-3.5 px-4 text-slate-600">{item.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-navy-900 mb-3">
                Why Cheap Quotes Often Cost More
              </h2>
              <p>
                Quotes dramatically below these averages usually skip the steps you can&apos;t
                see once wet paint hides them: washing salt/mould off exteriors, patching cracks,
                sanding flaking layers, using proper stain-blocking primers, and applying two
                full undiluted finish coats. Fixing premature peeling 2–3 years later almost
                always costs more than doing the preparation properly once.
              </p>
            </div>

            <div className="rounded-xl bg-navy-900 text-white p-8 text-center space-y-4">
              <h3 className="text-2xl font-bold text-white">
                Don&apos;t Guess — Get a Fixed Written Quote
              </h3>
              <p className="text-gray-300 text-base">
                Free on-site inspections anywhere from Sydney Metro to the Central Coast.
                Written fixed-price quote within 24 hours.
              </p>
              <Link
                href="/contact#quote-estimator"
                className={buttonVariants({ variant: "gold", size: "lg" })}
              >
                Book Free On-Site Quote <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="text-sm text-slate-600 flex flex-wrap gap-x-6 gap-y-2 justify-center">
              <Link href="/services/residential-painting" className="font-semibold text-navy-900 underline hover:text-gold-600">
                Residential Painting
              </Link>
              <Link href="/services/deck-roof-restoration" className="font-semibold text-navy-900 underline hover:text-gold-600">
                Roof &amp; Deck Coatings
              </Link>
              <Link href="/areas/north-shore" className="font-semibold text-navy-900 underline hover:text-gold-600">
                North Shore Painters
              </Link>
              <Link href="/areas/central-coast" className="font-semibold text-navy-900 underline hover:text-gold-600">
                Central Coast Painters
              </Link>
            </div>
          </div>
        </div>
      </article>

      <FaqAccordion faqs={COST_FAQS} className="bg-slate-50 border-t border-slate-200" />
    </div>
  );
}
