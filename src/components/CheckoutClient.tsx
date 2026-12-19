'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { CheckCircle2, Lock, ShoppingBag, Store, Tag, Truck } from 'lucide-react';
import { useCart } from './CartProvider';
import { calculateOrderPricing, formatInr } from '@/lib/pricing';
import { CLINIC_INFO, PROMO_CODES } from '@/lib/constants';

export function CheckoutClient() {
  const router = useRouter();
  const { items, clearCart } = useCart();

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [addressLine, setAddressLine] = useState('');
  const [city, setCity] = useState('Jaipur');
  const [state, setState] = useState('Rajasthan');
  const [pincode, setPincode] = useState('302001');
  const [deliveryMethod, setDeliveryMethod] = useState<'HOME_DELIVERY' | 'STORE_PICKUP'>(
    'HOME_DELIVERY'
  );
  const [paymentMethod, setPaymentMethod] = useState<
    'UPI_ON_DELIVERY' | 'PAY_AT_STORE' | 'CARD_ONLINE'
  >('UPI_ON_DELIVERY');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState('');
  const [promoMessage, setPromoMessage] = useState<string | null>(null);
  const [notes, setNotes] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const pricing = calculateOrderPricing(
    items.map((i) => ({
      unitPriceInr: i.unitPriceInr,
      lensPriceInr: i.lensPriceInr,
      quantity: i.quantity,
    })),
    deliveryMethod,
    appliedPromo
  );

  function handleApplyPromo() {
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    const rule = PROMO_CODES[code];
    const merch = pricing.subtotalInr + pricing.lensTotalInr;
    if (!rule) {
      setPromoMessage('Invalid code. Try KANHAIYA10 or FIRSTEYE.');
      return;
    }
    if (merch < rule.minOrderInr) {
      setPromoMessage(`Requires minimum order of ${formatInr(rule.minOrderInr)}.`);
      return;
    }
    setAppliedPromo(code);
    setPromoMessage(`Applied ${code}: ${rule.label}`);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (items.length === 0) {
      setError('Your bag is empty.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          phone,
          email,
          addressLine:
            deliveryMethod === 'STORE_PICKUP'
              ? `${CLINIC_INFO.address} (In-Clinic Pickup)`
              : addressLine,
          city,
          state,
          pincode,
          deliveryMethod,
          paymentMethod,
          promoCode: appliedPromo,
          notes,
          items: items.map((item) => ({
            productId: item.productId,
            variantColor: item.variantColor,
            quantity: item.quantity,
            visionType: item.visionType,
            lensPackageId: item.lensPackageId,
            prescription: item.prescription,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not complete checkout. Please review your details.');
      } else {
        clearCart();
        router.push(`/order/${data.order.orderNumber}`);
      }
    } catch {
      setError('Network error during checkout. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="rounded-3xl border border-ivory-300 bg-white p-12 text-center shadow-card">
        <ShoppingBag className="mx-auto h-10 w-10 text-obsidian-400 mb-3" />
        <h2 className="font-serif text-3xl font-semibold text-obsidian-900">Your Optical Bag is Empty</h2>
        <p className="mt-2 text-sm text-obsidian-600">
          Browse our handcrafted frames, sunglasses, or contact lenses to get started.
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-block rounded-full bg-emerald-800 px-7 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-emerald-900 transition-colors"
        >
          Explore Eyewear
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-7 rounded-3xl border border-ivory-300 bg-white p-6 sm:p-8 shadow-soft space-y-7"
      >
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-emerald-800 mb-3">
            1. Fulfillment Method
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setDeliveryMethod('HOME_DELIVERY')}
              className={`text-left rounded-2xl border p-4 transition-all ${
                deliveryMethod === 'HOME_DELIVERY'
                  ? 'border-emerald-800 bg-emerald-50 ring-1 ring-emerald-800'
                  : 'border-ivory-300 bg-ivory-50'
              }`}
            >
              <div className="flex items-center gap-2 font-semibold text-sm text-obsidian-900">
                <Truck className="h-4 w-4 text-emerald-800" />
                Insured Home Delivery
              </div>
              <p className="mt-1 text-xs text-obsidian-600">
                Free across India above ₹1,999 (₹120 standard).
              </p>
            </button>
            <button
              type="button"
              onClick={() => {
                setDeliveryMethod('STORE_PICKUP');
                setPaymentMethod('PAY_AT_STORE');
              }}
              className={`text-left rounded-2xl border p-4 transition-all ${
                deliveryMethod === 'STORE_PICKUP'
                  ? 'border-emerald-800 bg-emerald-50 ring-1 ring-emerald-800'
                  : 'border-ivory-300 bg-ivory-50'
              }`}
            >
              <div className="flex items-center gap-2 font-semibold text-sm text-obsidian-900">
                <Store className="h-4 w-4 text-emerald-800" />
                Pickup &amp; Custom Fit at Clinic
              </div>
              <p className="mt-1 text-xs text-obsidian-600">
                MI Road, Jaipur — includes free nose-pad &amp; temple fit.
              </p>
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-emerald-800">
            2. Contact &amp; Address Details
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="chk-name" className="block text-xs font-semibold text-obsidian-700 mb-1">
                Full Name *
              </label>
              <input
                id="chk-name"
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label htmlFor="chk-phone" className="block text-xs font-semibold text-obsidian-700 mb-1">
                Mobile Number *
              </label>
              <input
                id="chk-phone"
                type="tel"
                required
                placeholder="9829045120"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>

          <div>
            <label htmlFor="chk-email" className="block text-xs font-semibold text-obsidian-700 mb-1">
              Email Address (for Invoice &amp; Tracking) *
            </label>
            <input
              id="chk-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-sm"
            />
          </div>

          {deliveryMethod === 'HOME_DELIVERY' && (
            <>
              <div>
                <label htmlFor="chk-address" className="block text-xs font-semibold text-obsidian-700 mb-1">
                  Street Address / Flat / Landmark *
                </label>
                <input
                  id="chk-address"
                  type="text"
                  required
                  value={addressLine}
                  onChange={(e) => setAddressLine(e.target.value)}
                  className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="chk-city" className="block text-xs font-semibold text-obsidian-700 mb-1">
                    City *
                  </label>
                  <input
                    id="chk-city"
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="chk-state" className="block text-xs font-semibold text-obsidian-700 mb-1">
                    State *
                  </label>
                  <input
                    id="chk-state"
                    type="text"
                    required
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="chk-pin" className="block text-xs font-semibold text-obsidian-700 mb-1">
                    6-Digit PIN Code *
                  </label>
                  <input
                    id="chk-pin"
                    type="text"
                    required
                    pattern="\d{6}"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>
            </>
          )}
        </div>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-emerald-800 mb-3">
            3. Payment Preference
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {[
              { value: 'UPI_ON_DELIVERY', label: 'UPI / QR on Delivery' },
              { value: 'PAY_AT_STORE', label: 'Pay at Clinic Counter' },
              { value: 'CARD_ONLINE', label: 'Instant Online / Card' },
            ].map((pm) => (
              <button
                key={pm.value}
                type="button"
                onClick={() =>
                  setPaymentMethod(pm.value as 'UPI_ON_DELIVERY' | 'PAY_AT_STORE' | 'CARD_ONLINE')
                }
                className={`rounded-xl border px-3.5 py-3 text-xs font-semibold text-center transition-all ${
                  paymentMethod === pm.value
                    ? 'border-emerald-800 bg-emerald-50 text-emerald-950 ring-1 ring-emerald-800'
                    : 'border-ivory-300 bg-white text-obsidian-700'
                }`}
              >
                {pm.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="chk-notes" className="block text-xs font-semibold text-obsidian-700 mb-1">
            Optician / Delivery Notes (Optional)
          </label>
          <textarea
            id="chk-notes"
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Any specific pupillary distance, tint preference, or delivery timing..."
            className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-sm"
          />
        </div>

        {error && (
          <div role="alert" className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-xs font-medium text-red-800">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-emerald-800 px-8 py-4 text-sm font-bold uppercase tracking-wider text-white shadow-soft hover:bg-emerald-900 transition-colors disabled:opacity-60"
        >
          <Lock className="h-4 w-4" />
          {submitting ? 'Processing Order...' : `Place Optical Order · ${formatInr(pricing.totalInr)}`}
        </button>
      </form>

      {/* Order Summary */}
      <aside className="lg:col-span-5 space-y-5">
        <div className="rounded-3xl border border-ivory-300 bg-white p-6 shadow-card space-y-5">
          <h2 className="font-serif text-2xl font-semibold text-obsidian-900">Order Summary</h2>

          <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
            {items.map((item) => (
              <div key={item.cartKey} className="flex gap-3 border-b border-ivory-200 pb-3">
                <div className="relative h-14 w-16 shrink-0 overflow-hidden rounded-lg bg-ivory-100">
                  <Image
                    src={item.imageUrl}
                    alt={item.name}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0 text-xs">
                  <p className="font-semibold text-obsidian-900 truncate">{item.name}</p>
                  <p className="text-obsidian-600">
                    {item.variantColor} · Qty {item.quantity}
                  </p>
                  <p className="text-obsidian-500 truncate">
                    {item.lensPackageName || 'Frame Only'}
                  </p>
                </div>
                <p className="text-xs font-bold text-obsidian-900 tabular-nums">
                  {formatInr((item.unitPriceInr + item.lensPriceInr) * item.quantity)}
                </p>
              </div>
            ))}
          </div>

          {/* Promo Code */}
          <div className="space-y-2">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-obsidian-400" />
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Promo code (KANHAIYA10)"
                  aria-label="Promo code"
                  className="w-full rounded-xl border border-ivory-300 bg-ivory-50 py-2 pl-9 pr-3 text-xs uppercase"
                />
              </div>
              <button
                type="button"
                onClick={handleApplyPromo}
                className="rounded-xl bg-obsidian-900 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 transition-colors"
              >
                Apply
              </button>
            </div>
            {promoMessage && (
              <p className="text-xs text-emerald-800 font-medium flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5" /> {promoMessage}
              </p>
            )}
          </div>

          <div className="space-y-2 border-t border-ivory-200 pt-4 text-sm">
            <div className="flex justify-between text-obsidian-600">
              <span>Frames &amp; Products</span>
              <span className="tabular-nums">{formatInr(pricing.subtotalInr)}</span>
            </div>
            <div className="flex justify-between text-obsidian-600">
              <span>Custom Optical Lenses</span>
              <span className="tabular-nums">{formatInr(pricing.lensTotalInr)}</span>
            </div>
            {pricing.discountInr > 0 && (
              <div className="flex justify-between text-emerald-800 font-medium">
                <span>Promo Discount ({pricing.appliedPromo})</span>
                <span className="tabular-nums">-{formatInr(pricing.discountInr)}</span>
              </div>
            )}
            <div className="flex justify-between text-obsidian-600">
              <span>Insured Shipping</span>
              <span className="tabular-nums">
                {pricing.shippingInr === 0 ? 'FREE' : formatInr(pricing.shippingInr)}
              </span>
            </div>
            <div className="flex justify-between border-t border-ivory-300 pt-3 font-serif text-2xl font-semibold text-obsidian-900">
              <span>Total (Incl. GST)</span>
              <span className="tabular-nums">{formatInr(pricing.totalInr)}</span>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
