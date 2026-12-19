import React from 'react';
import type { Metadata } from 'next';
import { CLINIC_INFO } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `Privacy and patient optical record confidentiality practices at ${CLINIC_INFO.name}.`,
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 space-y-6">
      <h1 className="font-serif text-4xl font-semibold text-obsidian-900">Privacy Policy</h1>
      <p className="text-sm text-obsidian-600">
        Last updated: December 2026 · {CLINIC_INFO.name}
      </p>
      <div className="space-y-4 text-sm text-obsidian-700 leading-relaxed rounded-3xl border border-ivory-300 bg-white p-8 shadow-card">
        <h2 className="font-serif text-2xl font-semibold text-obsidian-900">
          1. Clinical &amp; Optical Data We Collect
        </h2>
        <p>
          When you book an eye exam or place a prescription eyewear order, we collect your name,
          phone number, email, shipping address, and optometric prescription parameters (SPH, CYL,
          AXIS, ADD, and PD) strictly to fulfill your eyewear and maintain clinical continuity.
        </p>
        <h2 className="font-serif text-2xl font-semibold text-obsidian-900">
          2. Confidentiality &amp; Storage
        </h2>
        <p>
          Your prescription records are never sold or shared with third-party advertisers. Order and
          appointment records are used exclusively by our certified optometrists, lens lab
          technicians, and insured courier partners.
        </p>
        <h2 className="font-serif text-2xl font-semibold text-obsidian-900">
          3. Contact &amp; Record Requests
        </h2>
        <p>
          To update or delete your contact or prescription records, email{' '}
          <a href={`mailto:${CLINIC_INFO.email}`} className="text-emerald-800 underline">
            {CLINIC_INFO.email}
          </a>{' '}
          or call {CLINIC_INFO.phone}.
        </p>
      </div>
    </div>
  );
}
