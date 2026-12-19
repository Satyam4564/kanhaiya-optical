import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateOrderPricing, formatInr, generateReferenceCode } from '../src/lib/pricing';
import {
  createAppointmentSchema,
  createInquirySchema,
  createOrderSchema,
} from '../src/lib/validation';
import {
  createAdminSessionToken,
  verifyAdminCredentials,
  verifyAdminSessionToken,
} from '../src/lib/auth';

test('calculateOrderPricing applies promo codes and free shipping thresholds accurately', () => {
  const summary = calculateOrderPricing(
    [{ unitPriceInr: 3490, lensPriceInr: 1890, quantity: 1 }],
    'HOME_DELIVERY',
    'KANHAIYA10'
  );
  assert.equal(summary.subtotalInr, 3490);
  assert.equal(summary.lensTotalInr, 1890);
  assert.equal(summary.discountInr, 538); // 10% of 5380
  assert.equal(summary.shippingInr, 0); // > 1999
  assert.equal(summary.totalInr, 4842);
  assert.equal(summary.appliedPromo, 'KANHAIYA10');
});

test('calculateOrderPricing charges ₹120 shipping below ₹1999 for home delivery, ₹0 for pickup', () => {
  const home = calculateOrderPricing(
    [{ unitPriceInr: 490, lensPriceInr: 0, quantity: 1 }],
    'HOME_DELIVERY',
    ''
  );
  assert.equal(home.shippingInr, 120);
  assert.equal(home.totalInr, 610);

  const pickup = calculateOrderPricing(
    [{ unitPriceInr: 490, lensPriceInr: 0, quantity: 1 }],
    'STORE_PICKUP',
    ''
  );
  assert.equal(pickup.shippingInr, 0);
  assert.equal(pickup.totalInr, 490);
});

test('generateReferenceCode formats ORD and KEC codes', () => {
  const ord = generateReferenceCode('ORD');
  const kec = generateReferenceCode('KEC');
  assert.match(ord, /^ORD-[A-Z0-9]{6}$/);
  assert.match(kec, /^KEC-[A-Z0-9]{6}$/);
});

test('formatInr formats Indian currency without decimals', () => {
  assert.equal(formatInr(3490), '₹3,490');
});

test('validation rejects invalid phone numbers and accepts valid appointment payload', () => {
  const bad = createAppointmentSchema.safeParse({
    patientName: 'Test User',
    phone: '12345',
    serviceType: 'EYE_TESTING_INQUIRY',
    preferredDate: '2026-12-20',
    timeSlot: '10:30 AM',
  });
  assert.equal(bad.success, false);

  const good = createAppointmentSchema.safeParse({
    patientName: 'Aarav Sharma',
    phone: '9829045120',
    email: 'aarav@example.com',
    age: 30,
    serviceType: 'EYE_TESTING_INQUIRY',
    preferredDate: '2026-12-20',
    timeSlot: '10:30 AM',
  });
  assert.equal(good.success, true);
});

test('order and inquiry validation enforce pincode and message length', () => {
  const badOrder = createOrderSchema.safeParse({
    customerName: 'Rohan',
    phone: '9829045120',
    email: 'rohan@example.com',
    addressLine: '42 Civil Lines',
    city: 'Jaipur',
    state: 'Rajasthan',
    pincode: '3020',
    deliveryMethod: 'HOME_DELIVERY',
    paymentMethod: 'UPI_ON_DELIVERY',
    items: [
      {
        productId: 'prod-1',
        variantColor: 'Havana',
        quantity: 1,
        visionType: 'FRAME_ONLY',
      },
    ],
  });
  assert.equal(badOrder.success, false);

  const goodInquiry = createInquirySchema.safeParse({
    name: 'Meera',
    phone: '+91 9829045120',
    email: 'meera@example.com',
    subject: 'Frame Fit Query',
    message: 'Do you carry narrow 46mm frames in titanium?',
  });
  assert.equal(goodInquiry.success, true);
});

test('admin session token signs, verifies, and rejects tampering', () => {
  const token = createAdminSessionToken('admin@kanhaiyaoptical.in');
  const verified = verifyAdminSessionToken(token);
  assert.deepEqual(verified, { email: 'admin@kanhaiyaoptical.in' });

  const tampered = `${token.slice(0, -4)}xxxx`;
  assert.equal(verifyAdminSessionToken(tampered), null);

  assert.equal(verifyAdminCredentials('admin@kanhaiyaoptical.in', 'Kanhaiya@2026'), true);
  assert.equal(verifyAdminCredentials('admin@kanhaiyaoptical.in', 'wrong-pass'), false);
});
