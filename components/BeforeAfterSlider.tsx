"use client";

import Image from "next/image";
import { useState } from "react";
import { MoveHorizontal } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeSrc?: string;
  afterSrc?: string;
  beforeAlt?: string;
  afterAlt?: string;
  title?: string;
  caption?: string;
}

export function BeforeAfterSlider({
  beforeSrc = "/images/optimized/ba-hallway-before.webp",
  afterSrc = "/images/optimized/ba-hallway-after.webp",
  beforeAlt = "Hallway before repaint showing beige walls and drop sheets during preparation",
  afterAlt = "Hallway after PM Painting repaint with crisp cool grey walls and bright white wainscoting",
  title = "Real Hallway Transformation",
  caption = "Drag the slider to compare preparation vs. our completed Gold Star finish.",
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
      <div className="px-6 py-4 bg-navy-900 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
        <h3 className="text-lg font-bold text-white">{title}</h3>
        <span className="text-xs font-medium text-gold-300 uppercase tracking-wider">
          Drag to Compare
        </span>
      </div>

      <div className="relative aspect-[4/3] sm:aspect-[5/4] w-full overflow-hidden select-none bg-slate-100">
        {/* After image (full background) */}
        <Image
          src={afterSrc}
          alt={afterAlt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />

        {/* Before image clipped to slider position */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={beforeSrc}
            alt={beforeAlt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        {/* Crisp labels positioned cleanly away from top-left crop */}
        <span className="pointer-events-none absolute bottom-3 left-3 z-10 rounded-full bg-navy-900/85 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-sm">
          Before
        </span>
        <span className="pointer-events-none absolute bottom-3 right-3 z-10 rounded-full bg-gold-400 px-3 py-1 text-xs font-bold uppercase tracking-wider text-navy-900 shadow">
          After
        </span>

        {/* Divider line + handle */}
        <div
          className="pointer-events-none absolute inset-y-0 z-20 w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.45)]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border-2 border-navy-900 bg-gold-400 text-navy-900 shadow-xl">
            <MoveHorizontal className="w-5 h-5" aria-hidden="true" />
          </div>
        </div>

        {/* Accessible range input spanning the frame for mouse, touch & keyboard */}
        <input
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label="Compare before and after painting transformation"
          className="absolute inset-0 z-30 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>

      <p className="px-6 py-3 text-sm text-slate-600 bg-slate-50 border-t border-slate-100">
        {caption}
      </p>
    </div>
  );
}
