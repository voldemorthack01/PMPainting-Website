import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbSchema, type BreadcrumbItem } from "@/lib/schema";

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  variant?: "light" | "dark";
}

export function Breadcrumbs({ items, variant = "dark" }: BreadcrumbsProps) {
  const textClass = variant === "dark" ? "text-gray-300" : "text-slate-600";
  const activeClass = variant === "dark" ? "text-gold-300 font-semibold" : "text-navy-900 font-semibold";
  const hoverClass = variant === "dark" ? "hover:text-gold-300" : "hover:text-navy-900";

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(items)} />
      <nav aria-label="Breadcrumb" className={`text-sm ${textClass}`}>
        <ol className="flex flex-wrap items-center gap-1.5">
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <li key={item.href} className="inline-flex items-center gap-1.5">
                {idx > 0 && <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />}
                {isLast ? (
                  <span aria-current="page" className={activeClass}>
                    {item.name}
                  </span>
                ) : (
                  <Link href={item.href} className={`transition-colors ${hoverClass}`}>
                    {item.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
