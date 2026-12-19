import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return NextResponse.json({
      ok: true,
      service: 'kanhaiya-eye-care-optical',
      status: 'healthy',
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Healthcheck DB failure:', error);
    return NextResponse.json(
      { ok: false, status: 'unhealthy' },
      { status: 503 }
    );
  }
}
