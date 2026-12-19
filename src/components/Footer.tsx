import React from 'react';
import Link from 'next/link';
import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BUSINESS_CONFIG } from '@/config/business';

export function Footer() {
  const whatsappUrl = `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}`;

  return (
    <footer className="bg-navy-950 text-surface-200 border-t border-navy-800">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4">
            <BrandLogo inverted />
            <p className="text-sm text-surface-300 leading-relaxed max-w-sm">
              {BUSINESS_CONFIG.name} — Optical Store &amp; Eyewear Shop in Sector-44, Noida.
            </p>
            <div className="space-y-2.5 text-xs text-surface-300">
              <p className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-gold-400 shrink-0 mt-0.5" />
                <a
                  href={BUSINESS_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline"
                >
                  {BUSINESS_CONFIG.address}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-gold-400 shrink-0" />
                <span>
                  <a href={`tel:${BUSINESS_CONFIG.primaryPhone}`} className="hover:text-white">
                    {BUSINESS_CONFIG.primaryPhone}
                  </a>{' '}
                  /{' '}
                  <a href={`tel:${BUSINESS_CONFIG.secondaryPhone}`} className="hover:text-white">
                    {BUSINESS_CONFIG.secondaryPhone}
                  </a>
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-gold-400 shrink-0" />
                <span>Daily: {BUSINESS_CONFIG.hoursDisplay}</span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-gold-400">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm text-surface-300">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li><Link href="/about" className="hover:text-white">About Us</Link></li>
              <li><Link href="/services" className="hover:text-white">Optical Services</Link></li>
              <li><Link href="/eye-testing" className="hover:text-white">Eye Testing</Link></li>
              <li><Link href="/lenses-and-frames" className="hover:text-white">Lenses &amp; Frames</Link></li>
              <li><Link href="/offers" className="hover:text-white">Special Offers</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact Us</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-gold-400">
              Direct Enquiry
            </h3>
            <p className="text-sm text-surface-300">
              Message us on WhatsApp or call our Sector-44, Noida store for frame availability,
              blue-cut lens options, or directions.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-optical-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-optical-700 transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp: {BUSINESS_CONFIG.primaryPhone}
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-navy-800 pt-8 text-xs text-surface-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {BUSINESS_CONFIG.name}. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
