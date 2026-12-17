import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, MapPin, Phone, ShieldCheck } from "lucide-react";
import { AREAS, getAreaBySlug } from "@/lib/areas";
import { BUSINESS } from "@/lib/business";
import { buildAreaServiceSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { QuoteWizard } from "@/components/QuoteWizard";
import { TrackedLink } from "@/components/TrackedLink";
import { buttonVariants } from "@/components/ui/button";

export function generateStaticParams() {
  return AREAS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const area = getAreaBySlug(slug);
  if (!area) return {};

  return {
    title: area.metaTitle,
    description: area.metaDescription,
    alternates: { canonical: `/areas/${area.slug}` },
    openGraph: {
      title: `${area.metaTitle} | ${BUSINESS.name}`,
      description: area.metaDescription,
      url: `${BUSINESS.siteUrl}/areas/${area.slug}`,
      images: [{ url: area.heroImage, alt: area.heroAlt }],
    },
  };
}

export default async function AreaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = getAreaBySlug(slug);
  if (!area) notFound();

  const otherAreas = AREAS.filter((a) => a.slug !== area.slug);

  return (
    <div className="bg-white min-h-screen">
      <JsonLd data={buildAreaServiceSchema(area)} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-900 text-white py-14 md:py-20 border-b-4 border-gold-400">
        <Image
          src={area.heroImage}
          alt={area.heroAlt}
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
              { name: "Service Areas", href: "/areas" },
              { name: area.name, href: `/areas/${area.slug}` },
            ]}
          />
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-400/15 border border-gold-400/40 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-gold-300">
              <MapPin className="w-3.5 h-3.5" /> Local NSW Team
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight">
              {area.heroTitle}
            </h1>
            <p className="text-lg sm:text-xl text-gray-200 leading-relaxed">
              {area.heroSubtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href="#quote-estimator"
                className={buttonVariants({ variant: "gold", size: "xl" })}
              >
                Free {area.name} Quote
                <ArrowRight className="w-4 h-4" />
              </a>
              <TrackedLink
                href={`tel:${BUSINESS.phoneRaw}`}
                eventName="click_to_call"
                eventParams={{ location: `area_${area.slug}` }}
                className={buttonVariants({ variant: "outline", size: "xl" })}
              >
                <Phone className="w-5 h-5" />
                {BUSINESS.phoneDisplay}
              </TrackedLink>
            </div>
          </div>
        </div>
      </section>

      {/* Local Context + Quote Wizard */}
      <section className="py-16 md:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-10">
            {/* Local Profile Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                <div className="text-xs font-bold uppercase tracking-wider text-gold-700 mb-1">
                  Local Climate Conditions
                </div>
                <p className="text-sm font-semibold text-navy-900 leading-relaxed">
                  {area.climateProfile}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                <div className="text-xs font-bold uppercase tracking-wider text-gold-700 mb-1">
                  Common Property Styles
                </div>
                <p className="text-sm font-semibold text-navy-900 leading-relaxed">
                  {area.housingStyle}
                </p>
              </div>
            </div>

            {/* Unique Local Insights */}
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-navy-900">
                Why Local Prep Matters in {area.name}
              </h2>
              {area.localInsights.map((insight) => (
                <div
                  key={insight.heading}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-2"
                >
                  <h3 className="text-xl font-bold text-navy-900 flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-gold-600 flex-shrink-0" />
                    {insight.heading}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">{insight.body}</p>
                </div>
              ))}
            </div>

            {/* Recommended Services */}
            <div>
              <h2 className="text-2xl font-bold text-navy-900 mb-4">
                Popular Services in {area.name}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {area.recommendedServices.map((svc) => (
                  <Link
                    key={svc.href}
                    href={svc.href}
                    className="group rounded-xl border border-slate-200 bg-navy-50/50 p-5 hover:border-gold-400 hover:bg-white transition-all"
                  >
                    <h3 className="font-bold text-navy-900 group-hover:text-gold-600 mb-1.5">
                      {svc.label}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed mb-3">
                      {svc.reason}
                    </p>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-navy-900">
                      Details <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Suburbs Covered */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h2 className="text-xl font-bold text-navy-900 mb-3">
                Suburbs We Service in {area.name}
              </h2>
              <div className="flex flex-wrap gap-2">
                {area.suburbs.map((suburb) => (
                  <span
                    key={suburb}
                    className="rounded-full bg-white border border-slate-200 px-3.5 py-1.5 text-sm font-medium text-navy-900"
                  >
                    {suburb}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <QuoteWizard
              variant="page"
              source={`area-${area.slug}`}
              defaultSuburb={area.suburbs[0]}
            />
          </div>
        </div>
      </section>

      <FaqAccordion
        title={`${area.name} Painting FAQs`}
        faqs={area.faqs}
        className="bg-slate-50 border-t border-slate-200"
      />

      {/* Nearby / Other Regions */}
      <section className="py-12 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-navy-900 mb-4">
            Other NSW Regions We Service
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {otherAreas.map((other) => (
              <Link
                key={other.slug}
                href={`/areas/${other.slug}`}
                className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-navy-900 hover:border-gold-400 hover:bg-gold-50 transition-colors"
              >
                {other.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
