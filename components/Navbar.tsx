"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { SERVICES } from "@/lib/services";
import { AREAS } from "@/lib/areas";
import { buttonVariants } from "@/components/ui/button";
import { TrackedLink } from "@/components/TrackedLink";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-navy-900/95 backdrop-blur-md border-b border-navy-700/80 sticky top-0 z-50">
      <nav
        aria-label="Main navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="flex justify-between items-center h-20">
          {/* Logo with correct horizontal aspect ratio (461×176) */}
          <Link
            href="/"
            className="flex-shrink-0 flex items-center gap-3 group"
            onClick={() => setIsOpen(false)}
          >
            <div className="relative h-11 w-[115px] transition-transform group-hover:scale-105">
              <Image
                src="/images/optimized/logo-v4.webp"
                alt="PM Painting Logo"
                fill
                sizes="115px"
                priority
                className="object-contain"
              />
            </div>
            <div className="hidden sm:flex flex-col leading-tight">
              <span className="font-extrabold text-lg text-gold-400 tracking-wide">
                PM PAINTING
              </span>
              <span className="text-[10px] text-gray-300 font-semibold tracking-[0.2em] uppercase">
                {BUSINESS.tagline}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            <Link
              href="/"
              className="text-gray-200 hover:text-gold-300 text-sm font-semibold uppercase tracking-wide transition-colors"
            >
              Home
            </Link>

            {/* Services dropdown */}
            <div className="relative group">
              <Link
                href="/services"
                className="inline-flex items-center gap-1 text-gray-200 hover:text-gold-300 text-sm font-semibold uppercase tracking-wide py-2 transition-colors"
              >
                Services
                <ChevronDown className="w-4 h-4 opacity-75" aria-hidden="true" />
              </Link>
              <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-all duration-150 absolute left-0 top-full pt-2 w-64">
                <div className="rounded-xl bg-navy-800 border border-navy-700 shadow-2xl p-2 space-y-0.5">
                  {SERVICES.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="block rounded-lg px-3.5 py-2.5 text-sm font-medium text-gray-100 hover:bg-navy-700 hover:text-gold-300 transition-colors"
                    >
                      {service.shortTitle}
                    </Link>
                  ))}
                  <Link
                    href="/services"
                    className="block rounded-lg px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-gold-400 hover:bg-navy-700 border-t border-navy-700 mt-1 pt-2.5"
                  >
                    View All Services →
                  </Link>
                </div>
              </div>
            </div>

            {/* Areas dropdown */}
            <div className="relative group">
              <Link
                href="/areas"
                className="inline-flex items-center gap-1 text-gray-200 hover:text-gold-300 text-sm font-semibold uppercase tracking-wide py-2 transition-colors"
              >
                Areas
                <ChevronDown className="w-4 h-4 opacity-75" aria-hidden="true" />
              </Link>
              <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-all duration-150 absolute left-0 top-full pt-2 w-56">
                <div className="rounded-xl bg-navy-800 border border-navy-700 shadow-2xl p-2 space-y-0.5">
                  {AREAS.map((area) => (
                    <Link
                      key={area.slug}
                      href={`/areas/${area.slug}`}
                      className="block rounded-lg px-3.5 py-2 text-sm font-medium text-gray-100 hover:bg-navy-700 hover:text-gold-300 transition-colors"
                    >
                      {area.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link
              href="/gallery"
              className="text-gray-200 hover:text-gold-300 text-sm font-semibold uppercase tracking-wide transition-colors"
            >
              Gallery
            </Link>
            <Link
              href="/about"
              className="text-gray-200 hover:text-gold-300 text-sm font-semibold uppercase tracking-wide transition-colors"
            >
              About
            </Link>
            <Link
              href="/blog"
              className="text-gray-200 hover:text-gold-300 text-sm font-semibold uppercase tracking-wide transition-colors"
            >
              Guides
            </Link>
            <Link
              href="/contact"
              className="text-gray-200 hover:text-gold-300 text-sm font-semibold uppercase tracking-wide transition-colors"
            >
              Contact
            </Link>

            <TrackedLink
              href={`tel:${BUSINESS.phoneRaw}`}
              eventName="click_to_call"
              eventParams={{ location: "navbar_desktop" }}
              className={buttonVariants({ variant: "gold", size: "default" })}
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              {BUSINESS.phoneDisplay}
            </TrackedLink>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <TrackedLink
              href={`tel:${BUSINESS.phoneRaw}`}
              eventName="click_to_call"
              eventParams={{ location: "navbar_mobile_icon" }}
              aria-label={`Call PM Painting on ${BUSINESS.phoneDisplay}`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-gold-400 text-navy-900 font-bold"
            >
              <Phone className="w-5 h-5" />
            </TrackedLink>
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-expanded={isOpen}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              className="inline-flex items-center justify-center p-2 rounded-lg text-gold-400 hover:text-white hover:bg-navy-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {isOpen && (
          <div className="lg:hidden border-t border-navy-800 pb-6 pt-3 space-y-4">
            <div className="flex flex-col space-y-1">
              {[
                { name: "Home", href: "/" },
                { name: "All Services", href: "/services" },
                { name: "Service Areas", href: "/areas" },
                { name: "Project Gallery", href: "/gallery" },
                { name: "About Us", href: "/about" },
                { name: "Pricing & Guides", href: "/blog" },
                { name: "Contact & Quotes", href: "/contact" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-gray-100 hover:text-gold-300 hover:bg-navy-800 rounded-lg px-3 py-2.5 text-base font-semibold"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            <div className="border-t border-navy-800 pt-3 px-3">
              <div className="text-xs font-bold uppercase tracking-wider text-gold-400 mb-2">
                Popular Areas
              </div>
              <div className="grid grid-cols-2 gap-1.5 text-sm">
                {AREAS.map((area) => (
                  <Link
                    key={area.slug}
                    href={`/areas/${area.slug}`}
                    onClick={() => setIsOpen(false)}
                    className="text-gray-300 hover:text-gold-300 py-1"
                  >
                    {area.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="px-3 pt-1">
              <TrackedLink
                href={`tel:${BUSINESS.phoneRaw}`}
                eventName="click_to_call"
                eventParams={{ location: "navbar_mobile_drawer" }}
                className={buttonVariants({
                  variant: "gold",
                  size: "lg",
                  className: "w-full",
                })}
              >
                <Phone className="w-4 h-4" />
                Call {BUSINESS.phoneDisplay}
              </TrackedLink>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
