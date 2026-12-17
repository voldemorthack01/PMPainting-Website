import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { GalleryGrid } from "@/components/GalleryGrid";
import { TrackedLink } from "@/components/TrackedLink";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Project Gallery & Before/Afters | Painters Sydney",
  description:
    "Browse PM Painting's interior, commercial, strata, and before-and-after transformations across Sydney and the Central Coast — plus exterior, roof & deck coating showcases.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <div className="bg-white min-h-screen">
      <section className="bg-navy-900 text-white py-14 md:py-20 border-b-4 border-gold-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Gallery", href: "/gallery" },
            ]}
          />
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">
            Project Gallery &amp; Transformations
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl">
            Filter recent interior, commercial, and before-and-after projects across Sydney
            and the Central Coast.
          </p>
        </div>
      </section>

      <section className="py-14 md:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Featured Interactive Slider */}
        <div className="max-w-3xl mx-auto">
          <BeforeAfterSlider
            title="Featured Before & After: Hallway Wainscoting Repaint"
            caption="Drag left and right to compare surface prep against the finished low-sheen walls and semi-gloss wainscoting."
          />
        </div>

        {/* Filterable Project Grid */}
        <GalleryGrid />

        {/* Note about showcase images */}
        <p className="text-xs text-center text-slate-500 max-w-2xl mx-auto">
          Items tagged &ldquo;Service Showcase&rdquo; illustrate typical exterior, roof
          membrane, and deck oil finishes until recent outdoor job photographs are uploaded.
        </p>

        {/* CTA */}
        <div className="rounded-2xl bg-navy-900 text-white p-10 md:p-14 text-center space-y-5">
          <h2 className="text-3xl font-bold text-white">
            Ready to Transform Your Property?
          </h2>
          <p className="text-gray-300 max-w-xl mx-auto">
            Get a free, no-obligation on-site inspection and fixed written quote within 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Link
              href="/contact#quote-estimator"
              className={buttonVariants({ variant: "gold", size: "lg" })}
            >
              Get a Free Quote <ArrowRight className="w-4 h-4" />
            </Link>
            <TrackedLink
              href={`tel:${BUSINESS.phoneRaw}`}
              eventName="click_to_call"
              eventParams={{ location: "gallery_cta" }}
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              <Phone className="w-4 h-4" /> {BUSINESS.phoneDisplay}
            </TrackedLink>
          </div>
        </div>
      </section>
    </div>
  );
}
