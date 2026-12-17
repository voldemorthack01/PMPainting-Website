import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, CheckCircle2, MapPin, ShieldCheck, Users } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { AREAS } from "@/lib/areas";
import type { ServiceFaq } from "@/lib/services";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ComparisonTable } from "@/components/ComparisonTable";
import { FaqAccordion } from "@/components/FaqAccordion";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About PM Painting | Family-Owned Painters Sydney",
  description:
    "Learn about PM Painting (formerly Sydney Gold Star Group): based in Mount Colah, 10+ years of experience, NSW licensed, $20M insured, and committed to a Gold Star finish.",
  alternates: { canonical: "/about" },
};

const ABOUT_FAQS: ServiceFaq[] = [
  {
    question: "Is PM Painting the same business as Sydney Gold Star Group?",
    answer:
      "Yes. PM Painting evolved from Sydney Gold Star Group to reflect our core painting and decorating focus. Same family leadership, same Mount Colah base, and the same Gold Star prep and finish standards.",
  },
  {
    question: "Do you subcontract your core painting work?",
    answer:
      "No. Our core residential, commercial, and strata painting is carried out by our experienced, personally invested in-house crew so preparation quality and cleanliness never drop.",
  },
  {
    question: "What areas do you cover from Mount Colah?",
    answer:
      "We service all eight regions between Greater Sydney and the Central Coast—including the North Shore, Northern Beaches, Eastern Suburbs, Inner West, Hills District, Western Sydney, Sydney CBD, and Gosford/Terrigal/Wyong.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <section className="bg-navy-900 text-white py-14 md:py-20 border-b-4 border-gold-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "About", href: "/about" },
            ]}
          />
          <h1 className="text-4xl md:text-5xl font-extrabold text-white max-w-3xl">
            Family-Owned Craftsmanship. A Gold Star Finish, Every Time.
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl leading-relaxed">
            Formerly {BUSINESS.formerName}, PM Painting brings over a decade of honest,
            licensed painting and decorating across Sydney and the Central Coast.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl bg-slate-100">
            <Image
              src="/images/optimized/interior-stairwell.webp"
              alt="Clean freshly painted Sydney home interior and stairwell by PM Painting"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-6 space-y-5">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-gold-700 bg-gold-100 px-3.5 py-1.5 rounded-full">
              Our Story
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900">
              Built on Prep, Precision &amp; Respect for Your Home
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed">
              At PM Painting, painting and decorating is more than a trade—it&apos;s a family
              legacy. Founded on honesty, careful workmanship, and pride in every cut-in line,
              we grew from a local father-and-son crew into a trusted team servicing homes,
              strata committees, and businesses from Sydney to the Central Coast.
            </p>
            <p className="text-slate-600 text-lg leading-relaxed">
              We know inviting tradespeople into your home or workplace requires real trust.
              That&apos;s why we protect floors and furniture properly, stick to agreed schedules,
              apply full undiluted Dulux and Taubmans coats, and leave every space spotless.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                { icon: Award, text: "Family Owned & Operated" },
                { icon: Users, text: "No Unvetted Subcontractors" },
                { icon: ShieldCheck, text: `${BUSINESS.publicLiabilityCoverage} Public Liability` },
                { icon: MapPin, text: `Based in ${BUSINESS.baseSuburb}, NSW` },
              ].map((item) => (
                <div
                  key={item.text}
                  className="flex items-center gap-3 rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-sm font-semibold text-navy-900"
                >
                  <item.icon className="w-5 h-5 text-gold-600 flex-shrink-0" />
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Entity / Authority Facts Box for AI Search & Homeowners */}
      <section className="py-14 bg-navy-50/80 border-y border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl md:text-3xl font-bold text-navy-900 text-center">
            PM Painting Credentials at a Glance
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                label: "Business Identity",
                value: `${BUSINESS.legalDisplayName} (formerly ${BUSINESS.formerName})`,
              },
              {
                label: "Licensing",
                value: BUSINESS.nswLicenceNumber
                  ? `NSW Fair Trading Lic. #${BUSINESS.nswLicenceNumber}`
                  : "NSW Fair Trading Licensed Contractor",
              },
              {
                label: "Insurance Coverage",
                value: `${BUSINESS.publicLiabilityCoverage} Public Liability Insurance`,
              },
              {
                label: "Approved Paint Brands",
                value: "Dulux & Taubmans Trade Systems",
              },
              {
                label: "Warranty Protection",
                value: BUSINESS.warrantySummary,
              },
              {
                label: "Quote Standard",
                value: `${BUSINESS.credentials.freeQuotes} — ${BUSINESS.credentials.quoteTurnaround}`,
              },
            ].map((fact) => (
              <div
                key={fact.label}
                className="rounded-xl bg-white border border-slate-200 p-5 shadow-sm"
              >
                <div className="text-xs font-bold uppercase tracking-wider text-gold-700 mb-1">
                  {fact.label}
                </div>
                <div className="font-semibold text-navy-900 text-sm leading-relaxed">
                  {fact.value}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center pt-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-600 mb-3">
              Regions We Service
            </h3>
            <div className="flex flex-wrap justify-center gap-2">
              {AREAS.map((area) => (
                <Link
                  key={area.slug}
                  href={`/areas/${area.slug}`}
                  className="inline-flex items-center gap-1 rounded-full bg-white border border-slate-200 px-3.5 py-1.5 text-xs font-semibold text-navy-900 hover:border-gold-400 hover:bg-gold-50 transition-colors"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-gold-600" />
                  {area.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ComparisonTable />
      <FaqAccordion faqs={ABOUT_FAQS} />

      <section className="py-16 bg-navy-900 text-center text-white">
        <div className="max-w-3xl mx-auto px-4 space-y-5">
          <h2 className="text-3xl font-bold text-white">
            Want to Meet Us on Site?
          </h2>
          <p className="text-gray-300">
            Book a free walk-through quote with zero obligation—we&apos;ll send a detailed
            fixed price within 24 hours.
          </p>
          <Link
            href="/contact#quote-estimator"
            className={buttonVariants({ variant: "gold", size: "lg" })}
          >
            Book Free On-Site Quote <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
