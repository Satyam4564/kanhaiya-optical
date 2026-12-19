'use client';

import React, { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';

const SERVICES = [
  'Frame with Blue Cut Lens',
  'Contact Lenses',
  'Sunglasses',
  'Sunglasses with Prescription Powers',
  'Eye Testing (Availability Enquiry)',
  'Spectacle Adjustment / Fitting',
];

const TIMES = [
  '10:00 AM – 12:00 PM',
  '12:00 PM – 03:00 PM',
  '03:00 PM – 06:00 PM',
  '06:00 PM – 09:00 PM',
];

export function AppointmentEnquiryForm() {
  const today = new Date().toISOString().split('T')[0];
  const [customerName, setCustomerName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [requestedDate, setRequestedDate] = useState(today);
  const [preferredTime, setPreferredTime] = useState(TIMES[0]);
  const [serviceType, setServiceType] = useState(SERVICES[0]);
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // honeypot
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch('/api/appointment-enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          phoneNumber,
          requestedDate,
          preferredTime,
          serviceType,
          message,
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Unable to submit enquiry.');
      } else {
        setSuccessMsg(data.message);
        setCustomerName('');
        setPhoneNumber('');
        setMessage('');
      }
    } catch {
      setError('Network error. Please call +91 7678304049 directly.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-surface-300 bg-white p-6 sm:p-8 shadow-soft space-y-4"
    >
      <h2 className="font-serif text-2xl font-bold text-navy-900">Appointment Enquiry Form</h2>
      <p className="text-xs text-charcoal-600">
        Submit your preferred visit details. Our store will contact you to confirm the appointment.
      </p>

      {/* Honeypot */}
      <input
        type="text"
        name="website"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="ae-name" className="block text-xs font-semibold text-charcoal-700 mb-1">
            Customer Name *
          </label>
          <input
            id="ae-name"
            type="text"
            required
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            className="w-full rounded-xl border border-surface-300 bg-surface-100 px-3.5 py-2.5 text-sm"
          />
        </div>
        <div>
          <label htmlFor="ae-phone" className="block text-xs font-semibold text-charcoal-700 mb-1">
            Mobile Number *
          </label>
          <input
            id="ae-phone"
            type="tel"
            required
            placeholder="7678304049"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            className="w-full rounded-xl border border-surface-300 bg-surface-100 px-3.5 py-2.5 text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="ae-date" className="block text-xs font-semibold text-charcoal-700 mb-1">
            Preferred Date *
          </label>
          <input
            id="ae-date"
            type="date"
            min={today}
            required
            value={requestedDate}
            onChange={(e) => setRequestedDate(e.target.value)}
            className="w-full rounded-xl border border-surface-300 bg-surface-100 px-3.5 py-2.5 text-sm"
          />
        </div>
        <div>
          <label htmlFor="ae-time" className="block text-xs font-semibold text-charcoal-700 mb-1">
            Preferred Time *
          </label>
          <select
            id="ae-time"
            value={preferredTime}
            onChange={(e) => setPreferredTime(e.target.value)}
            className="w-full rounded-xl border border-surface-300 bg-surface-100 px-3.5 py-2.5 text-sm"
          >
            {TIMES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="ae-service" className="block text-xs font-semibold text-charcoal-700 mb-1">
          Service Required *
        </label>
        <select
          id="ae-service"
          value={serviceType}
          onChange={(e) => setServiceType(e.target.value)}
          className="w-full rounded-xl border border-surface-300 bg-surface-100 px-3.5 py-2.5 text-sm"
        >
          {SERVICES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="ae-msg" className="block text-xs font-semibold text-charcoal-700 mb-1">
          Optional Message
        </label>
        <textarea
          id="ae-msg"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Any additional notes..."
          className="w-full rounded-xl border border-surface-300 bg-surface-100 px-3.5 py-2.5 text-sm"
        />
      </div>

      {error && (
        <div role="alert" className="rounded-xl border border-red-300 bg-red-50 px-4 py-2.5 text-xs text-red-800">
          {error}
        </div>
      )}

      {successMsg && (
        <div role="status" className="flex items-start gap-2 rounded-xl border border-optical-600/30 bg-optical-50 px-4 py-3 text-xs font-medium text-navy-900">
          <CheckCircle2 className="h-4 w-4 text-optical-600 shrink-0 mt-0.5" />
          <span>{successMsg}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy-900 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-optical-600 transition-colors disabled:opacity-60"
      >
        <Send className="h-4 w-4" />
        {submitting ? 'Submitting...' : 'Submit Appointment Enquiry'}
      </button>
    </form>
  );
}
