import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Calendar, Clock, MapPin, Phone } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { BUSINESS_CONFIG } from '@/config/business';

export const metadata: Metadata = {
  title: 'Eye Testing in Sector 44 Noida',
  description: `Eye testing information for ${BUSINESS_CONFIG.name}, ${BUSINESS_CONFIG.address}.`,
  alternates: { canonical: '/eye-testing' },
};

export default function EyeTestingPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
      <div>
        <Breadcrumbs items={[{ label: 'Eye Testing' }]} />
        <span className="inline-block rounded-full bg-gold-100 border border-gold-400 px-3 py-1 text-xs font-semibold text-navy-900 mb-3">
          {BUSINESS_CONFIG.eyeTesting.statusLabel}
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-navy-900">
          {BUSINESS_CONFIG.eyeTesting.heading}
        </h1>
        <p className="mt-3 text-base text-charcoal-600 max-w-2xl leading-relaxed">
          {BUSINESS_CONFIG.eyeTesting.placeholderSummary}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-surface-300 bg-white p-6 shadow-card space-y-3">
          <h2 className="font-serif text-xl font-bold text-navy-900">Store Hours &amp; Location</h2>
          <p className="flex items-start gap-2 text-sm text-charcoal-700">
            <MapPin className="h-4 w-4 text-optical-600 shrink-0 mt-1" />
            <span>{BUSINESS_CONFIG.address}</span>
          </p>
          <p className="flex items-center gap-2 text-sm text-charcoal-700">
            <Clock className="h-4 w-4 text-optical-600 shrink-0" />
            <span>Daily: {BUSINESS_CONFIG.hoursDisplay}</span>
          </p>
        </div>

        <div className="rounded-2xl border border-surface-300 bg-white p-6 shadow-card space-y-4">
          <h2 className="font-serif text-xl font-bold text-navy-900">Enquire Before Visiting</h2>
          <p className="text-sm text-charcoal-600">
            Call us directly or submit an appointment enquiry to confirm eye testing availability.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={`tel:${BUSINESS_CONFIG.primaryPhone}`}
              className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-optical-600 transition-colors"
            >
              <Phone className="h-3.5 w-3.5" /> Call {BUSINESS_CONFIG.primaryPhone}
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-navy-900 px-5 py-2.5 text-xs font-semibold text-navy-900 hover:bg-surface-200 transition-colors"
            >
              <Calendar className="h-3.5 w-3.5" /> Send Enquiry
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
