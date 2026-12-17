"use client";

import Image from "next/image";
import { useState } from "react";
import { X } from "lucide-react";
import {
  GALLERY_CATEGORIES,
  GALLERY_PROJECTS,
  type GalleryCategory,
  type GalleryProject,
} from "@/lib/gallery";

export function GalleryGrid() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [lightbox, setLightbox] = useState<GalleryProject | null>(null);

  const filtered =
    activeCategory === "All"
      ? GALLERY_PROJECTS
      : GALLERY_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <div>
      {/* Filter tabs */}
      <div
        className="flex flex-wrap justify-center gap-2.5 mb-10"
        role="tablist"
        aria-label="Filter projects by category"
      >
        {GALLERY_CATEGORIES.map((category) => {
          const isActive = category === activeCategory;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                isActive
                  ? "bg-navy-900 text-gold-300 shadow-md"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Responsive project grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {filtered.map((project) => (
          <button
            key={project.id}
            type="button"
            onClick={() => setLightbox(project)}
            className="group text-left rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm hover:shadow-xl transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
          >
            <div className="relative aspect-[4/3] w-full bg-slate-100 overflow-hidden">
              <Image
                src={project.src}
                alt={project.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute top-3 left-3 rounded-full bg-navy-900/85 px-3 py-1 text-xs font-bold text-gold-300 backdrop-blur-sm">
                {project.category}
              </span>
              {project.isVisualConcept && (
                <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-navy-900">
                  Service Showcase
                </span>
              )}
            </div>
            <div className="p-5">
              <h3 className="text-lg font-bold text-navy-900 group-hover:text-gold-600 transition-colors">
                {project.title}
              </h3>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mt-1 mb-2">
                {project.locationLabel}
              </p>
              <p className="text-sm text-slate-600 leading-relaxed line-clamp-2">
                {project.description}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox modal */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative w-full max-w-4xl rounded-2xl bg-white overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close image preview"
              className="absolute right-3 top-3 z-10 h-10 w-10 rounded-full bg-navy-900/90 text-white flex items-center justify-center hover:bg-navy-800"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="relative aspect-[16/10] w-full bg-slate-100">
              <Image
                src={lightbox.src}
                alt={lightbox.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-contain bg-navy-950"
              />
            </div>
            <div className="p-6">
              <div className="text-xs font-bold uppercase tracking-wider text-gold-600 mb-1">
                {lightbox.category} • {lightbox.locationLabel}
              </div>
              <h3 className="text-2xl font-bold text-navy-900 mb-2">
                {lightbox.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">{lightbox.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
