import React from 'react';
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { AdminDashboardClient } from '@/components/AdminDashboardClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Clinic Staff Dashboard',
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect('/admin/login');
  }

  const [orders, appointments, products, inquiries] = await Promise.all([
    prisma.order.findMany({ include: { items: true }, orderBy: { createdAt: 'desc' } }),
    prisma.appointment.findMany({ orderBy: [{ preferredDate: 'asc' }, { createdAt: 'desc' }] }),
    prisma.product.findMany({ orderBy: { createdAt: 'desc' } }),
    prisma.contactInquiry.findMany({ orderBy: { createdAt: 'desc' } }),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <AdminDashboardClient
        staffEmail={session.email}
        initialOrders={orders.map((o) => ({
          ...o,
          createdAt: o.createdAt.toISOString(),
        }))}
        initialAppointments={appointments}
        initialProducts={products}
        initialInquiries={inquiries.map((i) => ({
          ...i,
          createdAt: i.createdAt.toISOString(),
        }))}
      />
    </div>
  );
}
