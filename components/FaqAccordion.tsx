import { ChevronDown } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { buildFaqSchema } from "@/lib/schema";
import type { ServiceFaq } from "@/lib/services";

interface FaqAccordionProps {
  title?: string;
  subtitle?: string;
  faqs: ServiceFaq[];
  includeSchema?: boolean;
  className?: string;
}

export function FaqAccordion({
  title = "Frequently Asked Questions",
  subtitle = "Straight answers on pricing, prep standards, paint lifespans, and compliance across Sydney & the Central Coast.",
  faqs,
  includeSchema = true,
  className = "",
}: FaqAccordionProps) {
  return (
    <section className={`py-16 md:py-20 ${className}`}>
      {includeSchema && <JsonLd data={buildFaqSchema(faqs)} />}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-3">
            {title}
          </h2>
          <div className="w-16 h-1 bg-gold-400 mx-auto rounded-full mb-4" />
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">{subtitle}</p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <details
              key={faq.question}
              open={idx === 0}
              className="group rounded-xl border border-slate-200 bg-white shadow-sm open:border-gold-400/70 open:shadow-md transition-all"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-left font-bold text-navy-900 text-base md:text-lg select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded-xl">
                <span>{faq.question}</span>
                <ChevronDown
                  className="w-5 h-5 flex-shrink-0 text-gold-600 transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="px-6 pb-5 pt-0 text-slate-600 leading-relaxed text-base border-t border-slate-100 mt-1 pt-4">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
