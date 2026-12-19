'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Ruler, Sparkles } from 'lucide-react';

const FACE_PROFILES = [
  {
    id: 'ROUND',
    label: 'Round Face',
    description: 'Soft curves with equal facial width and length.',
    recommendedShapes: ['RECTANGLE', 'SQUARE', 'WAYFARER'],
    shapeNames: 'Rectangle, Square & Wayfarer',
    why: 'Crisp angular lines add definition and balance softer cheeks.',
  },
  {
    id: 'SQUARE',
    label: 'Square Face',
    description: 'Strong jawline and broad forehead proportions.',
    recommendedShapes: ['ROUND', 'AVIATOR', 'CAT_EYE'],
    shapeNames: 'Round Panto, Aviator & Cat-Eye',
    why: 'Curved rims soften sharp angles and draw focus upward.',
  },
  {
    id: 'OVAL',
    label: 'Oval Face',
    description: 'Balanced cheekbones with gently tapered forehead and chin.',
    recommendedShapes: ['ROUND', 'RECTANGLE', 'CAT_EYE', 'WAYFARER'],
    shapeNames: 'Almost Any Silhouette',
    why: 'Natural symmetry lets you wear bold acetates or minimalist titanium.',
  },
  {
    id: 'HEART',
    label: 'Heart / Diamond',
    description: 'Wider brow line tapering toward a delicate chin.',
    recommendedShapes: ['ROUND', 'CAT_EYE', 'AVIATOR'],
    shapeNames: 'Round Wire, Cat-Eye & Navigator',
    why: 'Lightweight bottom rims and upswept corners harmonize proportions.',
  },
];

const FIT_WIDTHS = [
  { id: 'NARROW', label: 'Narrow (< 134 mm)', range: 'Lens width 45–48 mm' },
  { id: 'MEDIUM', label: 'Medium (135–140 mm)', range: 'Lens width 49–52 mm' },
  { id: 'WIDE', label: 'Wide (141+ mm)', range: 'Lens width 53–56 mm' },
];

export function FrameFitGuide() {
  const [selectedFace, setSelectedFace] = useState(FACE_PROFILES[0]);
  const [selectedWidth, setSelectedWidth] = useState(FIT_WIDTHS[1]);

  const primaryShape = selectedFace.recommendedShapes[0];

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-3xl border border-ivory-300 bg-white shadow-soft">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 bg-obsidian-900 p-8 sm:p-10 text-ivory-100 flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-800/40 border border-emerald-700 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-champagne-400">
                <Sparkles className="h-3.5 w-3.5" />
                Optician Fit Advisor
              </span>
              <h2 className="mt-4 font-serif text-3xl sm:text-4xl font-semibold text-white">
                Find Your Clinical Frame Fit
              </h2>
              <p className="mt-3 text-sm text-ivory-300 leading-relaxed">
                Every pair at Kanhaiya Optical is measured to the millimeter—lens width, bridge span,
                and temple balance—so your optical center aligns accurately with your pupils.
              </p>
            </div>

            <div className="mt-8 rounded-2xl border border-obsidian-700 bg-obsidian-950/60 p-5 space-y-3">
              <div className="flex items-center justify-between text-xs uppercase tracking-wider text-champagne-400">
                <span>Recommended Match</span>
                <Ruler className="h-4 w-4" />
              </div>
              <p className="font-serif text-2xl font-semibold text-white">
                {selectedFace.shapeNames}
              </p>
              <p className="text-xs text-ivory-300 leading-relaxed">{selectedFace.why}</p>
              <p className="font-mono text-xs text-emerald-300">
                Suggested Fit: {selectedWidth.label} · {selectedWidth.range}
              </p>
              <Link
                href={`/shop?shape=${primaryShape}`}
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-champagne-500 px-5 py-3 text-xs font-bold uppercase tracking-wider text-obsidian-950 hover:bg-champagne-400 transition-colors"
              >
                Shop Matching {primaryShape.replace('_', ' ')} Frames
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 p-8 sm:p-10 space-y-8">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-emerald-800 mb-3">
                1. Select Your Face Geometry
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {FACE_PROFILES.map((profile) => {
                  const active = profile.id === selectedFace.id;
                  return (
                    <button
                      key={profile.id}
                      type="button"
                      onClick={() => setSelectedFace(profile)}
                      className={`text-left rounded-2xl border p-4 transition-all ${
                        active
                          ? 'border-emerald-800 bg-emerald-50 ring-1 ring-emerald-800'
                          : 'border-ivory-300 bg-ivory-50 hover:border-obsidian-400'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-sm text-obsidian-900">
                          {profile.label}
                        </span>
                        {active && <Check className="h-4 w-4 text-emerald-800" />}
                      </div>
                      <p className="mt-1 text-xs text-obsidian-600">{profile.description}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-emerald-800 mb-3">
                2. Select Preferred Temple Width
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {FIT_WIDTHS.map((fit) => {
                  const active = fit.id === selectedWidth.id;
                  return (
                    <button
                      key={fit.id}
                      type="button"
                      onClick={() => setSelectedWidth(fit)}
                      className={`text-left rounded-xl border p-3.5 transition-all ${
                        active
                          ? 'border-emerald-800 bg-emerald-50 ring-1 ring-emerald-800'
                          : 'border-ivory-300 bg-white hover:border-obsidian-400'
                      }`}
                    >
                      <p className="text-xs font-semibold text-obsidian-900">{fit.label}</p>
                      <p className="text-[11px] font-mono text-obsidian-500 mt-1">{fit.range}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-xl bg-ivory-100 border border-ivory-300 p-4 text-xs text-obsidian-700 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <span>
                Unsure of your temple width or pupillary distance (PD)? Visit our Jaipur clinic for a
                complimentary 15-minute frame fit &amp; bridge audit.
              </span>
              <Link
                href="/book-eye-exam"
                className="shrink-0 font-semibold text-emerald-800 hover:underline"
              >
                Book Free Consult →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
