import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Eye, Layers, Microscope, ShieldCheck } from 'lucide-react';
import { APPOINTMENT_SERVICES } from '@/lib/constants';
import { getLensPackages } from '@/lib/catalog';
import { formatInr } from '@/lib/pricing';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Optical Services',
  description:
    'Explore optical services, blue-cut lens fitting, and eyewear support at Kanhaiya Eye Care & Optical, Sector-44, Noida.',
  alternates: { canonical: '/services' },
};

const FAQS = [
  {
    q: 'How long does it take to prepare custom prescription glasses?',
    a: 'Standard single-vision prescriptions (1.56 & 1.60 Anti-Glare / Blue-Cut) are edged in our in-clinic lab within 24 hours. High-index 1.67, photochromic, and HD freeform progressives take 3–5 business days.',
  },
  {
    q: 'What if I feel uncomfortable adjusting to a new progressive or cylindrical power?',
    a: 'Every prescription eyewear pair is backed by our 30-day Optometrist Rx Adaptation Guarantee. We re-verify your lensometry, optical center height, and re-grind lenses free of charge if clinically needed.',
  },
  {
    q: 'Is the computerized eye exam fee waived if I buy glasses?',
    a: 'Yes! Your comprehensive eye examination consultation fee is 100% adjusted against any complete prescription frame + lens purchase made within 7 days.',
  },
  {
    q: 'Can you fit prescription lenses into my existing frame?',
    a: 'Yes—bring your frame to our MI Road clinic for a stress-integrity inspection. If the acetate or titanium chassis is sound, we edge custom lenses into it.',
  },
];

export default async function ServicesPage() {
  const lensPackages = await getLensPackages();

  return (
    <div className="bg-ivory-100">
      {/* Header Banner */}
      <section className="border-b border-ivory-300 bg-obsidian-900 text-ivory-100 py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-champagne-400">
              Clinical Optometry &amp; Precision Edging
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-white">
              Diagnostic Eye Care &amp; Custom Lens Lab
            </h1>
            <p className="text-sm sm:text-base text-ivory-300 leading-relaxed">
              We bridge medical-grade optometry with boutique optical dispensing. From wavefront
              refraction and pediatric myopia screening to digital freeform progressive surfacing,
              every step is overseen by qualified optometrists.
            </p>
            <Link
              href="/book-eye-exam"
              className="inline-flex items-center gap-2 rounded-full bg-champagne-500 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-obsidian-950 hover:bg-champagne-400 transition-colors"
            >
              Book Clinic Appointment <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="lg:col-span-6 relative aspect-[16/10] overflow-hidden rounded-3xl border border-obsidian-700">
            <Image
              src="/images/eye-exam-clinic.jpg"
              alt="Diagnostic optometry suite at Kanhaiya Eye Care & Optical"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Clinical Services */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-800">
            In-Clinic Evaluations
          </p>
          <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-obsidian-900">
            Optometry Consultations &amp; Trials
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {APPOINTMENT_SERVICES.map((svc) => (
            <div
              key={svc.value}
              className="flex flex-col justify-between rounded-2xl border border-ivory-300 bg-white p-6 shadow-card"
            >
              <div>
                <div className="flex items-center justify-between text-xs mb-3">
                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 font-semibold text-emerald-900">
                    {svc.duration}
                  </span>
                  <span className="font-bold text-obsidian-900">
                    {svc.feeInr === 0 ? 'Complimentary' : formatInr(svc.feeInr)}
                  </span>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-obsidian-900">{svc.label}</h3>
                <p className="mt-2 text-sm text-obsidian-600 leading-relaxed">{svc.description}</p>
              </div>
              <Link
                href="/book-eye-exam"
                className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 hover:underline"
              >
                Schedule This Service <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Lens Index Matrix */}
      <section className="border-y border-ivory-300 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-800">
              Lens Materials &amp; Coatings
            </p>
            <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-obsidian-900">
              Optical Lens Packages
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {lensPackages.map((lp) => (
              <div
                key={lp.id}
                className="rounded-2xl border border-ivory-300 bg-ivory-50 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1 font-mono font-semibold text-emerald-900">
                      <Layers className="h-3.5 w-3.5" /> Index {lp.indexValue}
                    </span>
                    <span className="text-obsidian-500">{lp.warrantyMonths} Months Warranty</span>
                  </div>
                  <h3 className="mt-2.5 font-serif text-xl font-semibold text-obsidian-900">
                    {lp.name}
                  </h3>
                  <p className="mt-1 text-xs text-obsidian-600">{lp.recommendedFor}</p>
                  <ul className="mt-4 space-y-1.5 text-xs text-obsidian-700">
                    {lp.coatings.map((c) => (
                      <li key={c} className="flex items-start gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700 shrink-0 mt-0.5" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-5 pt-4 border-t border-ivory-300 flex items-center justify-between">
                  <span className="font-serif text-2xl font-semibold text-obsidian-900">
                    +{formatInr(lp.priceInr)}
                  </span>
                  <Link
                    href="/shop"
                    className="rounded-full bg-obsidian-900 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 transition-colors"
                  >
                    Pair with Frame
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Diagnostic Equipment & FAQ */}
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 text-center">
          <div className="rounded-2xl border border-ivory-300 bg-white p-6">
            <Microscope className="mx-auto h-6 w-6 text-emerald-800 mb-2" />
            <h3 className="font-semibold text-sm text-obsidian-900">Slit-Lamp Biomicroscopy</h3>
            <p className="text-xs text-obsidian-600 mt-1">
              Corneal &amp; tear-film integrity assessment before contact lens trials.
            </p>
          </div>
          <div className="rounded-2xl border border-ivory-300 bg-white p-6">
            <Eye className="mx-auto h-6 w-6 text-emerald-800 mb-2" />
            <h3 className="font-semibold text-sm text-obsidian-900">Digital Lensometry</h3>
            <p className="text-xs text-obsidian-600 mt-1">
              Sub-millimeter PD, optical center &amp; progressive corridor alignment checks.
            </p>
          </div>
          <div className="rounded-2xl border border-ivory-300 bg-white p-6">
            <ShieldCheck className="mx-auto h-6 w-6 text-emerald-800 mb-2" />
            <h3 className="font-semibold text-sm text-obsidian-900">30-Day Rx Guarantee</h3>
            <p className="text-xs text-obsidian-600 mt-1">
              Complimentary power re-check &amp; lens remake if adaptation feels off.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="font-serif text-3xl font-semibold text-obsidian-900 text-center">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {FAQS.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-2xl border border-ivory-300 bg-white p-5 shadow-card"
              >
                <summary className="cursor-pointer font-semibold text-sm text-obsidian-900 list-none flex items-center justify-between gap-4">
                  <span>{faq.q}</span>
                  <span className="text-emerald-800 font-mono text-lg group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm text-obsidian-600 leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
