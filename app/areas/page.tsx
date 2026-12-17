import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { AREAS } from "@/lib/areas";
import { BUSINESS } from "@/lib/business";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { TrackedLink } from "@/components/TrackedLink";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Service Areas | Painters Sydney to Central Coast NSW",
  description:
    "PM Painting services Sydney Metro, North Shore, Northern Beaches, Eastern Suburbs, Inner West, Hills District, Western Sydney & the Central Coast with free on-site quotes.",
  alternates: { canonical: "/areas" },
};

export default function AreasPage() {
  return (
    <div className="bg-white min-h-screen">
      <section className="bg-navy-900 text-white py-14 md:py-20 border-b-4 border-gold-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Service Areas", href: "/areas" },
            ]}
          />
          <h1 className="text-4xl md:text-5xl font-extrabold text-white max-w-3xl">
            Areas We Service: Sydney to the Central Coast
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl leading-relaxed">
            Operating out of {BUSINESS.baseSuburb}, NSW {BUSINESS.basePostcode}, our crews
            tailor preparation and coating systems to each region&apos;s climate and housing style.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {AREAS.map((area) => (
            <Link
              key={area.slug}
              href={`/areas/${area.slug}`}
              className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm hover:shadow-xl hover:border-gold-400 transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-gold-700">
                      <MapPin className="w-3.5 h-3.5" /> NSW Service Region
                    </span>
                    <h2 className="text-2xl font-bold text-navy-900 group-hover:text-gold-600 transition-colors mt-1">
                      {area.name}
                    </h2>
                  </div>
                  <ArrowRight className="w-5 h-5 text-navy-900 group-hover:text-gold-600 group-hover:translate-x-1 transition-all flex-shrink-0 mt-2" />
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">
                  <strong className="text-navy-900">Climate focus:</strong>{" "}
                  {area.climateProfile}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {area.suburbs.slice(0, 8).map((suburb) => (
                    <span
                      key={suburb}
                      className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-navy-900"
                    >
                      {suburb}
                    </span>
                  ))}
                  {area.suburbs.length > 8 && (
                    <span className="rounded-full bg-gold-50 px-2.5 py-1 text-xs font-semibold text-gold-700">
                      +{area.suburbs.length - 8} more
                    </span>
                  )}
                </div>
              </div>
              <div className="mt-6 text-sm font-bold text-navy-900 group-hover:text-gold-600">
                View Local Services &amp; FAQs →
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-navy-900 py-14 text-center text-white">
        <div className="max-w-3xl mx-auto px-4 space-y-5">
          <h2 className="text-3xl font-bold text-white">
            Don&apos;t see your exact suburb listed?
          </h2>
          <p className="text-gray-300">
            We cover every suburb between Greater Sydney and Wyong on the Central Coast.
            Give us a quick call to confirm availability.
          </p>
          <TrackedLink
            href={`tel:${BUSINESS.phoneRaw}`}
            eventName="click_to_call"
            eventParams={{ location: "areas_hub_cta" }}
            className={buttonVariants({ variant: "gold", size: "lg" })}
          >
            <Phone className="w-4 h-4" /> Call {BUSINESS.phoneDisplay}
          </TrackedLink>
        </div>
      </section>
    </div>
  );
}
