import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { SERVICES, getServiceBySlug } from "@/lib/services";
import { AREAS } from "@/lib/areas";
import { BUSINESS } from "@/lib/business";
import { buildServiceSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { QuoteWizard } from "@/components/QuoteWizard";
import { TrackedLink } from "@/components/TrackedLink";
import { buttonVariants } from "@/components/ui/button";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.metaTitle} | ${BUSINESS.name}`,
      description: service.metaDescription,
      url: `${BUSINESS.siteUrl}/services/${service.slug}`,
      images: [{ url: service.heroImage, alt: service.heroAlt }],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const relatedServices = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <div className="bg-white min-h-screen">
      <JsonLd data={buildServiceSchema(service)} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-900 text-white py-14 md:py-20 border-b-4 border-gold-400">
        <Image
          src={service.heroImage}
          alt={service.heroAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/90 to-navy-900/65" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Services", href: "/services" },
              { name: service.shortTitle, href: `/services/${service.slug}` },
            ]}
          />

          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-gold-400/15 border border-gold-400/40 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-gold-300">
              <Sparkles className="w-3.5 h-3.5" />
              {service.eyebrow}
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight">
              {service.title}
            </h1>
            <p className="text-lg sm:text-xl text-gray-200 leading-relaxed">
              {service.summary}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href="#quote-estimator"
                className={buttonVariants({ variant: "gold", size: "xl" })}
              >
                Get a Free Fixed Quote
                <ArrowRight className="w-4 h-4" />
              </a>
              <TrackedLink
                href={`tel:${BUSINESS.phoneRaw}`}
                eventName="click_to_call"
                eventParams={{ location: `service_${service.slug}` }}
                className={buttonVariants({ variant: "outline", size: "xl" })}
              >
                <Phone className="w-5 h-5" />
                {BUSINESS.phoneDisplay}
              </TrackedLink>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Quote Sidebar */}
      <section className="py-16 md:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-12">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold text-navy-900">
                What to Expect With PM Painting
              </h2>
              {service.overviewParagraphs.map((p) => (
                <p key={p.slice(0, 24)} className="text-slate-600 text-lg leading-relaxed">
                  {p}
                </p>
              ))}
            </div>

            <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden shadow-lg bg-slate-100">
              <Image
                src={service.secondaryImage}
                alt={service.secondaryAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>

            {/* Inclusions */}
            <div>
              <h2 className="text-2xl font-bold text-navy-900 mb-5">
                What&apos;s Included in Our Gold Star Scope
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {service.inclusions.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm font-medium text-navy-900"
                  >
                    <CheckCircle2 className="w-5 h-5 text-gold-600 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Ideal For & Coatings */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-slate-200 p-6 space-y-3">
                <h3 className="text-lg font-bold text-navy-900">Ideal For</h3>
                <ul className="space-y-2 text-sm text-slate-600">
                  {service.idealFor.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-gold-600 font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-navy-50/50 p-6 space-y-3">
                <h3 className="text-lg font-bold text-navy-900">
                  Approved Coatings &amp; Systems
                </h3>
                <ul className="space-y-2 text-sm text-navy-900 font-medium">
                  {service.coatingsUsed.map((c) => (
                    <li key={c} className="flex items-start gap-2">
                      <ShieldCheck className="w-4 h-4 text-gold-600 flex-shrink-0 mt-0.5" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Price Guide */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-navy-900 mb-2">
                2026 Indicative Pricing (Sydney &amp; Central Coast)
              </h2>
              <p className="text-sm text-slate-600 mb-5">
                Transparent guide ranges in AUD. Final pricing confirmed in writing after
                a free on-site inspection.
              </p>
              <div className="divide-y divide-slate-200">
                {service.priceGuide.map((row) => (
                  <div
                    key={row.label}
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 py-3.5"
                  >
                    <div>
                      <div className="font-bold text-navy-900">{row.label}</div>
                      <div className="text-xs text-slate-500">{row.detail}</div>
                    </div>
                    <span className="font-extrabold text-gold-700 text-base whitespace-nowrap">
                      {row.range}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-navy-900">
                <div className="flex items-center gap-2 rounded-lg bg-white border border-slate-200 p-3 font-medium">
                  <Clock className="w-4 h-4 text-gold-600 flex-shrink-0" />
                  <span>{service.timeline}</span>
                </div>
                <div className="flex items-center gap-2 rounded-lg bg-white border border-slate-200 p-3 font-medium">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>{service.warranty}</span>
                </div>
              </div>
            </div>

            {/* Areas Links */}
            <div>
              <h2 className="text-2xl font-bold text-navy-900 mb-4">
                Regions We Service for {service.shortTitle}
              </h2>
              <div className="flex flex-wrap gap-2">
                {AREAS.map((area) => (
                  <Link
                    key={area.slug}
                    href={`/areas/${area.slug}`}
                    className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-navy-900 hover:border-gold-400 hover:bg-gold-50 transition-colors"
                  >
                    {area.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sticky Quote Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <QuoteWizard
              variant="page"
              source={`service-${service.slug}`}
              defaultScope={
                service.slug === "deck-roof-restoration" ? "Roof / Deck" : ""
              }
            />
            <div className="rounded-xl border border-slate-200 bg-navy-50/70 p-5 text-sm text-navy-900">
              <div className="font-bold mb-1">Prefer to speak with a painter?</div>
              <p className="text-slate-600 mb-3">
                Call directly for straight answers on prep, timing, or strata paperwork.
              </p>
              <TrackedLink
                href={`tel:${BUSINESS.phoneRaw}`}
                eventName="click_to_call"
                eventParams={{ location: `service_sidebar_${service.slug}` }}
                className="inline-flex items-center gap-2 font-extrabold text-navy-900 hover:text-gold-600"
              >
                <Phone className="w-4 h-4 text-gold-600" />
                {BUSINESS.phoneDisplay}
              </TrackedLink>
            </div>
          </div>
        </div>
      </section>

      {/* Service FAQs */}
      <FaqAccordion
        title={`${service.shortTitle} FAQs`}
        faqs={service.faqs}
        className="bg-slate-50 border-t border-slate-200"
      />

      {/* Related Services */}
      <section className="py-14 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-navy-900 mb-6">
            Related Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedServices.map((rel) => (
              <Link
                key={rel.slug}
                href={`/services/${rel.slug}`}
                className="group rounded-xl border border-slate-200 p-6 hover:border-gold-400 hover:shadow-md transition-all"
              >
                <h3 className="font-bold text-navy-900 group-hover:text-gold-600 mb-2">
                  {rel.shortTitle}
                </h3>
                <p className="text-sm text-slate-600 mb-3 line-clamp-2">
                  {rel.summary}
                </p>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-navy-900">
                  Learn More <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
