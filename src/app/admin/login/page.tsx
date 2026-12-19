'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lock } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('admin@kanhaiyaoptical.in');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Invalid credentials');
      } else {
        router.push('/admin');
        router.refresh();
      }
    } catch {
      setError('Network error during sign-in');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-20 sm:px-6">
      <div className="rounded-3xl border border-ivory-300 bg-white p-8 shadow-elevated space-y-6">
        <div className="text-center space-y-2">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-800">
            <Lock className="h-5 w-5" />
          </div>
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-800">
            Clinic Operations Portal
          </p>
          <h1 className="font-serif text-3xl font-semibold text-obsidian-900">Staff Sign In</h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="adm-email" className="block text-xs font-semibold text-obsidian-700 mb-1">
              Staff Email
            </label>
            <input
              id="adm-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label htmlFor="adm-pass" className="block text-xs font-semibold text-obsidian-700 mb-1">
              Password
            </label>
            <input
              id="adm-pass"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-sm"
            />
          </div>

          {error && (
            <div role="alert" className="rounded-xl border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs text-red-800">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-obsidian-900 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-emerald-800 transition-colors disabled:opacity-60"
          >
            {loading ? 'Signing In...' : 'Access Clinic Dashboard'}
          </button>
        </form>

        <p className="text-center text-[11px] text-obsidian-500">
          Configured via <span className="font-mono">ADMIN_EMAIL</span> &amp;{' '}
          <span className="font-mono">ADMIN_PASSWORD</span> environment variables.
        </p>
      </div>
    </div>
  );
}
