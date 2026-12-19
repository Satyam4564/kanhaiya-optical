import React from 'react';
import type { Metadata } from 'next';
import { CLINIC_INFO } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: `Terms governing eye exam appointments and optical orders at ${CLINIC_INFO.name}.`,
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 space-y-6">
      <h1 className="font-serif text-4xl font-semibold text-obsidian-900">Terms of Service</h1>
      <p className="text-sm text-obsidian-600">Effective: December 2026 · {CLINIC_INFO.name}</p>
      <div className="space-y-4 text-sm text-obsidian-700 leading-relaxed rounded-3xl border border-ivory-300 bg-white p-8 shadow-card">
        <h2 className="font-serif text-2xl font-semibold text-obsidian-900">
          1. Prescription Accuracy
        </h2>
        <p>
          Customers entering manual prescriptions are responsible for ensuring values match a valid
          optometrist or ophthalmologist prescription issued within the last 12 months. For
          uncertain powers, please select our complimentary verification at our clinic.
        </p>
        <h2 className="font-serif text-2xl font-semibold text-obsidian-900">
          2. Pricing &amp; GST
        </h2>
        <p>
          All frame and lens prices displayed in INR are inclusive of applicable taxes. Promo codes
          are validated at checkout against active minimum-order terms.
        </p>
        <h2 className="font-serif text-2xl font-semibold text-obsidian-900">
          3. Clinic Appointments
        </h2>
        <p>
          Reserved slots are held for 15 minutes past the scheduled start time. If you need to
          reschedule or cancel, please use our Track page or call {CLINIC_INFO.phone}.
        </p>
      </div>
    </div>
  );
}
