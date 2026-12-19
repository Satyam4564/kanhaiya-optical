import React from 'react';
import type { Metadata } from 'next';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CLINIC_INFO } from '@/lib/constants';
import { AppointmentEnquiryForm } from '@/components/AppointmentEnquiryForm';

export const metadata: Metadata = {
  title: 'Contact Us | Optical Shop in Sector 44 Noida',
  description: `Visit ${CLINIC_INFO.name} at ${CLINIC_INFO.address}, call ${CLINIC_INFO.phone}, or submit an appointment enquiry.`,
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  const whatsappUrl = `https://wa.me/${CLINIC_INFO.whatsapp}?text=${encodeURIComponent(
    'Hello Kanhaiya Eye Care & Optical, I would like assistance with eyewear / eye exam booking.'
  )}`;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-emerald-800">
          Visit or Reach Out
        </p>
        <h1 className="mt-1 font-serif text-4xl sm:text-5xl font-semibold text-obsidian-900">
          Contact Kanhaiya Eye Care &amp; Optical
        </h1>
        <p className="mt-3 text-sm sm:text-base text-obsidian-600">
          Have a prescription question, want a frame held for an in-store try-on, or need corporate
          eye-screening info? Connect directly with our MI Road clinic.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-3xl border border-ivory-300 bg-obsidian-900 p-7 text-ivory-100 space-y-5">
            <h2 className="font-serif text-2xl font-semibold text-white">Clinic Directory</h2>
            <div className="space-y-4 text-sm text-ivory-200">
              <p className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-champagne-400 shrink-0 mt-0.5" />
                <span>
                  <strong className="block text-white">Store Address</strong>
                  <a
                    href={CLINIC_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    {CLINIC_INFO.address}
                  </a>
                </span>
              </p>
              <p className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-champagne-400 shrink-0 mt-0.5" />
                <span>
                  <strong className="block text-white">Contact Numbers</strong>
                  <a href={`tel:${CLINIC_INFO.phone}`} className="hover:underline block">
                    {CLINIC_INFO.phone}
                  </a>
                  <a href={`tel:${CLINIC_INFO.secondaryPhone}`} className="hover:underline block">
                    {CLINIC_INFO.secondaryPhone}
                  </a>
                </span>
              </p>
              <p className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-champagne-400 shrink-0 mt-0.5" />
                <span>
                  <strong className="block text-white">Clinic Desk Email</strong>
                  <a href={`mailto:${CLINIC_INFO.email}`} className="hover:underline">
                    {CLINIC_INFO.email}
                  </a>
                </span>
              </p>
              <p className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-champagne-400 shrink-0 mt-0.5" />
                <span>
                  <strong className="block text-white">Opening Hours</strong>
                  {CLINIC_INFO.hours}
                </span>
              </p>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-emerald-700 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-emerald-600 transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Prescription Desk
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <AppointmentEnquiryForm />
        </div>
      </div>
    </div>
  );
}
