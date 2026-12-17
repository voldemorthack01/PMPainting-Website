import Link from "next/link";
import Image from "next/image";
import { ExternalLink, Mail, MapPin, MessageCircle, Phone, Shield } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { SERVICES } from "@/lib/services";
import { AREAS } from "@/lib/areas";
import { TrackedLink } from "@/components/TrackedLink";

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-gray-300 pb-20 lg:pb-0 border-t-4 border-gold-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="relative h-10 w-[104px]">
                <Image
                  src="/images/optimized/logo-v4.webp"
                  alt="PM Painting"
                  fill
                  sizes="104px"
                  className="object-contain"
                />
              </div>
              <span className="text-xl font-extrabold text-gold-400 tracking-wide">
                PM <span className="text-white">Painting</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-gray-300">
              Family-owned residential, commercial, and strata painters (formerly{" "}
              {BUSINESS.formerName}). Based in {BUSINESS.baseSuburb}, servicing
              Sydney Metro to the Central Coast, NSW.
            </p>
            <div className="flex items-center gap-2 text-xs font-semibold text-gold-300 bg-navy-800 border border-navy-700 rounded-lg px-3 py-2">
              <Shield className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
              <span>
                {BUSINESS.nswLicenceNumber
                  ? `NSW Fair Trading Lic. #${BUSINESS.nswLicenceNumber}`
                  : "NSW Licensed"}
                {" • "}
                {BUSINESS.publicLiabilityCoverage} Insured
              </span>
            </div>
            <a
              href={BUSINESS.googleBusinessProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-300 hover:text-white transition-colors"
            >
              Google Business Profile
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold uppercase tracking-wider text-sm mb-4">
              Our Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:text-gold-300 transition-colors"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/gallery"
                  className="hover:text-gold-300 transition-colors"
                >
                  Project Gallery
                </Link>
              </li>
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h3 className="text-white font-bold uppercase tracking-wider text-sm mb-4">
              Service Areas (NSW)
            </h3>
            <ul className="grid grid-cols-1 gap-2 text-sm">
              {AREAS.map((area) => (
                <li key={area.slug}>
                  <Link
                    href={`/areas/${area.slug}`}
                    className="hover:text-gold-300 transition-colors"
                  >
                    Painters {area.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold uppercase tracking-wider text-sm mb-4">
              Contact &amp; Quotes
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {BUSINESS.baseSuburb}, {BUSINESS.baseRegion}{" "}
                  {BUSINESS.basePostcode} — Servicing Sydney to Central Coast
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gold-400 flex-shrink-0" aria-hidden="true" />
                <TrackedLink
                  href={`tel:${BUSINESS.phoneRaw}`}
                  eventName="click_to_call"
                  eventParams={{ location: "footer" }}
                  className="font-bold text-white hover:text-gold-300 transition-colors"
                >
                  {BUSINESS.phoneDisplay}
                </TrackedLink>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gold-400 flex-shrink-0" aria-hidden="true" />
                <TrackedLink
                  href={`mailto:${BUSINESS.email}`}
                  eventName="click_email"
                  eventParams={{ location: "footer" }}
                  className="hover:text-gold-300 transition-colors"
                >
                  {BUSINESS.email}
                </TrackedLink>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" aria-hidden="true" />
                <TrackedLink
                  href={BUSINESS.whatsappUrl}
                  eventName="click_whatsapp"
                  eventParams={{ location: "footer" }}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-300 transition-colors"
                >
                  WhatsApp Quick Quote
                </TrackedLink>
              </li>
            </ul>
            <p className="text-xs text-gray-400 mt-4">
              {BUSINESS.openingHoursDisplay}
            </p>
          </div>
        </div>

        <div className="border-t border-navy-800 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/about" className="hover:text-gold-300">
              About
            </Link>
            <Link href="/blog" className="hover:text-gold-300">
              Pricing &amp; Guides
            </Link>
            <Link href="/contact" className="hover:text-gold-300">
              Free Quote
            </Link>
            <a href="/llms.txt" className="hover:text-gold-300">
              llms.txt
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
