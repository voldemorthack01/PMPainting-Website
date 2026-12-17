import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Calendar, User } from "lucide-react";
import { buildArticleSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Welcome to PM Painting | Formerly Sydney Gold Star Group",
  description:
    "Sydney Gold Star Group is now PM Painting — same Mount Colah family team delivering licensed residential, commercial & strata painting from Sydney to the Central Coast.",
  alternates: { canonical: "/blog/welcome-to-pm-painting" },
};

export default function WelcomePostPage() {
  return (
    <div className="bg-white min-h-screen">
      <JsonLd
        data={buildArticleSchema({
          title: "Welcome to PM Painting (Formerly Sydney Gold Star Group)",
          description:
            "Sydney Gold Star Group rebrands to PM Painting while continuing to service Sydney to the Central Coast from Mount Colah.",
          slug: "/blog/welcome-to-pm-painting",
          datePublished: "2026-01-28",
        })}
      />

      <div className="bg-navy-900 py-14 pb-24 text-white border-b-4 border-gold-400">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Guides", href: "/blog" },
              { name: "Welcome to PM Painting", href: "/blog/welcome-to-pm-painting" },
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
              <Calendar className="w-4 h-4 text-gold-600" /> Jan 28, 2026
            </span>
            <span className="inline-flex items-center gap-1.5">
              <User className="w-4 h-4 text-gold-600" /> PM Painting Team
            </span>
            <span className="px-3 py-1 bg-gold-50 border border-gold-200 text-gold-800 rounded-full font-bold text-xs uppercase tracking-wider">
              Announcement
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-navy-900 leading-tight">
            Welcome to PM Painting — Same Gold Star Quality, Focused Name
          </h1>

          <div className="space-y-6 text-base sm:text-lg text-slate-600 leading-relaxed">
            <p>
              For years, local homeowners, strata managers, and businesses knew us as{" "}
              <strong>Sydney Gold Star Group</strong>. Today, we operate under{" "}
              <strong>PM Painting</strong>—a clearer name reflecting our dedicated painting,
              decorating, and protective coatings craft.
            </p>
            <p>
              Based in <strong>Mount Colah (NSW 2079)</strong>, the same family leadership,
              standards, and contact email (<code>info@sydneygs.com</code>) continue serving
              every suburb from Greater Sydney to the Central Coast.
            </p>

            <ul className="list-disc pl-6 space-y-2">
              <li>
                <Link href="/services/residential-painting" className="font-semibold text-navy-900 underline hover:text-gold-600">
                  Residential Interior &amp; Exterior Repaints
                </Link>
              </li>
              <li>
                <Link href="/services/commercial-strata-painting" className="font-semibold text-navy-900 underline hover:text-gold-600">
                  Commercial &amp; Strata Painting
                </Link>
              </li>
              <li>
                <Link href="/services/deck-roof-restoration" className="font-semibold text-navy-900 underline hover:text-gold-600">
                  Roof &amp; Deck Protective Coatings
                </Link>
              </li>
              <li>
                <Link href="/services/colour-consultation" className="font-semibold text-navy-900 underline hover:text-gold-600">
                  Colour Consultation
                </Link>
              </li>
            </ul>

            <div className="pt-2">
              <Link
                href="/contact#quote-estimator"
                className={buttonVariants({ variant: "gold", size: "lg" })}
              >
                Get a Free Quote <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
