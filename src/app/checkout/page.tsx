import React from 'react';
import type { Metadata } from 'next';
import { CheckoutClient } from '@/components/CheckoutClient';

export const metadata: Metadata = {
  title: 'Optical Checkout',
  description: 'Complete your eyewear & prescription lens order with Kanhaiya Eye Care & Optical.',
};

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-emerald-800">
          Secure Optical Checkout
        </p>
        <h1 className="mt-1 font-serif text-4xl font-semibold text-obsidian-900">
          Complete Your Eyewear Order
        </h1>
      </div>
      <CheckoutClient />
    </div>
  );
}
