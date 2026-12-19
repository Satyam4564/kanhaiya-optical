'use client';

import React, { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';

export function ContactFormClient() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Prescription & Frame Advice');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, email, subject, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Unable to send message.');
      } else {
        setSent(true);
        setName('');
        setPhone('');
        setEmail('');
        setMessage('');
      }
    } catch {
      setError('Network error while sending message.');
    } finally {
      setSubmitting(false);
    }
  }

  if (sent) {
    return (
      <div className="rounded-3xl border border-emerald-200 bg-white p-8 text-center shadow-card space-y-4">
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-800" />
        <h2 className="font-serif text-3xl font-semibold text-obsidian-900">Message Received</h2>
        <p className="text-sm text-obsidian-600">
          Our clinic optician team will call or email you within 2 business hours.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="rounded-full border border-ivory-400 px-5 py-2 text-xs font-semibold text-obsidian-800 hover:bg-ivory-200"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-ivory-300 bg-white p-6 sm:p-8 shadow-soft space-y-4"
    >
      <h2 className="font-serif text-2xl font-semibold text-obsidian-900">Send Us a Message</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="cnt-name" className="block text-xs font-semibold text-obsidian-700 mb-1">
            Full Name *
          </label>
          <input
            id="cnt-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-sm"
          />
        </div>
        <div>
          <label htmlFor="cnt-phone" className="block text-xs font-semibold text-obsidian-700 mb-1">
            Mobile Number *
          </label>
          <input
            id="cnt-phone"
            type="tel"
            required
            placeholder="9829045120"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="cnt-email" className="block text-xs font-semibold text-obsidian-700 mb-1">
            Email Address *
          </label>
          <input
            id="cnt-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-sm"
          />
        </div>
        <div>
          <label htmlFor="cnt-subject" className="block text-xs font-semibold text-obsidian-700 mb-1">
            Topic *
          </label>
          <select
            id="cnt-subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-sm"
          >
            <option>Prescription &amp; Frame Advice</option>
            <option>Order Status / Lens Lab</option>
            <option>Contact Lens Consultation</option>
            <option>Corporate Eye Screening Camp</option>
            <option>Warranty &amp; Frame Repair</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="cnt-msg" className="block text-xs font-semibold text-obsidian-700 mb-1">
          Message *
        </label>
        <textarea
          id="cnt-msg"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us how our optometrists or stylists can assist you..."
          className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-sm"
        />
      </div>

      {error && (
        <div role="alert" className="rounded-xl border border-red-300 bg-red-50 px-4 py-2.5 text-xs text-red-800">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-800 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-emerald-900 transition-colors disabled:opacity-60"
      >
        <Send className="h-4 w-4" />
        {submitting ? 'Sending...' : 'Send Inquiry'}
      </button>
    </form>
  );
}
