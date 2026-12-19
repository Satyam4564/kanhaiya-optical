import { z } from 'zod';
import { APPOINTMENT_SERVICES, TIME_SLOTS } from './constants';

const serviceValues = APPOINTMENT_SERVICES.map((s) => s.value) as [string, ...string[]];
const timeSlotValues = [...TIME_SLOTS] as [string, ...string[]];

export const indianPhoneRegex = /^(\+91[\-\s]?)?[6-9]\d{9}$/;

export const prescriptionEyeSchema = z.object({
  sph: z.string().trim().max(10).default('0.00'),
  cyl: z.string().trim().max(10).default('0.00'),
  axis: z.string().trim().max(6).default(''),
  add: z.string().trim().max(10).default(''),
});

export const prescriptionSchema = z.object({
  mode: z.enum(['MANUAL', 'SUBMIT_LATER', 'CLINIC_EXAM']),
  pd: z.string().trim().max(10).optional(),
  od: prescriptionEyeSchema.optional(),
  os: prescriptionEyeSchema.optional(),
  notes: z.string().trim().max(300).optional(),
});

export const createAppointmentSchema = z.object({
  patientName: z.string().trim().min(2, 'Please enter patient full name').max(100),
  phone: z
    .string()
    .trim()
    .regex(indianPhoneRegex, 'Enter a valid 10-digit Indian mobile number'),
  email: z.string().trim().email('Enter a valid email').optional().or(z.literal('')),
  age: z.coerce.number().int().min(2).max(110).optional().nullable(),
  serviceType: z.enum(serviceValues),
  preferredDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Choose a valid date (YYYY-MM-DD)'),
  timeSlot: z.enum(timeSlotValues),
  notes: z.string().trim().max(500).optional().default(''),
});

export const createOrderItemSchema = z.object({
  productId: z.string().min(1),
  variantColor: z.string().trim().min(1).max(60),
  quantity: z.number().int().min(1).max(10),
  visionType: z.enum(['FRAME_ONLY', 'ZERO_POWER', 'SINGLE_VISION', 'BIFOCAL_PROGRESSIVE']),
  lensPackageId: z.string().nullable().optional(),
  prescription: prescriptionSchema.nullable().optional(),
});

export const createOrderSchema = z.object({
  customerName: z.string().trim().min(2, 'Full name is required').max(100),
  phone: z
    .string()
    .trim()
    .regex(indianPhoneRegex, 'Enter a valid 10-digit Indian mobile number'),
  email: z.string().trim().email('Enter a valid email address'),
  addressLine: z.string().trim().min(5, 'Street address is required').max(250),
  city: z.string().trim().min(2, 'City is required').max(80),
  state: z.string().trim().min(2, 'State is required').max(80),
  pincode: z.string().trim().regex(/^\d{6}$/, 'Enter a valid 6-digit PIN code'),
  deliveryMethod: z.enum(['STORE_PICKUP', 'HOME_DELIVERY']),
  paymentMethod: z.enum(['PAY_AT_STORE', 'UPI_ON_DELIVERY', 'CARD_ONLINE']),
  promoCode: z.string().trim().max(30).optional().default(''),
  notes: z.string().trim().max(400).optional().default(''),
  items: z.array(createOrderItemSchema).min(1, 'Your bag is empty'),
});

export const createInquirySchema = z.object({
  name: z.string().trim().min(2, 'Name is required').max(100),
  phone: z
    .string()
    .trim()
    .regex(indianPhoneRegex, 'Enter a valid 10-digit Indian mobile number'),
  email: z.string().trim().email('Enter a valid email address'),
  subject: z.string().trim().min(3, 'Subject is required').max(150),
  message: z.string().trim().min(10, 'Message must be at least 10 characters').max(2000),
});

export const createReviewSchema = z.object({
  productId: z.string().min(1),
  authorName: z.string().trim().min(2).max(80),
  rating: z.coerce.number().int().min(1).max(5),
  title: z.string().trim().min(3).max(120),
  comment: z.string().trim().min(8).max(1000),
});

export const newsletterSchema = z.object({
  email: z.string().trim().email('Enter a valid email address'),
});
