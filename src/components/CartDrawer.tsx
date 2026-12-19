'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Minus, Plus, ShoppingBag, Trash2, X, ArrowRight, ShieldCheck } from 'lucide-react';
import { useCart } from './CartProvider';
import { formatInr } from '@/lib/pricing';

export function CartDrawer() {
  const { items, isDrawerOpen, closeDrawer, updateQuantity, removeItem, merchandiseTotal } =
    useCart();

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-obsidian-950/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      onClick={closeDrawer}
    >
      <div
        className="relative flex h-full w-full max-w-md flex-col bg-ivory-50 shadow-elevated border-l border-ivory-300"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-ivory-300 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-emerald-800" />
            <h2 id="cart-drawer-title" className="font-serif text-xl font-semibold text-obsidian-900">
              Your Optical Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            className="rounded-full p-2 text-obsidian-600 hover:bg-ivory-200 hover:text-obsidian-900 transition-colors"
            aria-label="Close bag"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="rounded-full bg-ivory-200 p-4 mb-4">
                <ShoppingBag className="h-8 w-8 text-obsidian-500" />
              </div>
              <p className="font-serif text-xl text-obsidian-900 mb-1">Your bag is currently empty</p>
              <p className="text-sm text-obsidian-600 max-w-xs mb-6">
                Explore handcrafted frames, prescription lenses, and daily contact lenses tailored to your vision.
              </p>
              <Link
                href="/shop"
                onClick={closeDrawer}
                className="inline-flex items-center gap-2 rounded-full bg-emerald-800 px-6 py-3 text-sm font-semibold text-ivory-50 hover:bg-emerald-900 transition-colors"
              >
                Browse Eyewear <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            items.map((item) => {
              const lineUnit = item.unitPriceInr + item.lensPriceInr;
              return (
                <div
                  key={item.cartKey}
                  className="flex gap-4 rounded-2xl border border-ivory-300 bg-white p-3.5 shadow-card"
                >
                  <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-ivory-100">
                    <Image
                      src={item.imageUrl}
                      alt={item.name}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[11px] font-medium uppercase tracking-wider text-emerald-800">
                          {item.brand}
                        </p>
                        <Link
                          href={`/shop/${item.slug}`}
                          onClick={closeDrawer}
                          className="font-medium text-sm text-obsidian-900 hover:text-emerald-800 line-clamp-1"
                        >
                          {item.name}
                        </Link>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.cartKey)}
                        className="text-obsidian-500 hover:text-red-600 p-1"
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="text-xs text-obsidian-600 mt-0.5">Color: {item.variantColor}</p>
                    <p className="text-xs text-obsidian-700 mt-0.5">
                      {item.lensPackageName
                        ? `Lens: ${item.lensPackageName}`
                        : item.visionType === 'FRAME_ONLY'
                        ? 'Frame Only'
                        : item.visionType}
                    </p>
                    {item.prescription && (
                      <p className="text-[11px] font-mono text-emerald-900 bg-emerald-50 rounded px-1.5 py-0.5 mt-1 w-fit">
                        {item.prescription.mode === 'MANUAL'
                          ? `Rx Attached (PD ${item.prescription.pd || 'Std'})`
                          : item.prescription.mode === 'CLINIC_EXAM'
                          ? 'Rx via Clinic Eye Exam'
                          : 'Rx to be shared post-order'}
                      </p>
                    )}
                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-ivory-300 bg-ivory-50">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.cartKey, item.quantity - 1)}
                          className="px-2.5 py-1 text-obsidian-700 hover:text-obsidian-900"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="px-2 text-xs font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.cartKey, item.quantity + 1)}
                          className="px-2.5 py-1 text-obsidian-700 hover:text-obsidian-900"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="text-sm font-semibold text-obsidian-900 tabular-nums">
                        {formatInr(lineUnit * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-ivory-300 bg-white px-6 py-5 space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-obsidian-600">Estimated Total</span>
              <span className="font-serif text-2xl font-semibold text-obsidian-900 tabular-nums">
                {formatInr(merchandiseTotal)}
              </span>
            </div>
            <p className="flex items-center gap-1.5 text-xs text-emerald-800">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              Complimentary delivery above ₹1,999 &amp; 1-year optical warranty included.
            </p>
            <div className="grid grid-cols-2 gap-3">
              <Link
                href="/shop"
                onClick={closeDrawer}
                className="flex items-center justify-center rounded-full border border-ivory-400 px-4 py-3 text-xs font-semibold text-obsidian-800 hover:bg-ivory-100 transition-colors"
              >
                Continue Shopping
              </Link>
              <Link
                href="/checkout"
                onClick={closeDrawer}
                className="flex items-center justify-center gap-1.5 rounded-full bg-emerald-800 px-4 py-3 text-xs font-semibold text-ivory-50 hover:bg-emerald-900 transition-colors"
              >
                Checkout <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
