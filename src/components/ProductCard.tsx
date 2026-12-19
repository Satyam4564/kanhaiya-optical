'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Star, ArrowUpRight, Ruler } from 'lucide-react';
import { formatInr } from '@/lib/pricing';
import type { ProductDTO } from '@/lib/types';

const BADGE_LABEL: Record<string, string> = {
  BESTSELLER: 'Bestseller',
  NEW_ARRIVAL: 'New Arrival',
  CLINICAL_PICK: 'Optometrist Pick',
  LIMITED: 'Limited Edition',
};

export function ProductCard({ product }: { product: ProductDTO }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeVariant = product.variants[activeIdx] ?? {
    name: 'Signature',
    hex: '#121820',
    imageUrl: product.imageUrl,
  };

  const discountPct =
    product.compareAtInr && product.compareAtInr > product.priceInr
      ? Math.round(((product.compareAtInr - product.priceInr) / product.compareAtInr) * 100)
      : null;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-ivory-300 bg-white shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft">
      <Link
        href={`/shop/${product.slug}`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-ivory-100"
      >
        <Image
          src={activeVariant.imageUrl || product.imageUrl}
          alt={`${product.name} in ${activeVariant.name}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {product.badge && (
            <span className="rounded-full bg-obsidian-900/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-ivory-50 backdrop-blur-xs">
              {BADGE_LABEL[product.badge] || product.badge}
            </span>
          )}
          {discountPct && (
            <span className="rounded-full bg-champagne-500 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-obsidian-950">
              {discountPct}% Off
            </span>
          )}
        </div>
        {product.stockCount === 0 && (
          <div className="absolute inset-0 flex items-center justify-center bg-obsidian-950/50">
            <span className="rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-obsidian-900">
              Out of Stock
            </span>
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-semibold uppercase tracking-wider text-emerald-800">
            {product.brand}
          </span>
          <span className="inline-flex items-center gap-1 text-obsidian-700 font-medium">
            <Star className="h-3.5 w-3.5 fill-champagne-500 text-champagne-500" />
            {product.avgRating?.toFixed(1) || '5.0'}
          </span>
        </div>

        <Link href={`/shop/${product.slug}`} className="mt-1.5 block">
          <h3 className="font-serif text-xl font-semibold text-obsidian-900 group-hover:text-emerald-800 transition-colors">
            {product.name}
          </h3>
        </Link>

        <p className="mt-1 flex items-center gap-1.5 text-xs text-obsidian-600">
          <Ruler className="h-3.5 w-3.5 text-obsidian-400" />
          <span>{product.fitSize}</span>
          {product.lensWidthMm > 20 && (
            <span className="font-mono text-[11px] text-obsidian-500">
              · {product.lensWidthMm}-{product.bridgeWidthMm}-{product.templeLengthMm}
            </span>
          )}
        </p>

        {/* Color Swatches */}
        {product.variants.length > 0 && (
          <div className="mt-3.5 flex items-center gap-2">
            {product.variants.map((variant, idx) => (
              <button
                key={variant.name}
                type="button"
                onClick={() => setActiveIdx(idx)}
                title={variant.name}
                aria-label={`Select color ${variant.name}`}
                aria-pressed={activeIdx === idx}
                className={`h-5 w-5 rounded-full border transition-transform ${
                  activeIdx === idx
                    ? 'scale-110 border-obsidian-900 ring-2 ring-emerald-700 ring-offset-1'
                    : 'border-ivory-400 hover:scale-105'
                }`}
                style={{ backgroundColor: variant.hex }}
              />
            ))}
            <span className="text-[11px] text-obsidian-500 truncate ml-1">
              {activeVariant.name}
            </span>
          </div>
        )}

        <div className="mt-auto pt-4 flex items-center justify-between border-t border-ivory-200 mt-4">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-obsidian-900 tabular-nums">
              {formatInr(product.priceInr)}
            </span>
            {product.compareAtInr && product.compareAtInr > product.priceInr && (
              <span className="text-xs text-obsidian-500 line-through tabular-nums">
                {formatInr(product.compareAtInr)}
              </span>
            )}
          </div>
          <Link
            href={`/shop/${product.slug}`}
            className="inline-flex items-center gap-1 rounded-full bg-ivory-200 px-3.5 py-2 text-xs font-semibold text-obsidian-900 hover:bg-emerald-800 hover:text-ivory-50 transition-colors"
          >
            Configure <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
