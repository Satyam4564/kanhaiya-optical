import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { TrackClient } from '@/components/TrackClient';

export const metadata: Metadata = {
  title: 'Track Order & Eye Exam Appointment',
  description:
    'Check real-time prescription lens lab status for your eyewear order or view your scheduled eye exam appointment.',
};

export default function TrackPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-emerald-800">
          Live Status Lookup
        </p>
        <h1 className="mt-1 font-serif text-4xl font-semibold text-obsidian-900">
          Track Your Eyewear Order or Eye Exam
        </h1>
        <p className="mt-2 text-sm text-obsidian-600">
          Enter your Order Number (<span className="font-mono">ORD-...</span>) or Appointment
          Booking Code (<span className="font-mono">KEC-...</span>) along with your registered
          phone number.
        </p>
      </div>

      <Suspense fallback={<div className="text-sm text-obsidian-500">Loading tracker...</div>}>
        <TrackClient />
      </Suspense>
    </div>
  );
}
