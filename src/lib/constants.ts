import { BUSINESS_CONFIG } from '@/config/business';

export const CLINIC_INFO = {
  name: BUSINESS_CONFIG.name,
  shortName: BUSINESS_CONFIG.shortName,
  tagline: BUSINESS_CONFIG.category,
  phone: BUSINESS_CONFIG.primaryPhone,
  secondaryPhone: BUSINESS_CONFIG.secondaryPhone,
  whatsapp: BUSINESS_CONFIG.whatsappNumber,
  email: process.env.NEXT_PUBLIC_CLINIC_EMAIL || 'contact@kanhaiyaoptical.in',
  address: BUSINESS_CONFIG.address,
  city: BUSINESS_CONFIG.city,
  state: BUSINESS_CONFIG.state,
  pincode: '',
  country: BUSINESS_CONFIG.country,
  hours: `Daily: ${BUSINESS_CONFIG.hoursDisplay}`,
  googleMapsUrl: BUSINESS_CONFIG.googleMapsUrl,
};

export const PRODUCT_CATEGORIES = [
  { value: 'EYEGLASSES', label: 'Eyeglasses' },
  { value: 'SUNGLASSES', label: 'Sunglasses' },
  { value: 'CONTACT_LENSES', label: 'Contact Lenses' },
  { value: 'KIDS_EYEWEAR', label: 'Kids Eyewear' },
  { value: 'ACCESSORIES', label: 'Care & Accessories' },
] as const;

export const FRAME_SHAPES = [
  { value: 'ROUND', label: 'Round / Panto' },
  { value: 'RECTANGLE', label: 'Rectangle' },
  { value: 'AVIATOR', label: 'Navigator / Aviator' },
  { value: 'CAT_EYE', label: 'Cat-Eye' },
  { value: 'SQUARE', label: 'Square' },
  { value: 'WAYFARER', label: 'Wayfarer' },
  { value: 'RIMLESS', label: 'Rimless' },
] as const;

export const FRAME_MATERIALS = [
  { value: 'ACETATE', label: 'Acetate' },
  { value: 'TITANIUM', label: 'Titanium' },
  { value: 'STAINLESS_STEEL', label: 'Stainless Steel' },
  { value: 'TR90', label: 'TR90' },
  { value: 'HYDROGEL', label: 'Hydrogel' },
] as const;

export const APPOINTMENT_SERVICES = [
  {
    value: 'EYE_TESTING_INQUIRY',
    label: 'Eye Testing Appointment (Details Pending)',
    duration: 'TBD',
    feeInr: 0,
    description: 'Request an eye testing slot at our Sector-44, Noida store. Details will be confirmed by phone.',
  },
  {
    value: 'FRAME_STYLING_CONSULT',
    label: 'In-Store Frame & Lens Consultation',
    duration: '20 mins',
    feeInr: 0,
    description: 'Visit our Sector-44, Noida store to try frames, blue-cut lenses, sunglasses, and contact lenses.',
  },
] as const;

export const TIME_SLOTS = [
  '10:30 AM',
  '11:15 AM',
  '12:00 PM',
  '12:45 PM',
  '02:30 PM',
  '03:15 PM',
  '04:00 PM',
  '04:45 PM',
  '05:30 PM',
  '06:15 PM',
  '07:00 PM',
  '07:45 PM',
] as const;

export const ORDER_STATUS_STEPS = [
  { key: 'PLACED', label: 'Order Confirmed', description: 'Your frame is reserved and prescription is logged.' },
  { key: 'LENS_LAB', label: 'Lens Fitting', description: 'Optical lens fitting in progress.' },
  { key: 'QUALITY_CHECK', label: 'Quality Check', description: 'Power & alignment verification.' },
  { key: 'READY', label: 'Ready for Pickup / Dispatch', description: 'Packed in protective case.' },
  { key: 'DELIVERED', label: 'Delivered / Collected', description: 'Order completed.' },
] as const;

export const PROMO_CODES: Record<string, { type: 'PERCENT' | 'FLAT'; value: number; minOrderInr: number; label: string }> = {
  KANHAIYA10: { type: 'PERCENT', value: 10, minOrderInr: 1500, label: '10% off eyewear & lenses' },
};
