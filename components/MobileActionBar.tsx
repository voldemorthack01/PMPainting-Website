"use client";

import Link from "next/link";
import { ClipboardCheck, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { trackEvent } from "@/lib/tracking";

export function MobileActionBar() {
  return (
    <div
      className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-navy-900/95 backdrop-blur-md border-t border-gold-400/50 px-3 py-2.5 shadow-[0_-6px_20px_rgba(6,16,31,0.35)]"
      role="region"
      aria-label="Quick contact actions"
    >
      <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
        <a
          href={`tel:${BUSINESS.phoneRaw}`}
          onClick={() => trackEvent("click_to_call", { location: "mobile_sticky_bar" })}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-navy-800 border border-navy-600 px-3 py-3 text-sm font-bold text-white active:bg-navy-700"
        >
          <Phone className="w-4 h-4 text-gold-400" aria-hidden="true" />
          Call Now
        </a>
        <Link
          href="/contact#quote-estimator"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-gold-400 px-3 py-3 text-sm font-extrabold text-navy-900 shadow active:bg-gold-300"
        >
          <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
          Get Free Quote
        </Link>
      </div>
    </div>
  );
}
