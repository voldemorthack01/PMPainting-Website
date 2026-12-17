import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { SERVICES, type ServiceFaq } from "@/lib/services";
import { BUSINESS } from "@/lib/business";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ComparisonTable } from "@/components/ComparisonTable";
import { FaqAccordion } from "@/components/FaqAccordion";
import { TrackedLink } from "@/components/TrackedLink";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Painting Services Sydney & Central Coast",
  description:
    "Explore PM Painting's full range of services: residential interior & exterior painting, commercial & strata, roof & deck restoration, colour consultation, and plaster/timber repairs.",
  alternates: { canonical: "/services" },
};

const SERVICES_FAQS: ServiceFaq[] = [
  {
    question: "Can you bundle interior painting, exterior painting, and deck oiling in one quote?",
    answer:
      "Yes. Bundling multiple scopes into a single itemized written quote saves staging time, simplifies access setup, and lets our crew complete everything under one coordinated schedule.",
  },
  {
    question: "Do you bring all drop sheets, primers, ladders, and paints?",
    answer:
      "Yes. Our quotes are all-inclusive unless otherwise stated—covering trade-grade Dulux or Taubmans paints, primers, fillers, masking, equipment, and waste removal.",
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <section className="bg-navy-900 text-white py-14 md:py-20 border-b-4 border-gold-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Services", href: "/services" },
            ]}
          />
          <h1 className="text-4xl md:text-5xl font-extrabold text-white max-w-3xl">
            Our Painting &amp; Decorating Services
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl leading-relaxed">
            Tailored residential, commercial, strata, and protective coating systems
            delivered with meticulous prep from Sydney Metro to the Central Coast.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {SERVICES.map((service, idx) => (
          <article
            key={service.slug}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
          >
            <div
              className={`lg:col-span-5 relative aspect-[4/3] lg:aspect-auto lg:h-full min-h-[260px] bg-slate-100 ${
                idx % 2 === 1 ? "lg:order-2" : ""
              }`}
            >
              <Image
                src={service.heroImage}
                alt={service.heroAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>

            <div className="lg:col-span-7 p-7 sm:p-10 space-y-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-700">
                  {service.eyebrow}
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 mt-1">
                  {service.title}
                </h2>
              </div>

              <p className="text-slate-600 leading-relaxed text-base sm:text-lg">
                {service.summary}
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
                {service.inclusions.slice(0, 4).map((item) => (
                  <li key={item} className="flex items-start gap-2 text-navy-900 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-gold-600 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href={`/services/${service.slug}`}
                  className={buttonVariants({ variant: "default", size: "lg" })}
                >
                  View Full Details &amp; Pricing
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <span className="text-xs font-semibold text-slate-500">
                  {service.warranty}
                </span>
              </div>
            </div>
          </article>
        ))}
      </section>

      <ComparisonTable />
      <FaqAccordion faqs={SERVICES_FAQS} />

      <section className="bg-navy-900 py-16 text-center text-white">
        <div className="max-w-3xl mx-auto px-4 space-y-6">
          <h2 className="text-3xl font-bold text-white">
            Get a Free Fixed-Price Quote Within 24 Hours
          </h2>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <TrackedLink
              href={`tel:${BUSINESS.phoneRaw}`}
              eventName="click_to_call"
              eventParams={{ location: "services_hub_cta" }}
              className={buttonVariants({ variant: "gold", size: "lg" })}
            >
              <Phone className="w-4 h-4" /> Call {BUSINESS.phoneDisplay}
            </TrackedLink>
            <Link
              href="/contact#quote-estimator"
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              Request Online Quote
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
