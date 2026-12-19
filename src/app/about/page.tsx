import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Award, Calendar, CheckCircle2, Eye, MapPin } from 'lucide-react';
import { CLINIC_INFO } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'About Us',
  description: `Learn about ${CLINIC_INFO.name} at ${CLINIC_INFO.address} — open daily ${CLINIC_INFO.hours}.`,
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <div className="bg-ivory-100">
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-800">
              {CLINIC_INFO.city}, {CLINIC_INFO.state}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-obsidian-900 leading-tight">
              {CLINIC_INFO.name}
            </h1>
            <p className="text-sm sm:text-base text-obsidian-600 leading-relaxed">
              Located at <strong className="text-obsidian-900">{CLINIC_INFO.address}</strong>,{' '}
              {CLINIC_INFO.name} is your neighborhood optical store and eyewear shop open daily from{' '}
              {CLINIC_INFO.hours}.
            </p>
            <p className="text-sm sm:text-base text-obsidian-600 leading-relaxed">
              We offer frames with Blue Cut lenses starting at ₹1,500, contact lenses, sunglasses,
              and sunglasses with prescription powers. Eye testing details are currently pending
              confirmation and will be updated soon.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/book-eye-exam"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-800 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-emerald-900 transition-colors"
              >
                <Calendar className="h-4 w-4" /> Book Consultation
              </Link>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-full border border-ivory-400 bg-white px-6 py-3 text-xs font-semibold uppercase tracking-wider text-obsidian-900 hover:bg-ivory-200 transition-colors"
              >
                Explore Frames
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 relative aspect-[4/3] overflow-hidden rounded-3xl border border-ivory-300 shadow-elevated">
            <Image
              src="/images/hero-eyewear.jpg"
              alt="Kanhaiya Eye Care & Optical boutique showroom"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Optometrist & Values */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="rounded-3xl border border-ivory-300 bg-white p-7 shadow-card space-y-3">
            <Award className="h-6 w-6 text-emerald-800" />
            <h2 className="font-serif text-2xl font-semibold text-obsidian-900">
              Eye Testing
            </h2>
            <p className="text-sm font-semibold text-emerald-900">Details Pending Confirmation</p>
            <p className="text-sm text-obsidian-600 leading-relaxed">
              Verified eye testing details, equipment, and schedules will be published here once
              confirmed by the store. Call {CLINIC_INFO.phone} or {CLINIC_INFO.secondaryPhone} for
              direct assistance.
            </p>
          </div>

          <div className="rounded-3xl border border-ivory-300 bg-white p-7 shadow-card space-y-3">
            <Eye className="h-6 w-6 text-emerald-800" />
            <h2 className="font-serif text-2xl font-semibold text-obsidian-900">
              Curated Materials Only
            </h2>
            <p className="text-sm text-obsidian-600 leading-relaxed">
              We stock plant-derived Mazzucchelli cellulose acetate, hypoallergenic Japanese
              beta-titanium, surgical stainless steel, and unbreakable Swiss TR90 for children—never
              brittle recycled plastics.
            </p>
          </div>

          <div className="rounded-3xl border border-ivory-300 bg-white p-7 shadow-card space-y-3">
            <MapPin className="h-6 w-6 text-emerald-800" />
            <h2 className="font-serif text-2xl font-semibold text-obsidian-900">
              Lifetime Tune-Up Promise
            </h2>
            <ul className="space-y-2 text-sm text-obsidian-600">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5" />
                <span>Free ultrasonic deep cleaning anytime</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5" />
                <span>Complimentary silicone nose-pad &amp; screw replacements</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5" />
                <span>1-year lens coating &amp; frame structural warranty</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
