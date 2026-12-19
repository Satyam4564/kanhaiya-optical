'use client';

import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Calendar, CheckCircle2, Package, Search, XCircle } from 'lucide-react';
import { APPOINTMENT_SERVICES, ORDER_STATUS_STEPS } from '@/lib/constants';
import { formatInr } from '@/lib/pricing';

interface TrackedOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  city: string;
  state: string;
  deliveryMethod: string;
  paymentMethod: string;
  paymentStatus: string;
  orderStatus: string;
  totalInr: number;
  items: {
    id: string;
    productName: string;
    variantColor: string;
    quantity: number;
    lensPackageName: string | null;
  }[];
}

interface TrackedAppointment {
  id: string;
  bookingCode: string;
  patientName: string;
  serviceType: string;
  preferredDate: string;
  timeSlot: string;
  status: string;
}

export function TrackClient() {
  const sp = useSearchParams();
  const [code, setCode] = useState(sp.get('code') || '');
  const [phone, setPhone] = useState(sp.get('phone') || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [order, setOrder] = useState<TrackedOrder | null>(null);
  const [appointment, setAppointment] = useState<TrackedAppointment | null>(null);
  const [cancelling, setCancelling] = useState(false);

  async function runLookup(targetCode: string, targetPhone: string) {
    setError(null);
    setOrder(null);
    setAppointment(null);
    setLoading(true);
    try {
      const res = await fetch(
        `/api/track?code=${encodeURIComponent(targetCode)}&phone=${encodeURIComponent(targetPhone)}`
      );
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'No matching record found.');
      } else if (data.type === 'ORDER') {
        setOrder(data.order);
      } else if (data.type === 'APPOINTMENT') {
        setAppointment(data.appointment);
      }
    } catch {
      setError('Unable to look up status right now.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const c = sp.get('code');
    const p = sp.get('phone');
    if (c && p) {
      runLookup(c, p);
    }
  }, [sp]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await runLookup(code, phone);
  }

  async function handleCancelAppointment() {
    if (!appointment) return;
    setCancelling(true);
    try {
      const res = await fetch(`/api/appointments/${appointment.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'CANCELLED', phoneVerification: phone }),
      });
      if (res.ok) {
        setAppointment({ ...appointment, status: 'CANCELLED' });
      }
    } finally {
      setCancelling(false);
    }
  }

  return (
    <div className="space-y-8">
      <form
        onSubmit={handleSubmit}
        className="rounded-3xl border border-ivory-300 bg-white p-6 sm:p-8 shadow-card"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 items-end">
          <div className="sm:col-span-5">
            <label htmlFor="track-code" className="block text-xs font-semibold text-obsidian-700 mb-1">
              Order Number or Booking Code
            </label>
            <input
              id="track-code"
              type="text"
              required
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="ORD-8472K9 or KEC-2409A1"
              className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-3.5 py-3 font-mono text-sm uppercase"
            />
          </div>
          <div className="sm:col-span-4">
            <label htmlFor="track-phone" className="block text-xs font-semibold text-obsidian-700 mb-1">
              Registered Mobile Number
            </label>
            <input
              id="track-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="9829077889"
              className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-3.5 py-3 text-sm"
            />
          </div>
          <div className="sm:col-span-3">
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-800 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-900 transition-colors disabled:opacity-60"
            >
              <Search className="h-4 w-4" />
              {loading ? 'Checking...' : 'Check Status'}
            </button>
          </div>
        </div>
        <p className="mt-3 text-xs text-obsidian-500">
          Demo sample order: <span className="font-mono font-semibold">ORD-8472K9</span> · Phone:{' '}
          <span className="font-mono">9829077889</span>
        </p>
      </form>

      {error && (
        <div role="alert" className="rounded-2xl border border-red-300 bg-red-50 p-4 text-sm text-red-800">
          {error}
        </div>
      )}

      {order && (
        <div className="rounded-3xl border border-ivory-300 bg-white p-6 sm:p-8 shadow-soft space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ivory-200 pb-4">
            <div className="flex items-center gap-3">
              <Package className="h-6 w-6 text-emerald-800" />
              <div>
                <p className="font-mono text-sm font-bold text-emerald-900">{order.orderNumber}</p>
                <h2 className="font-serif text-2xl font-semibold text-obsidian-900">
                  {order.customerName} ({order.city})
                </h2>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-obsidian-500">Total Amount</p>
              <p className="font-serif text-2xl font-semibold text-obsidian-900">
                {formatInr(order.totalInr)}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
            {ORDER_STATUS_STEPS.map((step, idx) => {
              const currentIdx = ORDER_STATUS_STEPS.findIndex((s) => s.key === order.orderStatus);
              const reached = idx <= currentIdx;
              return (
                <div
                  key={step.key}
                  className={`rounded-2xl border p-3.5 ${
                    reached
                      ? 'border-emerald-700 bg-emerald-50 text-emerald-950'
                      : 'border-ivory-300 bg-ivory-50 text-obsidian-500'
                  }`}
                >
                  <div className="flex items-center gap-1.5 text-xs font-bold">
                    {reached && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700 shrink-0" />}
                    <span>{step.label}</span>
                  </div>
                  <p className="mt-1 text-[11px] leading-snug">{step.description}</p>
                </div>
              );
            })}
          </div>

          <div className="space-y-2 border-t border-ivory-200 pt-4">
            {order.items.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span>
                  {item.productName} ({item.variantColor}) × {item.quantity}
                </span>
                <span className="text-emerald-800 text-xs font-medium">
                  {item.lensPackageName || 'Frame Only'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {appointment && (
        <div className="rounded-3xl border border-ivory-300 bg-white p-6 sm:p-8 shadow-soft space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Calendar className="h-6 w-6 text-emerald-800" />
              <div>
                <p className="font-mono text-sm font-bold text-emerald-900">
                  {appointment.bookingCode}
                </p>
                <h2 className="font-serif text-2xl font-semibold text-obsidian-900">
                  {appointment.patientName}
                </h2>
              </div>
            </div>
            <span
              className={`rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider ${
                appointment.status === 'CANCELLED'
                  ? 'bg-red-100 text-red-800'
                  : 'bg-emerald-100 text-emerald-900'
              }`}
            >
              {appointment.status}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-2xl bg-ivory-50 p-4 text-sm">
            <div>
              <p className="text-xs text-obsidian-500">Clinical Service</p>
              <p className="font-semibold text-obsidian-900">
                {APPOINTMENT_SERVICES.find((s) => s.value === appointment.serviceType)?.label ||
                  appointment.serviceType}
              </p>
            </div>
            <div>
              <p className="text-xs text-obsidian-500">Date</p>
              <p className="font-semibold text-obsidian-900">{appointment.preferredDate}</p>
            </div>
            <div>
              <p className="text-xs text-obsidian-500">Time Slot</p>
              <p className="font-semibold text-obsidian-900">{appointment.timeSlot}</p>
            </div>
          </div>

          {appointment.status === 'CONFIRMED' && (
            <button
              type="button"
              disabled={cancelling}
              onClick={handleCancelAppointment}
              className="inline-flex items-center gap-1.5 rounded-full border border-red-300 px-5 py-2.5 text-xs font-semibold text-red-700 hover:bg-red-50 transition-colors"
            >
              <XCircle className="h-4 w-4" />
              {cancelling ? 'Cancelling...' : 'Cancel Appointment'}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
