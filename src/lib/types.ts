export interface ProductVariant {
  name: string;
  hex: string;
  imageUrl: string;
}

export interface ProductDTO {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  frameShape: string;
  material: string;
  gender: string;
  priceInr: number;
  compareAtInr: number | null;
  sku: string;
  stockCount: number;
  frameWidthMm: number;
  lensWidthMm: number;
  bridgeWidthMm: number;
  templeLengthMm: number;
  fitSize: string;
  badge: string | null;
  featured: boolean;
  description: string;
  clinicalNotes: string | null;
  variants: ProductVariant[];
  imageUrl: string;
  avgRating?: number;
  reviewCount?: number;
}

export interface LensPackageDTO {
  id: string;
  slug: string;
  name: string;
  tier: string;
  indexValue: string;
  priceInr: number;
  warrantyMonths: number;
  coatings: string[];
  description: string;
  recommendedFor: string;
}

export interface PrescriptionEye {
  sph: string;
  cyl: string;
  axis: string;
  add: string;
}

export interface PrescriptionData {
  mode: 'MANUAL' | 'SUBMIT_LATER' | 'CLINIC_EXAM';
  pd?: string;
  od?: PrescriptionEye;
  os?: PrescriptionEye;
  notes?: string;
}

export type VisionType = 'FRAME_ONLY' | 'ZERO_POWER' | 'SINGLE_VISION' | 'BIFOCAL_PROGRESSIVE';

export interface CartItem {
  cartKey: string;
  productId: string;
  slug: string;
  name: string;
  brand: string;
  imageUrl: string;
  variantColor: string;
  quantity: number;
  unitPriceInr: number;
  visionType: VisionType;
  lensPackageId: string | null;
  lensPackageName: string | null;
  lensPriceInr: number;
  prescription: PrescriptionData | null;
}
