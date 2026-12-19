'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Calendar, CheckCircle2, Clock, MapPin, ShieldCheck, Stethoscope } from 'lucide-react';
import { APPOINTMENT_SERVICES, CLINIC_INFO, TIME_SLOTS } from '@/lib/constants';
import { formatInr } from '@/lib/pricing';

interface SlotStatus {
  timeSlot: string;
  available: boolean;
}

interface ConfirmedBooking {
  id: string;
  bookingCode: string;
  patientName: string;
  phone: string;
  serviceType: string;
  preferredDate: string;
  timeSlot: string;
}

export function BookExamClient() {
  const today = new Date().toISOString().split('T')[0];

  const [serviceType, setServiceType] = useState<string>(APPOINTMENT_SERVICES[0].value);
  const [preferredDate, setPreferredDate] = useState<string>(today);
  const [timeSlot, setTimeSlot] = useState<string>('');
  const [slots, setSlots] = useState<SlotStatus[]>(
    TIME_SLOTS.map((t) => ({ timeSlot: t, available: true }))
  );
  const [loadingSlots, setLoadingSlots] = useState(false);

  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');
  const [notes, setNotes] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<ConfirmedBooking | null>(null);

  useEffect(() => {
    let active = true;
    async function loadAvailability() {
      setLoadingSlots(true);
      try {
        const res = await fetch(`/api/appointments/availability?date=${preferredDate}`);
        if (res.ok) {
          const data = await res.json();
          if (active && Array.isArray(data.slots)) {
            setSlots(data.slots);
            const firstOpen = data.slots.find((s: SlotStatus) => s.available);
            setTimeSlot((prev) => {
              const stillAvailable = data.slots.some(
                (s: SlotStatus) => s.timeSlot === prev && s.available
              );
              return stillAvailable ? prev : firstOpen?.timeSlot || '';
            });
          }
        }
      } catch {
        // Keep default slots on transient error
      } finally {
        if (active) setLoadingSlots(false);
      }
    }
    loadAvailability();
    return () => {
      active = false;
    };
  }, [preferredDate]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!timeSlot) {
      setError('Please select an available clinic time slot.');
      return;
    }
    setSubmitting(true);

    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          patientName,
          phone,
          email,
          age: age ? Number(age) : null,
          serviceType,
          preferredDate,
          timeSlot,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Unable to book slot. Please verify your details.');
      } else {
        setConfirmed(data.appointment);
      }
    } catch {
      setError('Network error while booking. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmed) {
    const svc = APPOINTMENT_SERVICES.find((s) => s.value === confirmed.serviceType);
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border border-emerald-200 bg-white p-8 sm:p-10 shadow-elevated text-center space-y-6">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-800">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-800">
            Clinic Slot Confirmed
          </p>
          <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-obsidian-900">
            We Look Forward to Caring for Your Vision
          </h2>
        </div>

        <div className="rounded-2xl border border-ivory-300 bg-ivory-50 p-6 text-left space-y-3 text-sm">
          <div className="flex items-center justify-between border-b border-ivory-300 pb-3">
            <span className="text-obsidian-600">Booking Code</span>
            <span className="font-mono text-lg font-bold text-emerald-900">
              {confirmed.bookingCode}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-obsidian-600">Patient</span>
            <span className="font-semibold text-obsidian-900">{confirmed.patientName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-obsidian-600">Evaluation Type</span>
            <span className="font-semibold text-obsidian-900">{svc?.label}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-obsidian-600">Date &amp; Time</span>
            <span className="font-semibold text-obsidian-900">
              {confirmed.preferredDate} at {confirmed.timeSlot}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-obsidian-600">Clinic Location</span>
            <span className="font-medium text-obsidian-800 text-right">
              {CLINIC_INFO.address}, {CLINIC_INFO.city}
            </span>
          </div>
        </div>

        <p className="text-xs text-obsidian-600">
          Please arrive 5 minutes early and bring your current eyeglasses or contact lens box if
          applicable. You can view or manage this booking anytime using your Booking Code.
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href={`/track?code=${confirmed.bookingCode}&phone=${encodeURIComponent(confirmed.phone)}`}
            className="rounded-full bg-emerald-800 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-emerald-900 transition-colors"
          >
            View / Manage Booking
          </Link>
          <Link
            href="/shop"
            className="rounded-full border border-ivory-400 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-obsidian-800 hover:bg-ivory-200 transition-colors"
          >
            Browse Frames Meanwhile
          </Link>
        </div>
      </div>
    );
  }

  const selectedService = APPOINTMENT_SERVICES.find((s) => s.value === serviceType);

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-8 rounded-3xl border border-ivory-300 bg-white p-6 sm:p-8 shadow-soft space-y-7"
      >
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-emerald-800 mb-3">
            1. Choose Clinical Service
          </h2>
          <div className="grid grid-cols-1 gap-3">
            {APPOINTMENT_SERVICES.map((svc) => {
              const active = svc.value === serviceType;
              return (
                <button
                  key={svc.value}
                  type="button"
                  onClick={() => setServiceType(svc.value)}
                  className={`text-left rounded-2xl border p-4 transition-all ${
                    active
                      ? 'border-emerald-800 bg-emerald-50 ring-1 ring-emerald-800'
                      : 'border-ivory-300 bg-ivory-50 hover:border-obsidian-400'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-sm text-obsidian-900">{svc.label}</span>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="rounded-full bg-white border border-ivory-300 px-2.5 py-0.5 text-obsidian-600">
                        {svc.duration}
                      </span>
                      <span className="font-bold text-emerald-900">
                        {svc.feeInr === 0 ? 'Complimentary' : formatInr(svc.feeInr)}
                      </span>
                    </div>
                  </div>
                  <p className="mt-1.5 text-xs text-obsidian-600">{svc.description}</p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="appt-date"
              className="block text-xs font-semibold uppercase tracking-widest text-emerald-800 mb-2"
            >
              2. Preferred Date
            </label>
            <input
              id="appt-date"
              type="date"
              min={today}
              required
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-4 py-3 text-sm text-obsidian-900 focus:border-emerald-800 focus:outline-none"
            />
          </div>
          <div>
            <span className="block text-xs font-semibold uppercase tracking-widest text-emerald-800 mb-2">
              3. Available Time Slots {loadingSlots && '(Checking...)'}
            </span>
            <div className="grid grid-cols-3 gap-2">
              {slots.map((slot) => {
                const active = timeSlot === slot.timeSlot;
                return (
                  <button
                    key={slot.timeSlot}
                    type="button"
                    disabled={!slot.available}
                    onClick={() => setTimeSlot(slot.timeSlot)}
                    className={`rounded-xl border px-2 py-2 text-xs font-medium transition-colors ${
                      !slot.available
                        ? 'border-ivory-200 bg-ivory-100 text-obsidian-400 line-through cursor-not-allowed'
                        : active
                        ? 'border-emerald-800 bg-emerald-800 text-white font-semibold'
                        : 'border-ivory-300 bg-white text-obsidian-800 hover:border-emerald-700'
                    }`}
                  >
                    {slot.timeSlot}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-emerald-800">
            4. Patient Details
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="patient-name" className="block text-xs font-semibold text-obsidian-700 mb-1">
                Patient Full Name *
              </label>
              <input
                id="patient-name"
                type="text"
                required
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                placeholder="e.g., Priya Sharma"
                className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label htmlFor="patient-phone" className="block text-xs font-semibold text-obsidian-700 mb-1">
                Mobile Number (10 digits) *
              </label>
              <input
                id="patient-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="9829045120"
                className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label htmlFor="patient-email" className="block text-xs font-semibold text-obsidian-700 mb-1">
                Email (Optional)
              </label>
              <input
                id="patient-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="priya@example.com"
                className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label htmlFor="patient-age" className="block text-xs font-semibold text-obsidian-700 mb-1">
                Patient Age (Optional)
              </label>
              <input
                id="patient-age"
                type="number"
                min={2}
                max={110}
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="28"
                className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>
          <div>
            <label htmlFor="patient-notes" className="block text-xs font-semibold text-obsidian-700 mb-1">
              Vision Symptoms or Notes (Optional)
            </label>
            <textarea
              id="patient-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., Night driving glare, screen headaches, or bringing old prescription"
              className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-sm"
            />
          </div>
        </div>

        {error && (
          <div role="alert" className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-xs font-medium text-red-800">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-full bg-emerald-800 px-8 py-4 text-sm font-bold uppercase tracking-wider text-white shadow-soft hover:bg-emerald-900 transition-colors disabled:opacity-60"
        >
          {submitting ? 'Confirming Slot...' : 'Confirm Eye Exam Appointment'}
        </button>
      </form>

      <aside className="lg:col-span-4 space-y-5">
        <div className="rounded-3xl border border-ivory-300 bg-obsidian-900 p-6 text-ivory-100 space-y-4">
          <div className="flex items-center gap-2 text-champagne-400 text-xs font-semibold uppercase tracking-widest">
            <Stethoscope className="h-4 w-4" />
            Appointment Summary
          </div>
          <div>
            <p className="font-serif text-2xl font-semibold text-white">
              {selectedService?.label}
            </p>
            <p className="text-xs text-ivory-300 mt-1">{selectedService?.description}</p>
          </div>
          <div className="border-t border-obsidian-700 pt-4 space-y-2 text-xs">
            <p className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-champagne-400" />
              <span>Date: {preferredDate}</span>
            </p>
            <p className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-champagne-400" />
              <span>Time: {timeSlot || 'Select a slot'}</span>
            </p>
            <p className="flex items-start gap-2">
              <MapPin className="h-4 w-4 text-champagne-400 shrink-0 mt-0.5" />
              <span>
                {CLINIC_INFO.address}, {CLINIC_INFO.city}
              </span>
            </p>
          </div>
          <div className="rounded-xl bg-emerald-900/50 border border-emerald-700 p-3.5 text-xs text-emerald-100 flex items-start gap-2">
            <ShieldCheck className="h-4 w-4 text-champagne-400 shrink-0 mt-0.5" />
            <span>
              Eye exam consultation fee is 100% waived when you purchase any complete prescription
              eyewear pair on the same visit.
            </span>
          </div>
        </div>
      </aside>
    </div>
  );
}
