import React from 'react';
import type { Metadata } from 'next';
import { CLINIC_INFO } from '@/lib/constants';

export const metadata: Metadata = {
  title: '1-Year Warranty, Rx Guarantee & Returns',
  description: `Optical warranty, 30-day prescription adaptation guarantee, and 7-day frame exchange policy at ${CLINIC_INFO.name}.`,
};

export default function WarrantyReturnsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 space-y-6">
      <h1 className="font-serif text-4xl font-semibold text-obsidian-900">
        Warranty &amp; Prescription Guarantee
      </h1>
      <p className="text-sm text-obsidian-600">{CLINIC_INFO.name} Customer Promise</p>
      <div className="space-y-4 text-sm text-obsidian-700 leading-relaxed rounded-3xl border border-ivory-300 bg-white p-8 shadow-card">
        <h2 className="font-serif text-2xl font-semibold text-obsidian-900">
          1-Year Frame &amp; Coating Warranty
        </h2>
        <p>
          All frames and prescription lenses (12–24 months depending on lens tier) are covered
          against manufacturing hinge defects, solder failures, and anti-reflective coating peeling.
        </p>
        <h2 className="font-serif text-2xl font-semibold text-obsidian-900">
          30-Day Prescription Adaptation Guarantee
        </h2>
        <p>
          If you experience persistent eye strain or distortion with a new single-vision or
          progressive lens dispensed by us, our lead optometrist will re-verify your refraction and
          replace the lenses once at zero cost within 30 days.
        </p>
        <h2 className="font-serif text-2xl font-semibold text-obsidian-900">
          7-Day Unworn Frame Exchange
        </h2>
        <p>
          Non-prescription sunglasses and frame-only purchases in original unworn condition with
          tags and case may be exchanged within 7 days of delivery or pickup. Contact lens blister
          packs must remain factory-sealed.
        </p>
      </div>
    </div>
  );
}
