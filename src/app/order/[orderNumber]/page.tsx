import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CheckCircle2, MapPin, PackageCheck, ShieldCheck } from 'lucide-react';
import { prisma } from '@/lib/prisma';
import { formatInr } from '@/lib/pricing';
import { CLINIC_INFO, ORDER_STATUS_STEPS } from '@/lib/constants';

export const dynamic = 'force-dynamic';

export default async function OrderConfirmationPage({
  params,
}: {
  params: Promise<{ orderNumber: string }>;
}) {
  const { orderNumber } = await params;
  const order = await prisma.order.findUnique({
    where: { orderNumber: orderNumber.toUpperCase() },
    include: { items: true },
  });

  if (!order) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <div className="rounded-3xl border border-emerald-200 bg-white p-8 sm:p-10 shadow-elevated space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-ivory-200 pb-6">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-800">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-emerald-800">
                Order Confirmed
              </p>
              <h1 className="font-serif text-3xl font-semibold text-obsidian-900">
                Thank You, {order.customerName}
              </h1>
              <p className="text-sm text-obsidian-600 mt-1">
                Reference <span className="font-mono font-bold text-obsidian-900">{order.orderNumber}</span>
              </p>
            </div>
          </div>
          <div className="text-left sm:text-right">
            <p className="text-xs text-obsidian-500">Order Total</p>
            <p className="font-serif text-3xl font-semibold text-obsidian-900 tabular-nums">
              {formatInr(order.totalInr)}
            </p>
          </div>
        </div>

        {/* Status Bar */}
        <div className="rounded-2xl bg-ivory-50 border border-ivory-300 p-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-obsidian-700 mb-3 flex items-center gap-1.5">
            <PackageCheck className="h-4 w-4 text-emerald-800" />
            Current Lab &amp; Fulfillment Stage:{' '}
            <span className="text-emerald-900">{order.orderStatus.replace('_', ' ')}</span>
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {ORDER_STATUS_STEPS.map((step, idx) => {
              const currentIdx = ORDER_STATUS_STEPS.findIndex((s) => s.key === order.orderStatus);
              const done = idx <= currentIdx;
              return (
                <div
                  key={step.key}
                  className={`rounded-xl border p-2.5 text-xs ${
                    done
                      ? 'border-emerald-700 bg-emerald-50 text-emerald-950 font-semibold'
                      : 'border-ivory-300 bg-white text-obsidian-500'
                  }`}
                >
                  <p className="truncate">{step.label}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Items */}
        <div className="space-y-3">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-obsidian-700">
            Eyewear &amp; Lens Specifications
          </h2>
          {order.items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-ivory-300 bg-white p-4 text-sm"
            >
              <div>
                <p className="font-semibold text-obsidian-900">
                  {item.productName} × {item.quantity}
                </p>
                <p className="text-xs text-obsidian-600">Finish: {item.variantColor}</p>
                <p className="text-xs text-emerald-800">
                  {item.lensPackageName ? `Lens: ${item.lensPackageName}` : 'Frame Only'}
                </p>
              </div>
              <p className="font-bold text-obsidian-900 tabular-nums">
                {formatInr((item.unitPriceInr + item.lensPriceInr) * item.quantity)}
              </p>
            </div>
          ))}
        </div>

        {/* Delivery & Clinic Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-ivory-200 pt-5 text-xs text-obsidian-700">
          <div className="rounded-xl bg-ivory-100 p-4 space-y-1">
            <p className="font-semibold text-obsidian-900 flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-emerald-800" />
              {order.deliveryMethod === 'STORE_PICKUP' ? 'Clinic Pickup Location' : 'Delivery Address'}
            </p>
            <p>{order.addressLine}</p>
            <p>
              {order.city}, {order.state} – {order.pincode}
            </p>
          </div>
          <div className="rounded-xl bg-ivory-100 p-4 space-y-1">
            <p className="font-semibold text-obsidian-900 flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-emerald-800" />
              Need Prescription Assistance?
            </p>
            <p>
              WhatsApp your Rx card to{' '}
              <span className="font-semibold">{CLINIC_INFO.phone}</span> quoting{' '}
              <span className="font-mono font-bold">{order.orderNumber}</span>.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href={`/track?code=${order.orderNumber}&phone=${encodeURIComponent(order.phone)}`}
            className="rounded-full bg-emerald-800 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-emerald-900 transition-colors"
          >
            Track Live Lab Status
          </Link>
          <Link
            href="/shop"
            className="rounded-full border border-ivory-400 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-obsidian-800 hover:bg-ivory-200 transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
