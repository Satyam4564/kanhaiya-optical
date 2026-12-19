export interface ConfigurableBrand {
  name: string;
  category: 'LENS' | 'FRAME';
  verified: boolean;
  note?: string;
}

export const BUSINESS_CONFIG = {
  name: 'KANHAIYA EYE CARE & OPTICAL',
  shortName: 'Kanhaiya Optical',
  category: 'Optical Store / Eyewear Shop',
  address: 'Shop No. 1, Chhalera, Gali No. 3, Sector-44, Noida, Uttar Pradesh, India',
  city: 'Noida',
  state: 'Uttar Pradesh',
  country: 'India',
  phones: ['7678304049', '9289296158'] as const,
  primaryPhone: '7678304049',
  secondaryPhone: '9289296158',
  whatsappNumber: '917678304049',
  openingTime: '10:00 AM',
  closingTime: '9:00 PM',
  hoursDisplay: '10:00 AM – 9:00 PM',
  googleMapsUrl: 'https://maps.app.goo.gl/fJazNKrHvJrCBoVZA',
  // Set to '/images/shop-front.jpg' once the client-supplied shop front photo is placed in public/images/
  shopFrontImage: null as string | null,

  featuredOffer: {
    productName: 'Frame with Blue Cut Lens',
    priceInr: 1500,
    active: true,
  },

  // Pending owner confirmation: keep active = false until confirmed
  promotionalOffers: {
    diwaliOffer: {
      title: 'DIWALI DHAMAKA OFFER BUY 1 GET 1 FREE',
      active: false,
      note: 'Validity pending owner confirmation. Flip active to true once confirmed.',
    },
  },

  // Handwritten note brands: hidden from public UI until verified = true
  brands: [
    { name: 'Prime Lens', category: 'LENS', verified: false, note: 'From handwritten note' },
    { name: 'Crizal Lens', category: 'LENS', verified: false, note: 'From handwritten note' },
    { name: 'ZEISS Lens', category: 'LENS', verified: false, note: 'From handwritten note' },
    { name: 'Novie Lens', category: 'LENS', verified: false, note: 'Spelling to be confirmed' },
    { name: 'Fasttrack Frames', category: 'FRAME', verified: false, note: 'From handwritten note' },
    { name: 'David Parker Frames', category: 'FRAME', verified: false, note: 'From handwritten note' },
  ] as ConfigurableBrand[],

  publicProductCategories: [
    'Frame with Blue Cut Lens',
    'Contact Lenses',
    'Sunglasses',
    'Sunglasses with Prescription Powers',
  ],

  eyeTesting: {
    detailsPending: true,
    heading: 'Eye Testing',
    statusLabel: 'Details Pending Confirmation',
    placeholderSummary:
      'Eye testing service details, schedules, and consultation information will be published here once confirmed by the store.',
  },
} as const;

export function getVerifiedBrands(category?: 'LENS' | 'FRAME'): ConfigurableBrand[] {
  return BUSINESS_CONFIG.brands.filter(
    (b) => b.verified && (!category || b.category === category)
  );
}
