'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Phone, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BUSINESS_CONFIG } from '@/config/business';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/lenses-and-frames', label: 'Lenses & Frames' },
  { href: '/offers', label: 'Offers' },
  { href: '/contact', label: 'Contact' },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-surface-300 bg-white/95 backdrop-blur-md">
      <div className="bg-navy-900 text-surface-100 text-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
          <p className="truncate">
            {BUSINESS_CONFIG.address} · Open Daily {BUSINESS_CONFIG.hoursDisplay}
          </p>
          <div className="hidden md:flex items-center gap-4 shrink-0">
            <a href={`tel:${BUSINESS_CONFIG.primaryPhone}`} className="hover:text-gold-400">
              {BUSINESS_CONFIG.primaryPhone}
            </a>
            <span className="text-surface-400">/</span>
            <a href={`tel:${BUSINESS_CONFIG.secondaryPhone}`} className="hover:text-gold-400">
              {BUSINESS_CONFIG.secondaryPhone}
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" aria-label="KANHAIYA EYE CARE & OPTICAL Home">
          <BrandLogo />
        </Link>

        <nav aria-label="Desktop Navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  active
                    ? 'text-optical-600 font-semibold underline decoration-gold-500 decoration-2 underline-offset-8'
                    : 'text-charcoal-700 hover:text-navy-900'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={`tel:${BUSINESS_CONFIG.primaryPhone}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-navy-900 px-4 py-2 text-xs font-semibold text-white hover:bg-optical-600 transition-colors"
          >
            <Phone className="h-3.5 w-3.5 text-gold-400" />
            <span>Call Now</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden rounded-lg p-2 text-navy-900 hover:bg-surface-200"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-surface-300 bg-white px-4 py-4 space-y-1.5"
        >
          {NAV_LINKS.map((link) => {
            const active =
              link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                  active
                    ? 'bg-optical-50 text-optical-700 font-semibold'
                    : 'text-charcoal-800 hover:bg-surface-100'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
