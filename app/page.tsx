import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  Droplets,
  Hammer,
  MapPin,
  MessageCircle,
  MessageSquareText,
  Paintbrush,
  Palette,
  Phone,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import { BUSINESS, TRUST_BADGES } from "@/lib/business";
import { SERVICES, type ServiceFaq } from "@/lib/services";
import { AREAS } from "@/lib/areas";
import { QuoteWizard } from "@/components/QuoteWizard";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { ComparisonTable } from "@/components/ComparisonTable";
import { ReviewsCarousel } from "@/components/ReviewsCarousel";
import { FaqAccordion } from "@/components/FaqAccordion";
import { TrackedLink } from "@/components/TrackedLink";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: {
    absolute: "Painters Sydney & Central Coast | Licensed & Insured | PM Painting",
  },
  description:
    "Looking for reliable painters in Sydney or the Central Coast? PM Painting delivers residential, commercial, strata, roof & deck painting with Dulux/Taubmans finishes and fixed written quotes.",
  alternates: { canonical: "/" },
};

const SERVICE_ICONS = [Paintbrush, Building2, Droplets, Palette, Wrench];

const HOME_FAQS: ServiceFaq[] = [
  {
    question: "How much does it cost to paint a 3-bedroom house in Sydney in 2026?",
    answer:
      "In 2026, a full interior repaint for a standard 3-bedroom Sydney house typically costs between $6,000 and $10,500 (walls, ceilings, doors, and trims). Exterior painting averages $8,000–$15,000 for single-storey homes and $12,500–$26,000+ for double-storey properties, depending on access, scaffolding, and timber or plaster repairs.",
  },
  {
    question: "How long does exterior paint last in Sydney's coastal climate?",
    answer:
      "With proper washing, priming, and two full coats of UV-resistant acrylic such as Dulux Weathershield, exterior paint lasts around 6–9 years on salt-exposed homes (Northern Beaches, Eastern Suburbs, Central Coast) and 8–12 years inland (North Shore, Hills District, Western Sydney).",
  },
  {
    question: "Do you handle strata body corporate compliance and SWMS?",
    answer:
      "Yes. Every commercial and strata project includes site-specific Safe Work Method Statements (SWMS), our $20M Public Liability Insurance Certificate of Currency, resident access notices, and itemized quotes formatted for strata committee and AGM approval.",
  },
  {
    question: "Which paint brands do you use — Dulux or Taubmans?",
    answer:
      "We exclusively use trade-grade Dulux (Wash&Wear, Weathershield, Aquanamel, AcraTex) and Taubmans (Endure, All Weather) coating systems—matched to each substrate for washability, UV resistance, mould protection, and low-VOC indoor air quality.",
  },
  {
    question: "Do you offer free quotes across both Sydney and the Central Coast?",
    answer:
      "Yes. Based in Mount Colah on the Upper North Shore, we provide free on-site inspections and fixed-price written quotes within 24 hours across Sydney Metro, North Shore, Northern Beaches, Eastern Suburbs, Inner West, Western Sydney, Hills District, and the Central Coast (Gosford, Terrigal, Woy Woy & Wyong).",
  },
  {
    question: "What warranty do you provide on your painting work?",
    answer:
      "All residential and commercial painting by PM Painting is backed by our 5-Year Workmanship Guarantee alongside manufacturer coating warranties—and up to 10-year manufacturer warranties on eligible roof restoration membrane systems.",
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col bg-white">
      {/* 1. ABOVE-THE-FOLD HERO WITH INTERACTIVE 3-STEP QUOTE WIZARD */}
      <section className="relative overflow-hidden bg-navy-900 border-b-8 border-gold-400">
        <Image
          src="/images/optimized/hero-roller.webp"
          alt="Professional Sydney painter applying smooth protective paint coating with a roller"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-30"
        />
        <div
          className="absolute inset-0 bg-gradient-to-br from-navy-950/95 via-navy-900/90 to-navy-800/80"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy & CTAs */}
            <div className="lg:col-span-7 text-white space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-400/10 px-4 py-1.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-gold-300">
                <Award className="w-4 h-4 text-gold-400" aria-hidden="true" />
                <span>Sydney to Central Coast • {BUSINESS.yearsExperience} Years Experience</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.08] tracking-tight">
                Painters &amp; Decorators Who Deliver a{" "}
                <span className="text-gold-400">Gold Star Finish.</span>
              </h1>

              <p className="text-lg sm:text-xl text-gray-200 max-w-2xl leading-relaxed">
                Licensed, $20M insured residential, commercial &amp; strata painting across
                Sydney and the Central Coast. Meticulous prep, 2–3 coats of Dulux or Taubmans,
                and a spotless handover—backed by fixed written quotes.
              </p>

              {/* Trust Badges */}
              <div className="flex flex-wrap gap-2.5 pt-1">
                {TRUST_BADGES.map((badge) => (
                  <span
                    key={badge.id}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 border border-white/15 px-3 py-1.5 text-xs sm:text-sm font-semibold text-gray-100 backdrop-blur-sm"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-gold-400 flex-shrink-0"
                      aria-hidden="true"
                    />
                    {badge.label}
                  </span>
                ))}
              </div>

              {/* Action Row */}
              <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-2">
                <TrackedLink
                  href={`tel:${BUSINESS.phoneRaw}`}
                  eventName="click_to_call"
                  eventParams={{ location: "hero" }}
                  className={buttonVariants({ variant: "gold", size: "xl" })}
                >
                  <Phone className="w-5 h-5" aria-hidden="true" />
                  Call {BUSINESS.phoneDisplay}
                </TrackedLink>
                <TrackedLink
                  href={BUSINESS.whatsappUrl}
                  eventName="click_whatsapp"
                  eventParams={{ location: "hero" }}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({ variant: "outline", size: "xl" })}
                >
                  <MessageCircle className="w-5 h-5 text-emerald-400" aria-hidden="true" />
                  WhatsApp Quote
                </TrackedLink>
              </div>
              <p className="text-xs text-gray-300">
                Or{" "}
                <TrackedLink
                  href={BUSINESS.smsHref}
                  eventName="click_sms"
                  eventParams={{ location: "hero" }}
                  className="underline text-gold-300 hover:text-white font-semibold"
                >
                  send an SMS
                </TrackedLink>{" "}
                with photos for a quick ballpark estimate.
              </p>
            </div>

            {/* Right Interactive 3-Step Quote Estimator */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <QuoteWizard variant="hero" source="hero-quote-wizard" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. CREDENTIALS / KEY STATS STRIP */}
      <section
        aria-label="Key business credentials"
        className="bg-navy-50 border-b border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {[
              { value: "10+ Yrs", label: "Sydney & NSW Experience" },
              { value: "$20M", label: "Public Liability Insured" },
              { value: "24 Hrs", label: "Fixed Written Quote Turnaround" },
              { value: "5-Year", label: "Workmanship Guarantee" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl sm:text-3xl font-extrabold text-navy-900">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm font-medium text-slate-600 mt-0.5">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CORE SERVICES GRID */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-gold-700 bg-gold-100 px-3.5 py-1.5 rounded-full mb-3">
              Complete Painting Solutions
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
              Residential, Commercial, Strata &amp; Protective Coatings
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed">
              Every trade discipline under one roof—so your prep, repairs, finishes, and
              clean-up stay consistent from first sand to final coat.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {SERVICES.map((service, idx) => {
              const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="group relative flex flex-col rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all"
                >
                  <div className="relative aspect-[16/10] w-full bg-slate-100 overflow-hidden">
                    <Image
                      src={service.heroImage}
                      alt={service.heroAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-4 flex items-center gap-2 text-white">
                      <div className="h-9 w-9 rounded-lg bg-gold-400 text-navy-900 flex items-center justify-center shadow">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-bold uppercase tracking-wider text-gold-200">
                        {service.eyebrow}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-xl font-bold text-navy-900 group-hover:text-gold-600 transition-colors mb-2">
                      {service.shortTitle}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed flex-grow mb-5">
                      {service.summary}
                    </p>
                    <div className="inline-flex items-center gap-1.5 text-sm font-bold text-navy-900 group-hover:text-gold-600 group-hover:gap-2.5 transition-all">
                      Explore Service <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </Link>
              );
            })}

            {/* View all / Quote card to balance 3x2 grid cleanly */}
            <div className="flex flex-col justify-between rounded-2xl bg-navy-900 text-white p-8 border border-navy-800 shadow-md">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold-400 mb-3">
                  <Sparkles className="w-4 h-4" /> Free On-Site Quote
                </span>
                <h3 className="text-2xl font-bold text-white mb-3">
                  Not sure which coating or scope you need?
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-6">
                  We inspect your surfaces in person across Sydney or the Central Coast,
                  flag any hidden prep needs, and send a clear fixed-price written quote
                  within 24 hours.
                </p>
              </div>
              <div className="space-y-2.5">
                <Link
                  href="/contact#quote-estimator"
                  className={buttonVariants({
                    variant: "gold",
                    size: "lg",
                    className: "w-full",
                  })}
                >
                  Request Free Quote
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/blog/cost-to-paint-house-sydney-2026"
                  className="block text-center text-xs font-semibold text-gold-300 hover:text-white pt-1"
                >
                  View 2026 Sydney Painting Cost Guide →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 3-STEP GOLD STAR PROCESS + INTERACTIVE BEFORE/AFTER */}
      <section className="py-16 md:py-24 bg-slate-50 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-gold-700 bg-gold-100 px-3.5 py-1.5 rounded-full">
                Why Our Finishes Last
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-navy-900">
                The 3-Step &ldquo;Gold Star&rdquo; Process
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                Paint is only as good as the preparation underneath it. Every PM Painting
                job follows three disciplined stages to meet Master Painters quality standards.
              </p>

              <div className="space-y-6 pt-2">
                {BUSINESS.processSteps.map((item, i) => {
                  const icons = [Hammer, Paintbrush, Sparkles];
                  const Icon = icons[i];
                  return (
                    <div key={item.step} className="flex gap-5">
                      <div className="flex-shrink-0 h-12 w-12 rounded-xl bg-navy-900 text-gold-400 font-extrabold text-sm flex items-center justify-center shadow">
                        {item.step}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-navy-900 flex items-center gap-2 mb-1">
                          <Icon className="w-5 h-5 text-gold-600" aria-hidden="true" />
                          {item.title}
                        </h3>
                        <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2">
                <Link
                  href="/gallery"
                  className={buttonVariants({ variant: "navyOutline", size: "lg" })}
                >
                  View Full Project Gallery
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <BeforeAfterSlider />
            </div>
          </div>
        </div>
      </section>

      {/* 5. COMPARISON TABLE */}
      <ComparisonTable />

      {/* 6. REVIEWS CAROUSEL */}
      <ReviewsCarousel />

      {/* 7. SERVICE AREAS HUB (Local SEO + Internal Linking) */}
      <section className="py-16 md:py-24 bg-navy-900 text-white bg-subtle-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-gold-300 mb-3">
              <MapPin className="w-4 h-4" /> Local Coverage Across NSW
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Servicing Sydney Metro to the Central Coast
            </h2>
            <p className="text-gray-300 text-lg">
              Based in {BUSINESS.baseSuburb}, our crews travel daily across all eight Greater
              Sydney and Central Coast regions with zero call-out fee for quotes.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {AREAS.map((area) => (
              <Link
                key={area.slug}
                href={`/areas/${area.slug}`}
                className="group rounded-xl border border-navy-700 bg-navy-800/90 p-5 hover:border-gold-400 hover:bg-navy-800 transition-all"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 className="text-lg font-bold text-white group-hover:text-gold-300 transition-colors">
                    {area.name}
                  </h3>
                  <ArrowRight className="w-4 h-4 text-gold-400 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                </div>
                <p className="text-xs text-gray-300 leading-relaxed line-clamp-2">
                  {area.suburbs.slice(0, 5).join(", ")} &amp; more
                </p>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/areas"
              className="inline-flex items-center gap-2 text-sm font-bold text-gold-300 hover:text-white transition-colors"
            >
              Browse All Regions &amp; Suburbs <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. GEO ENTITY SUMMARY + 2026 PRICING SNAPSHOT */}
      <section className="py-16 md:py-20 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy-800 bg-navy-50 px-3 py-1 rounded-full">
                <ShieldCheck className="w-4 h-4 text-gold-600" />
                Verified Business Facts
              </span>
              <h2 className="text-3xl font-bold text-navy-900">
                About PM Painting (Sydney &amp; Central Coast)
              </h2>
              <p className="text-slate-600 leading-relaxed">
                <strong>PM Painting</strong> (formerly trading as{" "}
                <strong>{BUSINESS.formerName}</strong>) is a family-owned painting and
                decorating contractor operating from{" "}
                <strong>
                  {BUSINESS.baseSuburb}, NSW {BUSINESS.basePostcode}
                </strong>
                . With over a decade of hands-on experience across Australian homes, strata
                complexes, and commercial tenancies, we deliver durable finishes tailored to
                Sydney&apos;s coastal salt air, bushland humidity, and western summer heat.
              </p>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-sm">
                <div className="rounded-xl bg-slate-50 p-4 border border-slate-200">
                  <dt className="text-xs font-bold uppercase text-slate-500">Licence &amp; Insurance</dt>
                  <dd className="font-semibold text-navy-900 mt-1">
                    {BUSINESS.nswLicenceNumber
                      ? `NSW Lic. #${BUSINESS.nswLicenceNumber}`
                      : "NSW Fair Trading Licensed"}{" "}
                    • {BUSINESS.publicLiabilityCoverage} Insured
                  </dd>
                </div>
                <div className="rounded-xl bg-slate-50 p-4 border border-slate-200">
                  <dt className="text-xs font-bold uppercase text-slate-500">Coatings Used</dt>
                  <dd className="font-semibold text-navy-900 mt-1">
                    Dulux &amp; Taubmans Trade Systems
                  </dd>
                </div>
                <div className="rounded-xl bg-slate-50 p-4 border border-slate-200">
                  <dt className="text-xs font-bold uppercase text-slate-500">Warranty</dt>
                  <dd className="font-semibold text-navy-900 mt-1">
                    5-Yr Workmanship (up to 10-Yr Roofs)
                  </dd>
                </div>
                <div className="rounded-xl bg-slate-50 p-4 border border-slate-200">
                  <dt className="text-xs font-bold uppercase text-slate-500">Direct Contact</dt>
                  <dd className="font-semibold text-navy-900 mt-1">
                    {BUSINESS.phoneDisplay} • {BUSINESS.email}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-7">
                <h3 className="text-xl font-bold text-navy-900 mb-1">
                  2026 Sydney Painting Price Guide (AUD)
                </h3>
                <p className="text-sm text-slate-600 mb-5">
                  Indicative ranges including surface prep and 2 coats of premium paint.
                </p>
                <div className="divide-y divide-slate-200">
                  {BUSINESS.pricingGuide2026.slice(0, 5).map((row) => (
                    <div
                      key={row.label}
                      className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 py-3"
                    >
                      <div>
                        <div className="font-semibold text-navy-900 text-sm">
                          {row.label}
                        </div>
                        <div className="text-xs text-slate-500">{row.notes}</div>
                      </div>
                      <span className="font-extrabold text-gold-700 text-sm whitespace-nowrap">
                        {row.range}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
                  <span className="text-xs text-slate-500">
                    Fixed written quotes within 24 hours.
                  </span>
                  <Link
                    href="/blog/cost-to-paint-house-sydney-2026"
                    className="text-xs font-bold text-navy-900 hover:text-gold-600 whitespace-nowrap"
                  >
                    Full 2026 Guide →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. DIRECT-ANSWER FAQs (with FAQPage JSON-LD) */}
      <FaqAccordion faqs={HOME_FAQS} className="bg-slate-50/70" />

      {/* 10. FINAL CONVERSION CTA */}
      <section className="py-16 md:py-20 bg-navy-900 text-white text-center bg-subtle-grid">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white">
            Ready for a Finish That Actually Lasts?
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto">
            Book a free, zero-pressure on-site inspection anywhere from Sydney to the
            Central Coast. Fixed-price written quote within 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
            <TrackedLink
              href={`tel:${BUSINESS.phoneRaw}`}
              eventName="click_to_call"
              eventParams={{ location: "home_bottom_cta" }}
              className={buttonVariants({ variant: "gold", size: "xl" })}
            >
              <Phone className="w-5 h-5" />
              Call {BUSINESS.phoneDisplay}
            </TrackedLink>
            <Link
              href="/contact#quote-estimator"
              className={buttonVariants({ variant: "outline", size: "xl" })}
            >
              <MessageSquareText className="w-5 h-5 text-gold-400" />
              Get a Free Online Quote
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
