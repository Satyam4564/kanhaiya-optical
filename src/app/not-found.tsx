import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center space-y-5">
      <p className="text-xs font-semibold uppercase tracking-widest text-emerald-800">404</p>
      <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-obsidian-900">
        Out of Focus — Page Not Found
      </h1>
      <p className="text-sm text-obsidian-600">
        The frame or optical service page you requested has moved or is no longer listed.
      </p>
      <div className="flex justify-center gap-3 pt-2">
        <Link
          href="/"
          className="rounded-full bg-obsidian-900 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-emerald-800"
        >
          Return Home
        </Link>
        <Link
          href="/shop"
          className="rounded-full border border-ivory-400 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-obsidian-900 hover:bg-ivory-200"
        >
          Browse Eyewear
        </Link>
      </div>
    </div>
  );
}
