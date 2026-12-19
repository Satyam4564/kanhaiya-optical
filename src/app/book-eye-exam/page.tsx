import React from 'react';
import type { Metadata } from 'next';
import { BookExamClient } from '@/components/BookExamClient';
import { CLINIC_INFO } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Book Eye Testing Appointment',
  description: `Request an eye testing or frame consultation slot at ${CLINIC_INFO.name}, ${CLINIC_INFO.address}.`,
};

export default function BookEyeExamPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-emerald-800">
          Store Appointment Request
        </p>
        <h1 className="mt-1 font-serif text-4xl sm:text-5xl font-semibold text-obsidian-900">
          Book an In-Store Appointment
        </h1>
        <p className="mt-3 text-sm sm:text-base text-obsidian-600">
          Eye testing details are pending confirmation. Submit your preferred slot at{' '}
          {CLINIC_INFO.address} or call {CLINIC_INFO.phone} / {CLINIC_INFO.secondaryPhone}.
        </p>
      </div>

      <BookExamClient />
    </div>
  );
}
