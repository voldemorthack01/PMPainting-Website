import type { Metadata } from "next";
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { QuoteWizard } from "@/components/QuoteWizard";
import ContactForm from "@/components/ContactForm";
import { TrackedLink } from "@/components/TrackedLink";

export const metadata: Metadata = {
  title: "Contact PM Painting | Free Quote Sydney & Central Coast",
  description: `Request a free fixed-price painting quote from PM Painting. Call ${BUSINESS.phoneDisplay}, message on WhatsApp, or book an on-site visit across Sydney & Central Coast.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="bg-navy-900 py-14 md:py-20 text-white border-b-4 border-gold-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Contact", href: "/contact" },
            ]}
          />
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">
            Get Your Free Fixed-Price Quote
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl">
            Zero obligation, honest advice, and itemized written quotes within 24 hours across
            Sydney Metro to the Central Coast.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Fast 3-Step Quote Estimator + Full Form */}
          <div className="lg:col-span-7 space-y-10">
            <QuoteWizard variant="page" source="contact-page-wizard" />

            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-navy-900 mb-2">
                Prefer to Send Detailed Project Notes?
              </h2>
              <p className="text-sm text-slate-600 mb-6">
                Use this form for strata tenders, commercial make-goods, or multi-stage scopes.
              </p>
              <ContactForm />
            </div>
          </div>

          {/* Right: Direct Contact Channels */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8 space-y-6">
              <h2 className="text-2xl font-bold text-navy-900">
                Talk to Us Directly
              </h2>

              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="bg-gold-100 p-3 rounded-xl text-gold-700 flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Call Directly
                    </div>
                    <TrackedLink
                      href={`tel:${BUSINESS.phoneRaw}`}
                      eventName="click_to_call"
                      eventParams={{ location: "contact_page" }}
                      className="text-xl font-extrabold text-navy-900 hover:text-gold-600"
                    >
                      {BUSINESS.phoneDisplay}
                    </TrackedLink>
                    <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {BUSINESS.openingHoursDisplay}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-emerald-100 p-3 rounded-xl text-emerald-700 flex-shrink-0">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      WhatsApp Quick Quote
                    </div>
                    <TrackedLink
                      href={BUSINESS.whatsappUrl}
                      eventName="click_whatsapp"
                      eventParams={{ location: "contact_page" }}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-bold text-emerald-700 hover:text-emerald-800 underline"
                    >
                      Send Photos on WhatsApp →
                    </TrackedLink>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Fastest way to get an initial ballpark estimate.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-navy-100 p-3 rounded-xl text-navy-900 flex-shrink-0">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      SMS / Text
                    </div>
                    <TrackedLink
                      href={BUSINESS.smsHref}
                      eventName="click_sms"
                      eventParams={{ location: "contact_page" }}
                      className="text-base font-bold text-navy-900 hover:text-gold-600 underline"
                    >
                      Text {BUSINESS.phoneDisplay} →
                    </TrackedLink>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-gold-100 p-3 rounded-xl text-gold-700 flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Email (Plans &amp; Strata Tenders)
                    </div>
                    <TrackedLink
                      href={`mailto:${BUSINESS.email}`}
                      eventName="click_email"
                      eventParams={{ location: "contact_page" }}
                      className="text-base font-bold text-navy-900 hover:text-gold-600"
                    >
                      {BUSINESS.email}
                    </TrackedLink>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-navy-100 p-3 rounded-xl text-navy-900 flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Service Area
                    </div>
                    <p className="text-sm font-medium text-navy-900">
                      Based in {BUSINESS.baseSuburb}, NSW {BUSINESS.basePostcode} — servicing
                      all of Sydney Metro to the Central Coast.
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-200 pt-5 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                  <ShieldCheck className="w-4 h-4" />
                  {BUSINESS.publicLiabilityCoverage} Insured
                </span>
                <a
                  href={BUSINESS.googleBusinessProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-navy-900 hover:text-gold-600"
                >
                  Google Profile <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Service Area Map (lazy loaded for CWV) */}
            <div className="h-64 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 shadow-sm">
              <iframe
                title="PM Painting Sydney to Central Coast Service Area Map"
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                style={{ border: 0 }}
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d424146.1030232467!2d150.65178526563604!3d-33.84740398642233!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b129838f39a743f%3A0x3017d681632a850!2sSydney%20NSW!5e0!3m2!1sen!2sau!4v1703498144675!5m2!1sen!2sau"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
