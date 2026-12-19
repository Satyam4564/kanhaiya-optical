'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';
import { BUSINESS_CONFIG } from '@/config/business';

export function WhatsAppFloat() {
  const url = `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    'Hello Kanhaiya Eye Care & Optical, I found your website and would like to know more about your optical services.'
  )}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-navy-900 px-4 py-3 text-xs font-bold text-white shadow-elevated border border-gold-500/40 hover:bg-optical-600 transition-colors"
    >
      <MessageCircle className="h-4 w-4 text-gold-400" />
      <span className="hidden sm:inline">WhatsApp Enquiry</span>
    </a>
  );
}
