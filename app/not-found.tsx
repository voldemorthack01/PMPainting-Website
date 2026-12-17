import Link from "next/link";
import { ArrowLeft, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="min-h-[65vh] flex items-center justify-center bg-slate-50 px-4 py-20">
      <div className="max-w-xl text-center space-y-6">
        <span className="inline-block text-sm font-bold uppercase tracking-[0.2em] text-gold-700 bg-gold-100 px-3.5 py-1.5 rounded-full">
          404 — Page Not Found
        </span>
        <h1 className="text-4xl font-extrabold text-navy-900">
          We couldn&apos;t find that page.
        </h1>
        <p className="text-slate-600 text-lg">
          The page you&apos;re looking for may have moved. Browse our services, check our
          Sydney to Central Coast areas, or call us directly.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
          <Link href="/" className={buttonVariants({ variant: "default", size: "lg" })}>
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
          <a
            href={`tel:${BUSINESS.phoneRaw}`}
            className={buttonVariants({ variant: "gold", size: "lg" })}
          >
            <Phone className="w-4 h-4" /> Call {BUSINESS.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
