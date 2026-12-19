import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { BUSINESS_CONFIG, getVerifiedBrands } from '@/config/business';

export const metadata: Metadata = {
  title: 'Lenses and Frames | Blue Cut Lens in Noida',
  description: `Explore Frame with Blue Cut Lens (₹1,500), Contact Lenses, Sunglasses, and Sunglasses with Prescription Powers at ${BUSINESS_CONFIG.name}.`,
  alternates: { canonical: '/lenses-and-frames' },
};

const CATEGORIES = [
  {
    title: 'Frame with Blue Cut Lens',
    priceNote: '₹1,500',
    description:
      'Complete eyewear pairing a frame with blue-light filtering lenses for everyday screen and indoor use.',
    image: '/images/blue-cut-lens.jpg',
    alt: 'Illustrative studio photograph of eyeglasses with blue cut lenses',
  },
  {
    title: 'Contact Lenses',
    priceNote: 'In-Store',
    description:
      'Contact lens options available at our Sector-44, Noida store. Call or visit to confirm power availability.',
    image: '/images/contact-lenses.jpg',
    alt: 'Illustrative studio photograph of contact lenses and lens case',
  },
  {
    title: 'Sunglasses',
    priceNote: 'In-Store',
    description:
      'Sun protection eyewear in classic and modern silhouettes.',
    image: '/images/sunglasses-amber.jpg',
    alt: 'Illustrative studio photograph of sunglasses',
  },
  {
    title: 'Sunglasses with Prescription Powers',
    priceNote: 'Custom Power',
    description:
      'Sunglasses fitted with your custom prescription power for outdoor clarity.',
    image: '/images/frame-rect-titanium.jpg',
    alt: 'Illustrative studio photograph of prescription eyewear frame',
  },
];

export default function LensesAndFramesPage() {
  const verifiedLensBrands = getVerifiedBrands('LENS');
  const verifiedFrameBrands = getVerifiedBrands('FRAME');

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
      <div>
        <Breadcrumbs items={[{ label: 'Lenses & Frames' }]} />
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-navy-900">
          Lenses &amp; Frames
        </h1>
        <p className="mt-3 text-base text-charcoal-600 max-w-2xl">
          Browse our eyewear categories available at {BUSINESS_CONFIG.name}, Sector-44, Noida.
          Images shown are illustrative.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {CATEGORIES.map((cat) => (
          <div
            key={cat.title}
            className="overflow-hidden rounded-2xl border border-surface-300 bg-white shadow-card flex flex-col"
          >
            <div className="relative aspect-[16/10] w-full bg-surface-100">
              <Image
                src={cat.image}
                alt={cat.alt}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover"
              />
              <span className="absolute right-3 top-3 rounded-full bg-navy-900 px-3 py-1 text-xs font-bold text-white">
                {cat.priceNote}
              </span>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <h2 className="font-serif text-2xl font-bold text-navy-900">{cat.title}</h2>
                <p className="mt-2 text-sm text-charcoal-600">{cat.description}</p>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={`tel:${BUSINESS_CONFIG.primaryPhone}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-navy-900 px-4 py-2 text-xs font-semibold text-white hover:bg-optical-600 transition-colors"
                >
                  <Phone className="h-3.5 w-3.5" /> Call to Enquire
                </a>
                <a
                  href={`https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                    `Hello, I would like to enquire about ${cat.title}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-navy-900 px-4 py-2 text-xs font-semibold text-navy-900 hover:bg-surface-100 transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {(verifiedLensBrands.length > 0 || verifiedFrameBrands.length > 0) && (
        <section className="rounded-2xl border border-surface-300 bg-white p-6 space-y-4">
          <h2 className="font-serif text-2xl font-bold text-navy-900">Verified Brands</h2>
          <div className="flex flex-wrap gap-2">
            {[...verifiedLensBrands, ...verifiedFrameBrands].map((b) => (
              <span
                key={b.name}
                className="rounded-full bg-surface-100 border border-surface-300 px-4 py-1.5 text-xs font-semibold text-navy-900"
              >
                {b.name}
              </span>
            ))}
          </div>
        </section>
      )}

      <div className="rounded-2xl bg-navy-900 p-8 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-bold">Visit Our Store in Sector-44, Noida</h2>
          <p className="text-sm text-surface-300 mt-1">{BUSINESS_CONFIG.address}</p>
        </div>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-xs font-bold text-navy-950 hover:bg-gold-400 transition-colors shrink-0"
        >
          Contact &amp; Directions <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
