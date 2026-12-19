import React from 'react';

export function BrandLogo({ inverted = false }: { inverted?: boolean }) {
  return (
    <div className="inline-flex items-center gap-3">
      <svg
        width="40"
        height="40"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="64"
          height="64"
          rx="16"
          fill={inverted ? '#1B3B5C' : '#102A43'}
        />
        <path
          d="M10 32C15.5 22.5 23.2 18 32 18C40.8 18 48.5 22.5 54 32C48.5 41.5 40.8 46 32 46C23.2 46 15.5 41.5 10 32Z"
          stroke="#D4A853"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <circle cx="24" cy="32" r="7.5" stroke="#F8FAFC" strokeWidth="2.4" />
        <circle cx="40" cy="32" r="7.5" stroke="#2563EB" strokeWidth="2.4" />
        <path
          d="M31.2 31C31.7 29.8 32.3 29.8 32.8 31"
          stroke="#F8FAFC"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="24" cy="32" r="2.2" fill="#D4A853" />
        <circle cx="40" cy="32" r="2.2" fill="#F8FAFC" />
      </svg>
      <div className="flex flex-col leading-none">
        <span
          className={`font-serif text-lg sm:text-xl font-extrabold tracking-wider ${
            inverted ? 'text-white' : 'text-navy-900'
          }`}
        >
          KANHAIYA
        </span>
        <span
          className={`text-[10px] font-bold uppercase tracking-[0.2em] mt-0.5 ${
            inverted ? 'text-gold-400' : 'text-optical-600'
          }`}
        >
          Eye Care &amp; Optical
        </span>
      </div>
    </div>
  );
}
