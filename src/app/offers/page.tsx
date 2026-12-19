import React from 'react';
import type { Metadata } from 'next';
import { Phone, MessageCircle, Tag } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { BUSINESS_CONFIG } from '@/config/business';

export const metadata: Metadata = {
  title: 'Special Offers | Frame with Blue Cut Lens ₹1,500',
  description: `Current eyewear offers at ${BUSINESS_CONFIG.name}, Sector-44, Noida.`,
  alternates: { canonical: '/offers' },
};

export default function OffersPage() {
  const { featuredOffer, promotionalOffers } = BUSINESS_CONFIG;

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
      <div>
        <Breadcrumbs items={[{ label: 'Special Offers' }]} />
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-navy-900">
          Special Offers
        </h1>
        <p className="mt-3 text-base text-charcoal-600">
          Store pricing and promotional offers at {BUSINESS_CONFIG.name}.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {featuredOffer.active && (
          <div className="rounded-3xl border border-optical-600/30 bg-white p-8 shadow-soft space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-optical-50 px-3 py-1 text-xs font-bold text-optical-700">
              <Tag className="h-3.5 w-3.5" /> Store Offer
            </span>
            <h2 className="font-serif text-3xl font-bold text-navy-900">
              {featuredOffer.productName}
            </h2>
            <p className="font-serif text-4xl font-extrabold text-optical-600">
              ₹{featuredOffer.priceInr.toLocaleString('en-IN')}
            </p>
            <p className="text-sm text-charcoal-600">
              Visit our Sector-44, Noida store or call to confirm frame selection and lens
              inclusions.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={`tel:${BUSINESS_CONFIG.primaryPhone}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-navy-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-optical-600"
              >
                <Phone className="h-3.5 w-3.5" /> Call {BUSINESS_CONFIG.primaryPhone}
              </a>
              <a
                href={`https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                  `Hello, I am interested in the ${featuredOffer.productName} at ₹${featuredOffer.priceInr}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-navy-900 px-5 py-2.5 text-xs font-semibold text-navy-900 hover:bg-surface-100"
              >
                <MessageCircle className="h-3.5 w-3.5" /> WhatsApp Enquiry
              </a>
            </div>
          </div>
        )}

        {promotionalOffers.diwaliOffer.active ? (
          <div className="rounded-3xl border border-gold-500 bg-gold-100 p-8 shadow-soft space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-900 px-3 py-1 text-xs font-bold text-gold-400">
              Seasonal Offer
            </span>
            <h2 className="font-serif text-3xl font-bold text-navy-900">
              {promotionalOffers.diwaliOffer.title}
            </h2>
            <p className="text-sm text-charcoal-700">
              Contact the store for terms and eligible frames.
            </p>
          </div>
        ) : (
          <div className="rounded-3xl border border-surface-300 bg-surface-100 p-8 space-y-3">
            <h2 className="font-serif text-2xl font-bold text-navy-900">
              Seasonal Promotions
            </h2>
            <p className="text-sm text-charcoal-600">
              No additional seasonal promotions are currently active. Call{' '}
              <a href={`tel:${BUSINESS_CONFIG.primaryPhone}`} className="font-semibold underline">
                {BUSINESS_CONFIG.primaryPhone}
              </a>{' '}
              for latest in-store updates.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
