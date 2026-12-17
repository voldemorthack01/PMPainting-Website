"use client";

import { useActionState, useState, useEffect, useRef } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Home,
  Paintbrush,
  ShieldCheck,
  Sparkles,
  Store,
} from "lucide-react";
import { submitContactForm, type FormActionState } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { BUSINESS } from "@/lib/business";
import { trackEvent } from "@/lib/tracking";

const INITIAL_STATE: FormActionState = { success: false, message: "" };

const PROPERTY_TYPES = [
  { id: "Apartment / Unit", label: "Apartment / Unit", icon: Building2 },
  { id: "House (1–3 Bed)", label: "House (1–3 Bed)", icon: Home },
  { id: "Large House (4+ Bed)", label: "Large House (4+ Bed)", icon: Home },
  { id: "Commercial / Strata", label: "Commercial / Strata", icon: Store },
] as const;

const SCOPES = [
  { id: "Interior", label: "Interior Only" },
  { id: "Exterior", label: "Exterior Only" },
  { id: "Interior + Exterior", label: "Interior + Exterior" },
  { id: "Roof / Deck", label: "Roof or Deck" },
] as const;

function calculateEstimate(propertyType: string, scope: string): string {
  if (propertyType === "Commercial / Strata") {
    return "Custom fixed tender (after site inspection)";
  }
  if (scope === "Roof / Deck") {
    return "$650 – $9,500 (decks from $650 • roofs from $4,500)";
  }
  if (propertyType === "Apartment / Unit") {
    if (scope === "Interior") return "$3,000 – $5,500";
    if (scope === "Exterior") return "$3,500 – $7,500";
    return "$5,500 – $10,500";
  }
  if (propertyType === "House (1–3 Bed)") {
    if (scope === "Interior") return "$6,000 – $10,500";
    if (scope === "Exterior") return "$8,000 – $15,000";
    return "$13,500 – $23,000";
  }
  // Large House (4+ Bed)
  if (scope === "Interior") return "$9,000 – $16,000+";
  if (scope === "Exterior") return "$12,500 – $26,000+";
  return "$20,000 – $38,000+";
}

interface QuoteWizardProps {
  defaultSuburb?: string;
  defaultScope?: string;
  variant?: "hero" | "page";
  source?: string;
}

export function QuoteWizard({
  defaultSuburb = "",
  defaultScope = "",
  variant = "hero",
  source = "hero-quote-wizard",
}: QuoteWizardProps) {
  const [step, setStep] = useState(1);
  const [propertyType, setPropertyType] = useState("");
  const [scope, setScope] = useState(defaultScope);
  const [suburb, setSuburb] = useState(defaultSuburb);
  const [state, formAction, isPending] = useActionState(
    submitContactForm,
    INITIAL_STATE
  );
  const formRef = useRef<HTMLFormElement>(null);

  const estimate =
    propertyType && scope ? calculateEstimate(propertyType, scope) : "";

  useEffect(() => {
    if (state.success) {
      trackEvent("quote_wizard_submit", {
        property_type: propertyType,
        scope,
        source,
      });
    }
  }, [state.success, propertyType, scope, source]);

  const isHero = variant === "hero";

  return (
    <div
      id="quote-estimator"
      className={`rounded-2xl bg-white text-navy-900 shadow-2xl border border-slate-200 overflow-hidden ${
        isHero ? "w-full max-w-lg" : "w-full"
      }`}
    >
      {/* Header bar */}
      <div className="bg-navy-800 px-6 py-4 text-white">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold-300">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            Instant Estimate &amp; Free Site Visit
          </span>
          <span className="text-xs font-semibold text-gray-300">
            Step {step} of 3
          </span>
        </div>
        {/* Progress bar */}
        <div className="h-1.5 w-full rounded-full bg-navy-700 overflow-hidden">
          <div
            className="h-full bg-gold-400 transition-all duration-300"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>
      </div>

      <div className="p-6">
        {state.success ? (
          <div className="text-center py-6 space-y-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="text-2xl font-bold text-navy-900">
              Quote Request Sent!
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              {state.message}
            </p>
            {estimate && (
              <div className="rounded-xl bg-gold-50 border border-gold-200 p-4 text-sm">
                <span className="block text-xs font-bold uppercase tracking-wider text-gold-700 mb-1">
                  Your 2026 Guide Range
                </span>
                <span className="text-lg font-extrabold text-navy-900">
                  {estimate}
                </span>
              </div>
            )}
            <Button
              type="button"
              variant="navyOutline"
              size="sm"
              onClick={() => {
                setStep(1);
                setPropertyType("");
                setScope(defaultScope);
                formRef.current?.reset();
              }}
            >
              Start Another Estimate
            </Button>
          </div>
        ) : (
          <>
            {/* STEP 1: Property Type */}
            {step === 1 && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-navy-900">
                    What type of property needs painting?
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    Takes 30 seconds — get an instant 2026 Sydney price guide.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {PROPERTY_TYPES.map((opt) => {
                    const selected = propertyType === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setPropertyType(opt.id);
                          trackEvent("quote_wizard_step", {
                            step: 1,
                            selection: opt.id,
                          });
                          setStep(2);
                        }}
                        className={`flex flex-col items-start gap-2 rounded-xl border-2 p-4 text-left transition-all hover:border-gold-400 hover:bg-gold-50/40 ${
                          selected
                            ? "border-gold-400 bg-gold-50/60"
                            : "border-slate-200 bg-white"
                        }`}
                      >
                        <opt.icon
                          className="w-5 h-5 text-navy-900"
                          aria-hidden="true"
                        />
                        <span className="text-sm font-bold text-navy-900 leading-snug">
                          {opt.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 2: Scope */}
            {step === 2 && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-navy-900">
                    Which areas are you painting?
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    Selected:{" "}
                    <strong className="text-navy-900">{propertyType}</strong>
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {SCOPES.map((opt) => {
                    const selected = scope === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setScope(opt.id);
                          trackEvent("quote_wizard_step", {
                            step: 2,
                            selection: opt.id,
                          });
                          setStep(3);
                        }}
                        className={`flex flex-col items-start gap-2 rounded-xl border-2 p-4 text-left transition-all hover:border-gold-400 hover:bg-gold-50/40 ${
                          selected
                            ? "border-gold-400 bg-gold-50/60"
                            : "border-slate-200 bg-white"
                        }`}
                      >
                        <Paintbrush
                          className="w-5 h-5 text-gold-600"
                          aria-hidden="true"
                        />
                        <span className="text-sm font-bold text-navy-900">
                          {opt.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-navy-900"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
              </div>
            )}

            {/* STEP 3: Estimate + Contact Details */}
            {step === 3 && (
              <form ref={formRef} action={formAction} className="space-y-3.5">
                <input type="hidden" name="propertyType" value={propertyType} />
                <input type="hidden" name="scope" value={scope} />
                <input type="hidden" name="service" value={`${propertyType} — ${scope}`} />
                <input type="hidden" name="estimateRange" value={estimate} />
                <input type="hidden" name="source" value={source} />
                {/* Honeypot */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                {estimate && (
                  <div className="rounded-xl bg-navy-900 px-4 py-3 text-white">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-gold-300">
                      Guide Estimate ({propertyType} • {scope})
                    </div>
                    <div className="text-lg font-extrabold text-white mt-0.5">
                      {estimate}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor={`${source}-name`}
                      className="block text-xs font-semibold text-navy-900 mb-1"
                    >
                      Your Name
                    </label>
                    <input
                      id={`${source}-name`}
                      name="name"
                      type="text"
                      required
                      maxLength={100}
                      placeholder="Alex Smith"
                      className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-navy-900 focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-400/30"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor={`${source}-phone`}
                      className="block text-xs font-semibold text-navy-900 mb-1"
                    >
                      Phone Number *
                    </label>
                    <input
                      id={`${source}-phone`}
                      name="phone"
                      type="tel"
                      required
                      maxLength={25}
                      placeholder="0400 000 000"
                      className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-navy-900 focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-400/30"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor={`${source}-suburb`}
                      className="block text-xs font-semibold text-navy-900 mb-1"
                    >
                      Suburb *
                    </label>
                    <input
                      id={`${source}-suburb`}
                      name="suburb"
                      type="text"
                      required
                      maxLength={80}
                      value={suburb}
                      onChange={(e) => setSuburb(e.target.value)}
                      placeholder="e.g. Hornsby, Manly, Gosford"
                      className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-navy-900 focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-400/30"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor={`${source}-email`}
                      className="block text-xs font-semibold text-navy-900 mb-1"
                    >
                      Email (optional)
                    </label>
                    <input
                      id={`${source}-email`}
                      name="email"
                      type="email"
                      maxLength={120}
                      placeholder="you@email.com"
                      className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-navy-900 focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-400/30"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor={`${source}-message`}
                    className="block text-xs font-semibold text-navy-900 mb-1"
                  >
                    Quick Details (optional)
                  </label>
                  <input
                    id={`${source}-message`}
                    name="message"
                    type="text"
                    maxLength={500}
                    placeholder="e.g. 3 bedrooms + ceilings, hoping to start next month"
                    className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-navy-900 focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-400/30"
                  />
                </div>

                {state.message && !state.success && (
                  <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">
                    {state.message}
                  </p>
                )}

                <Button
                  type="submit"
                  variant="gold"
                  size="lg"
                  disabled={isPending}
                  className="w-full"
                >
                  {isPending ? "Sending..." : "Book My Free On-Site Quote"}
                  <ArrowRight className="w-4 h-4" />
                </Button>

                <div className="flex items-center justify-between gap-2 pt-1 text-xs text-slate-600">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-1 font-semibold hover:text-navy-900"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Back
                  </button>
                  <span className="inline-flex items-center gap-1 text-emerald-700 font-medium text-right">
                    <ShieldCheck className="w-3.5 h-3.5 flex-shrink-0" />
                    No obligation • {BUSINESS.credentials.quoteTurnaround}
                  </span>
                </div>
              </form>
            )}
          </>
        )}
      </div>
    </div>
  );
}
