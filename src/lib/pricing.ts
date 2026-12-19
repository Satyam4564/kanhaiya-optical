import { PROMO_CODES } from './constants';

export interface PricedLineItem {
  unitPriceInr: number;
  lensPriceInr: number;
  quantity: number;
}

export interface OrderPricingSummary {
  subtotalInr: number;
  lensTotalInr: number;
  discountInr: number;
  shippingInr: number;
  totalInr: number;
  appliedPromo: string | null;
  promoLabel: string | null;
}

export function calculateOrderPricing(
  items: PricedLineItem[],
  deliveryMethod: 'STORE_PICKUP' | 'HOME_DELIVERY',
  rawPromoCode?: string
): OrderPricingSummary {
  const subtotalInr = items.reduce((sum, item) => sum + item.unitPriceInr * item.quantity, 0);
  const lensTotalInr = items.reduce((sum, item) => sum + item.lensPriceInr * item.quantity, 0);
  const merchandiseTotal = subtotalInr + lensTotalInr;

  let discountInr = 0;
  let appliedPromo: string | null = null;
  let promoLabel: string | null = null;

  const code = (rawPromoCode || '').trim().toUpperCase();
  if (code && PROMO_CODES[code]) {
    const promo = PROMO_CODES[code];
    if (merchandiseTotal >= promo.minOrderInr) {
      appliedPromo = code;
      promoLabel = promo.label;
      if (promo.type === 'PERCENT') {
        discountInr = Math.round((merchandiseTotal * promo.value) / 100);
      } else {
        discountInr = Math.min(promo.value, merchandiseTotal);
      }
    }
  }

  const afterDiscount = Math.max(0, merchandiseTotal - discountInr);
  // Free shipping across India for store pickup or orders >= ₹1,999
  const shippingInr =
    deliveryMethod === 'STORE_PICKUP' || afterDiscount >= 1999 || afterDiscount === 0 ? 0 : 120;

  return {
    subtotalInr,
    lensTotalInr,
    discountInr,
    shippingInr,
    totalInr: afterDiscount + shippingInr,
    appliedPromo,
    promoLabel,
  };
}

export function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function generateReferenceCode(prefix: 'KEC' | 'ORD'): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 6; i++) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `${prefix}-${suffix}`;
}
