import { CheckCircle2, XCircle } from "lucide-react";

const ROWS = [
  {
    feature: "Surface Preparation",
    pm: "Pressure wash, scrape, gap-fill, plaster/rot repair, full sanding & tailored priming",
    cheap: "Minimal wiping or painting directly over flaking paint, dust & chalk",
  },
  {
    feature: "Paint System & Coats",
    pm: "2–3 full undiluted coats of Dulux or Taubmans trade-grade systems",
    cheap: "Single heavy coat or watered-down budget paint",
  },
  {
    feature: "Expected Lifespan (Sydney NSW)",
    pm: "8–12 yrs interior • 6–10+ yrs coastal/inland exterior",
    cheap: "Fading, chalking or peeling inside 2–3 summers",
  },
  {
    feature: "Licensing, Insurance & SWMS",
    pm: "NSW Fair Trading licensed, $20M Public Liability & site-specific SWMS",
    cheap: "Cash-only quotes with no written contract or insurance proof",
  },
  {
    feature: "Home Protection & Clean-Up",
    pm: "Drop sheets, plastic masking, daily tidy-up & full final vacuum",
    cheap: "Paint splatters on timber floors, hinges, bricks & landscaping",
  },
  {
    feature: "Quote Transparency & Guarantee",
    pm: "Itemized fixed-price written quote within 24 hrs + 5-Yr Workmanship Guarantee",
    cheap: "Verbal estimate that balloons with surprise variations mid-job",
  },
];

export function ComparisonTable() {
  return (
    <section className="py-16 md:py-24 bg-navy-50/70 border-y border-slate-200/80">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-gold-700 bg-gold-100 px-3.5 py-1.5 rounded-full mb-3">
            Know What You&apos;re Paying For
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-3">
            PM Painting vs. Cheap Painters
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            The cheapest quote often costs twice as much once peeling walls need stripping and repainting in three years.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-lg">
          <table className="w-full min-w-[640px] text-left border-collapse">
            <thead>
              <tr>
                <th className="py-4 px-6 text-xs font-bold uppercase tracking-wider text-slate-500 bg-slate-50 border-b border-slate-200 w-[26%]">
                  Standard
                </th>
                <th className="py-4 px-6 text-sm font-bold text-white bg-navy-900 border-b border-navy-800 w-[37%]">
                  <span className="text-gold-400">★</span> PM Painting (Gold Star)
                </th>
                <th className="py-4 px-6 text-sm font-semibold text-slate-600 bg-slate-50 border-b border-slate-200 w-[37%]">
                  Typical Cheap Quote
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {ROWS.map((row) => (
                <tr key={row.feature} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-4 px-6 font-bold text-navy-900 text-sm align-top">
                    {row.feature}
                  </td>
                  <td className="py-4 px-6 text-sm text-navy-900 bg-gold-50/35 align-top">
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="leading-relaxed font-medium">{row.pm}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-sm text-slate-600 align-top">
                    <div className="flex items-start gap-2.5">
                      <XCircle className="w-5 h-5 text-rose-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="leading-relaxed">{row.cheap}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
