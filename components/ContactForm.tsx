"use client";

import { useActionState, useEffect, useRef } from "react";
import { submitContactForm, type FormActionState } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { ShieldCheck } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { trackEvent } from "@/lib/tracking";

const initialState: FormActionState = {
  success: false,
  message: "",
};

export default function ContactForm() {
  const [state, formAction, isPending] = useActionState(
    submitContactForm,
    initialState
  );
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.success && formRef.current) {
      formRef.current.reset();
      trackEvent("contact_form_submit");
    }
  }, [state.success]);

  return (
    <form ref={formRef} action={formAction} className="space-y-5">
      <input type="hidden" name="source" value="contact-page" />
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="space-y-1.5">
        <label htmlFor="name" className="text-sm font-semibold text-navy-900">
          Full Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          placeholder="Your full name"
          maxLength={100}
          className="flex h-11 w-full text-navy-900 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-400/30"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="email" className="text-sm font-semibold text-navy-900">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="you@example.com"
            maxLength={120}
            className="flex h-11 w-full text-navy-900 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-400/30"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="phone" className="text-sm font-semibold text-navy-900">
            Phone
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            placeholder="0400 000 000"
            maxLength={25}
            className="flex h-11 w-full text-navy-900 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-400/30"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="suburb" className="text-sm font-semibold text-navy-900">
            Suburb
          </label>
          <input
            type="text"
            id="suburb"
            name="suburb"
            maxLength={80}
            placeholder="e.g. Hornsby, Bondi, Gosford"
            className="flex h-11 w-full text-navy-900 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-400/30"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="service" className="text-sm font-semibold text-navy-900">
            Service Required
          </label>
          <select
            id="service"
            name="service"
            className="flex h-11 w-full rounded-lg border text-navy-900 border-slate-300 bg-white px-3.5 py-2 text-sm focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-400/30"
          >
            <option value="">Select a service...</option>
            <option value="Residential Interior & Exterior">
              Residential Interior &amp; Exterior
            </option>
            <option value="Commercial & Strata">Commercial &amp; Strata</option>
            <option value="Roof & Deck Restoration">
              Roof &amp; Deck Restoration
            </option>
            <option value="Colour Consultation">Colour Consultation</option>
            <option value="Plaster & Timber Repairs">
              Plaster, Timber Repairs &amp; Pressure Washing
            </option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="message" className="text-sm font-semibold text-navy-900">
          Project Details *
        </label>
        <textarea
          id="message"
          name="message"
          required
          maxLength={1500}
          className="flex min-h-[120px] w-full text-navy-900 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-400/30"
          placeholder="Tell us about the rooms or exterior areas, ideal timing, and any repairs needed..."
        />
      </div>

      <p className="text-xs text-slate-500">
        * Provide a phone number or email address so we can reply with your quote.
      </p>

      {state.message && (
        <div
          className={`p-3.5 rounded-lg text-center text-sm font-semibold ${
            state.success
              ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
              : "bg-rose-50 text-rose-700 border border-rose-200"
          }`}
        >
          {state.message}
        </div>
      )}

      <Button
        type="submit"
        variant="gold"
        size="xl"
        disabled={isPending}
        className="w-full"
      >
        {isPending ? "Sending Request..." : "Request Free On-Site Quote"}
      </Button>

      <p className="flex items-center justify-center gap-1.5 text-xs font-medium text-emerald-700">
        <ShieldCheck className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
        No obligation • {BUSINESS.credentials.quoteTurnaround}
      </p>
    </form>
  );
}
