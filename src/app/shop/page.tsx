import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { queryProducts } from '@/lib/catalog';
import { ShopCatalogClient } from '@/components/ShopCatalogClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Eyewear & Contact Lens Catalog',
  description:
    'Shop handcrafted acetate & beta-titanium eyeglasses, UV400 polarized sunglasses, daily silicone hydrogel contact lenses, and flexible kids eyewear.',
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; shape?: string; q?: string }>;
}) {
  const sp = await searchParams;
  const products = await queryProducts();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-emerald-800">
          Optical Boutique Collection
        </p>
        <h1 className="mt-1 font-serif text-4xl sm:text-5xl font-semibold text-obsidian-900">
          Eyewear &amp; Vision Catalog
        </h1>
        <p className="mt-3 text-sm sm:text-base text-obsidian-600">
          Select any frame to configure custom single-vision, blue-cut, photochromic, or HD
          progressive prescription lenses—or order frame-only for fitting at our clinic.
        </p>
      </div>

      <Suspense fallback={<div className="py-12 text-sm text-obsidian-500">Loading catalog...</div>}>
        <ShopCatalogClient
          initialProducts={products}
          initialCategory={sp.category || 'ALL'}
          initialShape={sp.shape || 'ALL'}
          initialQuery={sp.q || ''}
        />
      </Suspense>
    </div>
  );
}
