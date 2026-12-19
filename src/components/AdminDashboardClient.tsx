'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Calendar,
  LogOut,
  MessageSquare,
  Package,
  Plus,
  ShoppingBag,
} from 'lucide-react';
import { formatInr } from '@/lib/pricing';

interface AdminOrderItem {
  id: string;
  productName: string;
  variantColor: string;
  quantity: number;
  lensPackageName: string | null;
  visionType: string;
  prescriptionJson: string | null;
}

interface AdminOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  phone: string;
  city: string;
  deliveryMethod: string;
  paymentMethod: string;
  paymentStatus: string;
  orderStatus: string;
  totalInr: number;
  createdAt: string;
  items: AdminOrderItem[];
}

interface AdminAppointment {
  id: string;
  bookingCode: string;
  patientName: string;
  phone: string;
  serviceType: string;
  preferredDate: string;
  timeSlot: string;
  notes: string | null;
  status: string;
}

interface AdminProduct {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  sku: string;
  priceInr: number;
  stockCount: number;
  featured: boolean;
}

interface AdminInquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  status: string;
  createdAt: string;
}

interface Props {
  staffEmail: string;
  initialOrders: AdminOrder[];
  initialAppointments: AdminAppointment[];
  initialProducts: AdminProduct[];
  initialInquiries: AdminInquiry[];
}

export function AdminDashboardClient({
  staffEmail,
  initialOrders,
  initialAppointments,
  initialProducts,
  initialInquiries,
}: Props) {
  const router = useRouter();
  const [tab, setTab] = useState<'ORDERS' | 'APPOINTMENTS' | 'INVENTORY' | 'INQUIRIES'>('ORDERS');

  const [orders, setOrders] = useState(initialOrders);
  const [appointments, setAppointments] = useState(initialAppointments);
  const [products, setProducts] = useState(initialProducts);
  const [inquiries, setInquiries] = useState(initialInquiries);

  // Add Product Form State
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [newName, setNewName] = useState('');
  const [newSku, setNewSku] = useState('');
  const [newCategory, setNewCategory] = useState('EYEGLASSES');
  const [newShape, setNewShape] = useState('RECTANGLE');
  const [newMaterial, setNewMaterial] = useState('ACETATE');
  const [newPrice, setNewPrice] = useState('3490');
  const [newStock, setNewStock] = useState('15');
  const [newDesc, setNewDesc] = useState('');
  const [productMsg, setProductMsg] = useState<string | null>(null);

  const totalRevenue = orders
    .filter((o) => o.orderStatus !== 'CANCELLED')
    .reduce((sum, o) => sum + o.totalInr, 0);

  async function handleLogout() {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.push('/admin/login');
    router.refresh();
  }

  async function updateOrderStatus(id: string, orderStatus: string) {
    const res = await fetch(`/api/orders/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderStatus }),
    });
    if (res.ok) {
      setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, orderStatus } : o)));
    }
  }

  async function updatePaymentStatus(id: string, paymentStatus: string) {
    const res = await fetch(`/api/orders/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ paymentStatus }),
    });
    if (res.ok) {
      setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, paymentStatus } : o)));
    }
  }

  async function updateAppointmentStatus(id: string, status: string) {
    const res = await fetch(`/api/appointments/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setAppointments((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
    }
  }

  async function adjustStock(id: string, stockCount: number) {
    const safeStock = Math.max(0, stockCount);
    const res = await fetch(`/api/products/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ stockCount: safeStock }),
    });
    if (res.ok) {
      setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, stockCount: safeStock } : p)));
    }
  }

  async function updateInquiryStatus(id: string, status: string) {
    const res = await fetch(`/api/inquiries/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setInquiries((prev) => prev.map((i) => (i.id === id ? { ...i, status } : i)));
    }
  }

  async function handleCreateProduct(e: React.FormEvent) {
    e.preventDefault();
    setProductMsg(null);
    const res = await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: newName,
        sku: newSku,
        category: newCategory,
        frameShape: newShape,
        material: newMaterial,
        priceInr: Number(newPrice),
        stockCount: Number(newStock),
        description: newDesc,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setProductMsg(data.error || 'Unable to add frame');
    } else {
      setProducts((prev) => [data.product, ...prev]);
      setNewName('');
      setNewSku('');
      setNewDesc('');
      setShowAddProduct(false);
      setProductMsg('New eyewear SKU added to catalog.');
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-ivory-300 pb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-800">
            Signed in as {staffEmail}
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-obsidian-900">
            Clinic &amp; Optical Operations Dashboard
          </h1>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-2 rounded-full border border-ivory-400 bg-white px-5 py-2.5 text-xs font-semibold text-obsidian-800 hover:bg-ivory-200 transition-colors self-start"
        >
          <LogOut className="h-4 w-4" /> Sign Out
        </button>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-ivory-300 bg-white p-5 shadow-card">
          <p className="text-xs text-obsidian-500">Order Revenue</p>
          <p className="mt-1 font-serif text-3xl font-semibold text-obsidian-900 tabular-nums">
            {formatInr(totalRevenue)}
          </p>
        </div>
        <div className="rounded-2xl border border-ivory-300 bg-white p-5 shadow-card">
          <p className="text-xs text-obsidian-500">Optical Orders</p>
          <p className="mt-1 font-serif text-3xl font-semibold text-obsidian-900 tabular-nums">
            {orders.length}
          </p>
        </div>
        <div className="rounded-2xl border border-ivory-300 bg-white p-5 shadow-card">
          <p className="text-xs text-obsidian-500">Eye Exam Bookings</p>
          <p className="mt-1 font-serif text-3xl font-semibold text-obsidian-900 tabular-nums">
            {appointments.filter((a) => a.status === 'CONFIRMED').length} Active
          </p>
        </div>
        <div className="rounded-2xl border border-ivory-300 bg-white p-5 shadow-card">
          <p className="text-xs text-obsidian-500">Catalog SKUs</p>
          <p className="mt-1 font-serif text-3xl font-semibold text-obsidian-900 tabular-nums">
            {products.length}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'ORDERS', label: `Orders (${orders.length})`, icon: Package },
          { id: 'APPOINTMENTS', label: `Appointments (${appointments.length})`, icon: Calendar },
          { id: 'INVENTORY', label: `Inventory (${products.length})`, icon: ShoppingBag },
          { id: 'INQUIRIES', label: `Inquiries (${inquiries.length})`, icon: MessageSquare },
        ].map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as typeof tab)}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-colors ${
                active
                  ? 'bg-emerald-800 text-white'
                  : 'border border-ivory-300 bg-white text-obsidian-700 hover:bg-ivory-200'
              }`}
            >
              <Icon className="h-4 w-4" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content: ORDERS */}
      {tab === 'ORDERS' && (
        <div className="space-y-4">
          {orders.map((ord) => (
            <div
              key={ord.id}
              className="rounded-2xl border border-ivory-300 bg-white p-5 shadow-card space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ivory-200 pb-3">
                <div>
                  <span className="font-mono text-xs font-bold text-emerald-900">
                    {ord.orderNumber}
                  </span>
                  <h2 className="font-semibold text-base text-obsidian-900">
                    {ord.customerName} · {ord.phone} ({ord.city})
                  </h2>
                  <p className="text-xs text-obsidian-500">
                    {ord.deliveryMethod} · {ord.paymentMethod}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-serif text-xl font-semibold text-obsidian-900 tabular-nums">
                    {formatInr(ord.totalInr)}
                  </span>
                  <select
                    aria-label={`Order status for ${ord.orderNumber}`}
                    value={ord.orderStatus}
                    onChange={(e) => updateOrderStatus(ord.id, e.target.value)}
                    className="rounded-xl border border-ivory-300 bg-ivory-50 px-3 py-2 text-xs font-semibold"
                  >
                    <option value="PLACED">PLACED</option>
                    <option value="LENS_LAB">LENS_LAB</option>
                    <option value="QUALITY_CHECK">QUALITY_CHECK</option>
                    <option value="READY">READY</option>
                    <option value="DELIVERED">DELIVERED</option>
                    <option value="CANCELLED">CANCELLED</option>
                  </select>
                  <select
                    aria-label={`Payment status for ${ord.orderNumber}`}
                    value={ord.paymentStatus}
                    onChange={(e) => updatePaymentStatus(ord.id, e.target.value)}
                    className="rounded-xl border border-ivory-300 bg-ivory-50 px-3 py-2 text-xs font-semibold"
                  >
                    <option value="PENDING">PENDING</option>
                    <option value="PAID">PAID</option>
                  </select>
                </div>
              </div>
              <div className="space-y-2 text-xs">
                {ord.items.map((item) => (
                  <div key={item.id} className="rounded-xl bg-ivory-50 p-3 flex flex-col sm:flex-row sm:justify-between gap-2">
                    <div>
                      <span className="font-semibold text-obsidian-900">
                        {item.productName} ({item.variantColor}) × {item.quantity}
                      </span>
                      <span className="ml-2 text-emerald-800">
                        {item.lensPackageName || item.visionType}
                      </span>
                    </div>
                    {item.prescriptionJson && (
                      <span className="font-mono text-[11px] text-obsidian-700 break-all">
                        Rx: {item.prescriptionJson}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab Content: APPOINTMENTS */}
      {tab === 'APPOINTMENTS' && (
        <div className="overflow-x-auto rounded-2xl border border-ivory-300 bg-white shadow-card">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-ivory-300 bg-ivory-50 text-obsidian-600 uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3">Code</th>
                <th className="px-4 py-3">Patient</th>
                <th className="px-4 py-3">Service</th>
                <th className="px-4 py-3">Date &amp; Slot</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ivory-200">
              {appointments.map((appt) => (
                <tr key={appt.id}>
                  <td className="px-4 py-3 font-mono font-bold text-emerald-900">
                    {appt.bookingCode}
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-semibold text-obsidian-900">{appt.patientName}</p>
                    <p className="text-obsidian-500">{appt.phone}</p>
                  </td>
                  <td className="px-4 py-3 text-obsidian-700">{appt.serviceType}</td>
                  <td className="px-4 py-3 font-medium">
                    {appt.preferredDate} · {appt.timeSlot}
                  </td>
                  <td className="px-4 py-3">
                    <select
                      aria-label={`Status for ${appt.bookingCode}`}
                      value={appt.status}
                      onChange={(e) => updateAppointmentStatus(appt.id, e.target.value)}
                      className="rounded-lg border border-ivory-300 bg-ivory-50 px-2.5 py-1.5 text-xs font-semibold"
                    >
                      <option value="CONFIRMED">CONFIRMED</option>
                      <option value="COMPLETED">COMPLETED</option>
                      <option value="RESCHEDULED">RESCHEDULED</option>
                      <option value="CANCELLED">CANCELLED</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Tab Content: INVENTORY */}
      {tab === 'INVENTORY' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            {productMsg && <p className="text-xs font-semibold text-emerald-800">{productMsg}</p>}
            <button
              type="button"
              onClick={() => setShowAddProduct((v) => !v)}
              className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-obsidian-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-emerald-800"
            >
              <Plus className="h-4 w-4" /> Add Eyewear SKU
            </button>
          </div>

          {showAddProduct && (
            <form
              onSubmit={handleCreateProduct}
              className="rounded-2xl border border-ivory-300 bg-white p-6 shadow-card grid grid-cols-1 sm:grid-cols-3 gap-4"
            >
              <input
                type="text"
                required
                placeholder="Frame Name"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="rounded-xl border border-ivory-300 bg-ivory-50 px-3 py-2 text-sm"
              />
              <input
                type="text"
                required
                placeholder="SKU (e.g. KEC-EG-199)"
                value={newSku}
                onChange={(e) => setNewSku(e.target.value)}
                className="rounded-xl border border-ivory-300 bg-ivory-50 px-3 py-2 text-sm"
              />
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                className="rounded-xl border border-ivory-300 bg-ivory-50 px-3 py-2 text-sm"
              >
                <option value="EYEGLASSES">EYEGLASSES</option>
                <option value="SUNGLASSES">SUNGLASSES</option>
                <option value="CONTACT_LENSES">CONTACT_LENSES</option>
                <option value="KIDS_EYEWEAR">KIDS_EYEWEAR</option>
              </select>
              <select
                value={newShape}
                onChange={(e) => setNewShape(e.target.value)}
                className="rounded-xl border border-ivory-300 bg-ivory-50 px-3 py-2 text-sm"
              >
                <option value="RECTANGLE">RECTANGLE</option>
                <option value="ROUND">ROUND</option>
                <option value="AVIATOR">AVIATOR</option>
                <option value="CAT_EYE">CAT_EYE</option>
                <option value="SQUARE">SQUARE</option>
              </select>
              <select
                value={newMaterial}
                onChange={(e) => setNewMaterial(e.target.value)}
                className="rounded-xl border border-ivory-300 bg-ivory-50 px-3 py-2 text-sm"
              >
                <option value="ACETATE">ACETATE</option>
                <option value="TITANIUM">TITANIUM</option>
                <option value="STAINLESS_STEEL">STAINLESS_STEEL</option>
                <option value="TR90">TR90</option>
              </select>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  required
                  placeholder="Price INR"
                  value={newPrice}
                  onChange={(e) => setNewPrice(e.target.value)}
                  className="rounded-xl border border-ivory-300 bg-ivory-50 px-3 py-2 text-sm"
                />
                <input
                  type="number"
                  required
                  placeholder="Stock"
                  value={newStock}
                  onChange={(e) => setNewStock(e.target.value)}
                  className="rounded-xl border border-ivory-300 bg-ivory-50 px-3 py-2 text-sm"
                />
              </div>
              <input
                type="text"
                required
                placeholder="Product description (min 10 chars)"
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                className="sm:col-span-2 rounded-xl border border-ivory-300 bg-ivory-50 px-3 py-2 text-sm"
              />
              <button
                type="submit"
                className="rounded-xl bg-emerald-800 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-900"
              >
                Save SKU
              </button>
            </form>
          )}

          <div className="overflow-x-auto rounded-2xl border border-ivory-300 bg-white shadow-card">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-ivory-300 bg-ivory-50 text-obsidian-600 uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-3">SKU</th>
                  <th className="px-4 py-3">Product</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Price</th>
                  <th className="px-4 py-3">Stock Count</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ivory-200">
                {products.map((p) => (
                  <tr key={p.id}>
                    <td className="px-4 py-3 font-mono text-obsidian-700">{p.sku}</td>
                    <td className="px-4 py-3 font-semibold text-obsidian-900">{p.name}</td>
                    <td className="px-4 py-3 text-obsidian-600">{p.category}</td>
                    <td className="px-4 py-3 font-semibold tabular-nums">
                      {formatInr(p.priceInr)}
                    </td>
                    <td className="px-4 py-3 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => adjustStock(p.id, p.stockCount - 1)}
                        className="rounded border border-ivory-300 px-2 py-0.5 hover:bg-ivory-200"
                      >
                        -
                      </button>
                      <span className="font-mono font-bold w-8 text-center">{p.stockCount}</span>
                      <button
                        type="button"
                        onClick={() => adjustStock(p.id, p.stockCount + 1)}
                        className="rounded border border-ivory-300 px-2 py-0.5 hover:bg-ivory-200"
                      >
                        +
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab Content: INQUIRIES */}
      {tab === 'INQUIRIES' && (
        <div className="space-y-3">
          {inquiries.length === 0 ? (
            <p className="rounded-2xl border border-ivory-300 bg-white p-8 text-center text-sm text-obsidian-500">
              No customer inquiries submitted yet.
            </p>
          ) : (
            inquiries.map((inq) => (
              <div
                key={inq.id}
                className="rounded-2xl border border-ivory-300 bg-white p-5 shadow-card flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-emerald-800">{inq.subject}</p>
                  <p className="font-semibold text-sm text-obsidian-900">
                    {inq.name} · {inq.phone} · {inq.email}
                  </p>
                  <p className="text-sm text-obsidian-600">{inq.message}</p>
                </div>
                <select
                  aria-label={`Inquiry status for ${inq.name}`}
                  value={inq.status}
                  onChange={(e) => updateInquiryStatus(inq.id, e.target.value)}
                  className="rounded-xl border border-ivory-300 bg-ivory-50 px-3 py-2 text-xs font-semibold self-start"
                >
                  <option value="NEW">NEW</option>
                  <option value="REPLIED">REPLIED</option>
                  <option value="CLOSED">CLOSED</option>
                </select>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
