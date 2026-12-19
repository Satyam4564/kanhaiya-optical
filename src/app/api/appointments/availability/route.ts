import { NextResponse } from 'next/server';
import { TIME_SLOTS } from '@/lib/constants';
import { prisma } from '@/lib/prisma';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const date = searchParams.get('date');

  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return NextResponse.json({ error: 'Valid YYYY-MM-DD date parameter required' }, { status: 400 });
  }

  const existing = await prisma.appointment.findMany({
    where: {
      preferredDate: date,
      status: { in: ['CONFIRMED', 'RESCHEDULED'] },
    },
    select: { timeSlot: true },
  });

  const bookedSet = new Set(existing.map((e) => e.timeSlot));
  const slots = TIME_SLOTS.map((slot) => ({
    timeSlot: slot,
    available: !bookedSet.has(slot),
  }));

  return NextResponse.json({ date, slots });
}
