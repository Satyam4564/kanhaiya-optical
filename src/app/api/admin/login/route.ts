import { NextResponse } from 'next/server';
import { z } from 'zod';
import {
  createAdminSessionToken,
  getAdminCookieOptions,
  verifyAdminCredentials,
} from '@/lib/auth';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';

const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
});

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rl = checkRateLimit(`admin-login:${ip}`, 10, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: `Too many login attempts. Retry in ${rl.retryAfterSec}s.` },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
    }

    const valid = verifyAdminCredentials(parsed.data.email, parsed.data.password);
    if (!valid) {
      return NextResponse.json({ error: 'Invalid clinic staff credentials' }, { status: 401 });
    }

    const token = createAdminSessionToken(parsed.data.email.trim().toLowerCase());
    const response = NextResponse.json({ ok: true, email: parsed.data.email });
    response.cookies.set(getAdminCookieOptions(token));
    return response;
  } catch (error) {
    console.error('Admin login error:', error);
    return NextResponse.json({ error: 'Authentication failed' }, { status: 500 });
  }
}
