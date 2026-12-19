'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import {
  CheckCircle2,
  Eye,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
} from 'lucide-react';
import { useCart } from './CartProvider';
import { formatInr } from '@/lib/pricing';
import type {
  LensPackageDTO,
  PrescriptionData,
  ProductDTO,
  VisionType,
} from '@/lib/types';

interface ReviewItem {
  id: string;
  authorName: string;
  rating: number;
  title: string;
  comment: string;
  verified: boolean;
  createdAt: string;
}

interface Props {
  product: ProductDTO;
  lensPackages: LensPackageDTO[];
  initialReviews: ReviewItem[];
}

const VISION_OPTIONS: { value: VisionType; label: string; subtitle: string }[] = [
  {
    value: 'SINGLE_VISION',
    label: 'Single Vision Power',
    subtitle: 'Distance, myopia, hyperopia, or reading prescription',
  },
  {
    value: 'BIFOCAL_PROGRESSIVE',
    label: 'Progressive / Multifocal',
    subtitle: 'Seamless distance + intermediate + reading zones',
  },
  {
    value: 'ZERO_POWER',
    label: 'Zero Power (Computer / Fashion)',
    subtitle: 'Blue-light filter & anti-glare with 0.00 power',
  },
  {
    value: 'FRAME_ONLY',
    label: 'Frame Only',
    subtitle: 'Order frame without prescription lenses',
  },
];

const SPH_VALUES = [
  '+4.00', '+3.50', '+3.00', '+2.50', '+2.00', '+1.50', '+1.00', '+0.50', '+0.25',
  '0.00',
  '-0.25', '-0.50', '-0.75', '-1.00', '-1.25', '-1.50', '-1.75', '-2.00', '-2.25',
  '-2.50', '-2.75', '-3.00', '-3.50', '-4.00', '-4.50', '-5.00', '-5.50', '-6.00',
  '-6.50', '-7.00', '-8.00',
];

const CYL_VALUES = ['0.00', '-0.25', '-0.50', '-0.75', '-1.00', '-1.25', '-1.50', '-2.00', '-2.50'];

export function ProductDetailClient({ product, lensPackages, initialReviews }: Props) {
  const { addItem } = useCart();
  const isFrameOptical =
    product.category === 'EYEGLASSES' ||
    product.category === 'KIDS_EYEWEAR' ||
    product.category === 'SUNGLASSES';

  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [visionType, setVisionType] = useState<VisionType>(
    isFrameOptical ? 'SINGLE_VISION' : 'FRAME_ONLY'
  );
  const [selectedLensId, setSelectedLensId] = useState<string>(
    lensPackages.find((l) => l.tier === 'BLUE_SHIELD')?.id || lensPackages[0]?.id || ''
  );

  // Prescription input state
  const [rxMode, setRxMode] = useState<'MANUAL' | 'SUBMIT_LATER' | 'CLINIC_EXAM'>('SUBMIT_LATER');
  const [pd, setPd] = useState('63');
  const [odSph, setOdSph] = useState('-1.00');
  const [odCyl, setOdCyl] = useState('0.00');
  const [odAxis, setOdAxis] = useState('90');
  const [odAdd, setOdAdd] = useState('+1.50');
  const [osSph, setOsSph] = useState('-1.00');
  const [osCyl, setOsCyl] = useState('0.00');
  const [osAxis, setOsAxis] = useState('90');
  const [osAdd, setOsAdd] = useState('+1.50');

  // Review form state
  const [reviews, setReviews] = useState<ReviewItem[]>(initialReviews);
  const [revName, setRevName] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revTitle, setRevTitle] = useState('');
  const [revComment, setRevComment] = useState('');
  const [revStatus, setRevStatus] = useState<string | null>(null);
  const [revSubmitting, setRevSubmitting] = useState(false);

  const activeVariant = product.variants[selectedVariantIdx] ?? {
    name: 'Signature Finish',
    hex: '#121820',
    imageUrl: product.imageUrl,
  };

  const compatibleLenses = useMemo(() => {
    if (visionType === 'ZERO_POWER') {
      return lensPackages.filter((l) => l.tier === 'ZERO_POWER' || l.tier === 'BLUE_SHIELD');
    }
    if (visionType === 'BIFOCAL_PROGRESSIVE') {
      return lensPackages.filter((l) => l.tier === 'PROGRESSIVE_HD');
    }
    return lensPackages.filter((l) => l.tier !== 'ZERO_POWER' && l.tier !== 'PROGRESSIVE_HD');
  }, [lensPackages, visionType]);

  const activeLens = useMemo(() => {
    if (!isFrameOptical || visionType === 'FRAME_ONLY') return null;
    return compatibleLenses.find((l) => l.id === selectedLensId) ?? compatibleLenses[0] ?? null;
  }, [isFrameOptical, visionType, compatibleLenses, selectedLensId]);

  const totalUnitPrice = product.priceInr + (activeLens?.priceInr || 0);

  function handleAddToBag() {
    let prescription: PrescriptionData | null = null;

    if (
      (isFrameOptical && (visionType === 'SINGLE_VISION' || visionType === 'BIFOCAL_PROGRESSIVE')) ||
      product.category === 'CONTACT_LENSES'
    ) {
      prescription =
        rxMode === 'MANUAL'
          ? {
              mode: 'MANUAL',
              pd,
              od: {
                sph: odSph,
                cyl: odCyl,
                axis: odCyl !== '0.00' ? odAxis : '',
                add: visionType === 'BIFOCAL_PROGRESSIVE' ? odAdd : '',
              },
              os: {
                sph: osSph,
                cyl: osCyl,
                axis: osCyl !== '0.00' ? osAxis : '',
                add: visionType === 'BIFOCAL_PROGRESSIVE' ? osAdd : '',
              },
            }
          : { mode: rxMode };
    }

    const cartKey = [
      product.id,
      activeVariant.name,
      visionType,
      activeLens?.id || 'none',
      prescription?.mode || 'none',
      prescription?.mode === 'MANUAL' ? `${odSph}/${osSph}/${pd}` : '',
    ].join('|');

    addItem({
      cartKey,
      productId: product.id,
      slug: product.slug,
      name: product.name,
      brand: product.brand,
      imageUrl: activeVariant.imageUrl || product.imageUrl,
      variantColor: activeVariant.name,
      quantity: 1,
      unitPriceInr: product.priceInr,
      visionType: isFrameOptical ? visionType : 'FRAME_ONLY',
      lensPackageId: activeLens?.id ?? null,
      lensPackageName: activeLens?.name ?? null,
      lensPriceInr: activeLens?.priceInr ?? 0,
      prescription,
    });
  }

  async function handleReviewSubmit(e: React.FormEvent) {
    e.preventDefault();
    setRevSubmitting(true);
    setRevStatus(null);
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: product.id,
          authorName: revName,
          rating: revRating,
          title: revTitle,
          comment: revComment,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setRevStatus(data.error || 'Could not submit review.');
      } else {
        setReviews((prev) => [data.review, ...prev]);
        setRevName('');
        setRevTitle('');
        setRevComment('');
        setRevStatus('Thank you! Your review has been published.');
      }
    } catch {
      setRevStatus('Network error while submitting review.');
    } finally {
      setRevSubmitting(false);
    }
  }

  return (
    <div className="space-y-16">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left Gallery & Measurements */}
        <div className="lg:col-span-6 space-y-6">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-ivory-300 bg-white shadow-soft">
            <Image
              src={activeVariant.imageUrl || product.imageUrl}
              alt={`${product.name} in ${activeVariant.name}`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          {/* Optical Dimensions Card */}
          <div className="rounded-2xl border border-ivory-300 bg-white p-5 shadow-card">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-emerald-800 mb-3">
              <Ruler className="h-4 w-4" />
              Optical Specifications &amp; Fit
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="rounded-xl bg-ivory-100 p-3">
                <p className="text-[11px] text-obsidian-500">Fit Profile</p>
                <p className="mt-0.5 text-sm font-semibold text-obsidian-900">{product.fitSize}</p>
              </div>
              <div className="rounded-xl bg-ivory-100 p-3">
                <p className="text-[11px] text-obsidian-500">Lens Width</p>
                <p className="mt-0.5 font-mono text-sm font-semibold text-obsidian-900">
                  {product.lensWidthMm > 0 ? `${product.lensWidthMm} mm` : 'Standard'}
                </p>
              </div>
              <div className="rounded-xl bg-ivory-100 p-3">
                <p className="text-[11px] text-obsidian-500">Bridge</p>
                <p className="mt-0.5 font-mono text-sm font-semibold text-obsidian-900">
                  {product.bridgeWidthMm > 0 ? `${product.bridgeWidthMm} mm` : '—'}
                </p>
              </div>
              <div className="rounded-xl bg-ivory-100 p-3">
                <p className="text-[11px] text-obsidian-500">Temple</p>
                <p className="mt-0.5 font-mono text-sm font-semibold text-obsidian-900">
                  {product.templeLengthMm > 0 ? `${product.templeLengthMm} mm` : '—'}
                </p>
              </div>
            </div>
            {product.clinicalNotes && (
              <p className="mt-4 rounded-xl bg-emerald-50 border border-emerald-200/70 p-3 text-xs text-emerald-950 leading-relaxed">
                <strong className="font-semibold">Optometrist Note:</strong> {product.clinicalNotes}
              </p>
            )}
          </div>
        </div>

        {/* Right Configuration Column */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-emerald-800">
                {product.brand} · SKU {product.sku}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-obsidian-700">
                <Star className="h-3.5 w-3.5 fill-champagne-500 text-champagne-500" />
                {product.avgRating?.toFixed(1) || '5.0'} ({reviews.length} reviews)
              </span>
            </div>
            <h1 className="mt-1.5 font-serif text-3xl sm:text-4xl font-semibold text-obsidian-900">
              {product.name}
            </h1>
            <p className="mt-3 text-sm sm:text-base text-obsidian-600 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Price Summary */}
          <div className="flex items-baseline gap-3 border-y border-ivory-300 py-4">
            <span className="font-serif text-3xl font-semibold text-obsidian-900 tabular-nums">
              {formatInr(totalUnitPrice)}
            </span>
            {product.compareAtInr && product.compareAtInr > product.priceInr && (
              <span className="text-sm text-obsidian-500 line-through tabular-nums">
                {formatInr(product.compareAtInr + (activeLens?.priceInr || 0))}
              </span>
            )}
            <span className="text-xs text-emerald-800 font-medium">
              {activeLens ? `Includes ${activeLens.name}` : 'Frame price incl. GST'}
            </span>
          </div>

          {/* Color Variants */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-obsidian-700 mb-2.5">
              Finish: <span className="text-obsidian-900">{activeVariant.name}</span>
            </p>
            <div className="flex flex-wrap gap-2.5">
              {product.variants.map((variant, idx) => (
                <button
                  key={variant.name}
                  type="button"
                  onClick={() => setSelectedVariantIdx(idx)}
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-all ${
                    selectedVariantIdx === idx
                      ? 'border-emerald-800 bg-emerald-50 text-emerald-950 ring-1 ring-emerald-800'
                      : 'border-ivory-300 bg-white text-obsidian-700 hover:border-obsidian-400'
                  }`}
                >
                  <span
                    className="h-3.5 w-3.5 rounded-full border border-black/15"
                    style={{ backgroundColor: variant.hex }}
                  />
                  {variant.name}
                </button>
              ))}
            </div>
          </div>

          {/* Step 1: Vision Type & Lens Configurator */}
          {isFrameOptical && (
            <div className="space-y-5 rounded-2xl border border-ivory-300 bg-white p-5 shadow-card">
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-widest text-emerald-800 mb-3 flex items-center gap-1.5">
                  <Eye className="h-4 w-4" /> Step 1: Select Vision Type
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {VISION_OPTIONS.map((opt) => {
                    const active = visionType === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => {
                          setVisionType(opt.value);
                          const nextList = lensPackages.filter((l) => {
                            if (opt.value === 'ZERO_POWER')
                              return l.tier === 'ZERO_POWER' || l.tier === 'BLUE_SHIELD';
                            if (opt.value === 'BIFOCAL_PROGRESSIVE')
                              return l.tier === 'PROGRESSIVE_HD';
                            return l.tier !== 'ZERO_POWER' && l.tier !== 'PROGRESSIVE_HD';
                          });
                          if (nextList[0]) setSelectedLensId(nextList[0].id);
                        }}
                        className={`text-left rounded-xl border p-3 transition-all ${
                          active
                            ? 'border-emerald-800 bg-emerald-50 ring-1 ring-emerald-800'
                            : 'border-ivory-300 bg-ivory-50 hover:border-obsidian-400'
                        }`}
                      >
                        <p className="text-xs font-semibold text-obsidian-900">{opt.label}</p>
                        <p className="text-[11px] text-obsidian-600 mt-0.5">{opt.subtitle}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {visionType !== 'FRAME_ONLY' && (
                <div>
                  <h2 className="text-xs font-semibold uppercase tracking-widest text-emerald-800 mb-3 flex items-center gap-1.5">
                    <Sparkles className="h-4 w-4" /> Step 2: Select Lens Package
                  </h2>
                  <div className="space-y-2.5">
                    {compatibleLenses.map((lp) => {
                      const active = activeLens?.id === lp.id;
                      return (
                        <button
                          key={lp.id}
                          type="button"
                          onClick={() => setSelectedLensId(lp.id)}
                          className={`w-full text-left rounded-xl border p-3.5 transition-all ${
                            active
                              ? 'border-emerald-800 bg-emerald-50 ring-1 ring-emerald-800'
                              : 'border-ivory-300 bg-white hover:border-obsidian-400'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-semibold text-obsidian-900">
                              {lp.name}
                            </span>
                            <span className="text-sm font-bold text-emerald-900 tabular-nums">
                              +{formatInr(lp.priceInr)}
                            </span>
                          </div>
                          <p className="text-xs text-obsidian-600 mt-1">{lp.recommendedFor}</p>
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {lp.coatings.slice(0, 3).map((c) => (
                              <span
                                key={c}
                                className="rounded bg-ivory-200 px-2 py-0.5 text-[10px] font-medium text-obsidian-700"
                              >
                                {c}
                              </span>
                            ))}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {(visionType === 'SINGLE_VISION' || visionType === 'BIFOCAL_PROGRESSIVE') && (
                <div>
                  <h2 className="text-xs font-semibold uppercase tracking-widest text-emerald-800 mb-3">
                    Step 3: Prescription (Rx) Details
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-3">
                    <button
                      type="button"
                      onClick={() => setRxMode('SUBMIT_LATER')}
                      className={`rounded-xl border px-3 py-2 text-xs font-medium ${
                        rxMode === 'SUBMIT_LATER'
                          ? 'border-emerald-800 bg-emerald-50 text-emerald-900 font-semibold'
                          : 'border-ivory-300 text-obsidian-700'
                      }`}
                    >
                      Share Rx Later / WhatsApp
                    </button>
                    <button
                      type="button"
                      onClick={() => setRxMode('MANUAL')}
                      className={`rounded-xl border px-3 py-2 text-xs font-medium ${
                        rxMode === 'MANUAL'
                          ? 'border-emerald-800 bg-emerald-50 text-emerald-900 font-semibold'
                          : 'border-ivory-300 text-obsidian-700'
                      }`}
                    >
                      Enter Power Now
                    </button>
                    <button
                      type="button"
                      onClick={() => setRxMode('CLINIC_EXAM')}
                      className={`rounded-xl border px-3 py-2 text-xs font-medium ${
                        rxMode === 'CLINIC_EXAM'
                          ? 'border-emerald-800 bg-emerald-50 text-emerald-900 font-semibold'
                          : 'border-ivory-300 text-obsidian-700'
                      }`}
                    >
                      Test at Kanhaiya Clinic
                    </button>
                  </div>

                  {rxMode === 'MANUAL' && (
                    <div className="rounded-xl border border-ivory-300 bg-ivory-50 p-3.5 space-y-3 font-mono text-xs">
                      <div className="grid grid-cols-5 gap-2 text-[11px] font-semibold text-obsidian-600">
                        <span>Eye</span>
                        <span>SPH</span>
                        <span>CYL</span>
                        <span>AXIS</span>
                        <span>{visionType === 'BIFOCAL_PROGRESSIVE' ? 'ADD' : 'PD (mm)'}</span>
                      </div>

                      <div className="grid grid-cols-5 gap-2 items-center">
                        <span className="font-semibold text-obsidian-900">OD (Right)</span>
                        <select
                          aria-label="Right eye sphere"
                          value={odSph}
                          onChange={(e) => setOdSph(e.target.value)}
                          className="rounded border border-ivory-400 bg-white px-1.5 py-1.5"
                        >
                          {SPH_VALUES.map((v) => (
                            <option key={v} value={v}>
                              {v}
                            </option>
                          ))}
                        </select>
                        <select
                          aria-label="Right eye cylinder"
                          value={odCyl}
                          onChange={(e) => setOdCyl(e.target.value)}
                          className="rounded border border-ivory-400 bg-white px-1.5 py-1.5"
                        >
                          {CYL_VALUES.map((v) => (
                            <option key={v} value={v}>
                              {v}
                            </option>
                          ))}
                        </select>
                        <input
                          type="number"
                          min={0}
                          max={180}
                          disabled={odCyl === '0.00'}
                          value={odAxis}
                          onChange={(e) => setOdAxis(e.target.value)}
                          aria-label="Right eye axis"
                          className="rounded border border-ivory-400 bg-white px-2 py-1.5 disabled:opacity-40"
                        />
                        {visionType === 'BIFOCAL_PROGRESSIVE' ? (
                          <input
                            type="text"
                            value={odAdd}
                            onChange={(e) => setOdAdd(e.target.value)}
                            aria-label="Right eye add"
                            className="rounded border border-ivory-400 bg-white px-2 py-1.5"
                          />
                        ) : (
                          <input
                            type="number"
                            min={50}
                            max={78}
                            value={pd}
                            onChange={(e) => setPd(e.target.value)}
                            aria-label="Pupillary distance"
                            className="rounded border border-ivory-400 bg-white px-2 py-1.5"
                          />
                        )}
                      </div>

                      <div className="grid grid-cols-5 gap-2 items-center">
                        <span className="font-semibold text-obsidian-900">OS (Left)</span>
                        <select
                          aria-label="Left eye sphere"
                          value={osSph}
                          onChange={(e) => setOsSph(e.target.value)}
                          className="rounded border border-ivory-400 bg-white px-1.5 py-1.5"
                        >
                          {SPH_VALUES.map((v) => (
                            <option key={v} value={v}>
                              {v}
                            </option>
                          ))}
                        </select>
                        <select
                          aria-label="Left eye cylinder"
                          value={osCyl}
                          onChange={(e) => setOsCyl(e.target.value)}
                          className="rounded border border-ivory-400 bg-white px-1.5 py-1.5"
                        >
                          {CYL_VALUES.map((v) => (
                            <option key={v} value={v}>
                              {v}
                            </option>
                          ))}
                        </select>
                        <input
                          type="number"
                          min={0}
                          max={180}
                          disabled={osCyl === '0.00'}
                          value={osAxis}
                          onChange={(e) => setOsAxis(e.target.value)}
                          aria-label="Left eye axis"
                          className="rounded border border-ivory-400 bg-white px-2 py-1.5 disabled:opacity-40"
                        />
                        {visionType === 'BIFOCAL_PROGRESSIVE' ? (
                          <input
                            type="text"
                            value={osAdd}
                            onChange={(e) => setOsAdd(e.target.value)}
                            aria-label="Left eye add"
                            className="rounded border border-ivory-400 bg-white px-2 py-1.5"
                          />
                        ) : (
                          <span className="text-[10px] text-obsidian-500">Dual PD: {pd}mm</span>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Add to Bag CTA */}
          <div className="space-y-3">
            <button
              type="button"
              disabled={product.stockCount <= 0}
              onClick={handleAddToBag}
              className="flex w-full items-center justify-center gap-2.5 rounded-full bg-emerald-800 px-8 py-4 text-sm font-bold uppercase tracking-wider text-white shadow-soft hover:bg-emerald-900 transition-colors disabled:bg-obsidian-400 disabled:cursor-not-allowed"
            >
              <ShoppingBag className="h-4 w-4" />
              {product.stockCount > 0
                ? `Add to Bag · ${formatInr(totalUnitPrice)}`
                : 'Currently Out of Stock'}
            </button>

            <div className="grid grid-cols-2 gap-3 text-xs text-obsidian-600">
              <div className="flex items-center gap-2 rounded-xl border border-ivory-300 bg-white px-3 py-2.5">
                <Truck className="h-4 w-4 text-emerald-800 shrink-0" />
                <span>Free delivery over ₹1,999</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-ivory-300 bg-white px-3 py-2.5">
                <ShieldCheck className="h-4 w-4 text-emerald-800 shrink-0" />
                <span>1-Year Warranty &amp; Rx Guarantee</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Reviews & Submission */}
      <section className="border-t border-ivory-300 pt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-4">
          <h2 className="font-serif text-3xl font-semibold text-obsidian-900">
            Verified Patient Reviews ({reviews.length})
          </h2>
          {reviews.length === 0 ? (
            <p className="text-sm text-obsidian-600">
              Be the first to share your experience wearing {product.name}.
            </p>
          ) : (
            <div className="space-y-4">
              {reviews.map((r) => (
                <div
                  key={r.id}
                  className="rounded-2xl border border-ivory-300 bg-white p-5 shadow-card"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-champagne-500">
                      {Array.from({ length: r.rating }).map((_, idx) => (
                        <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                    {r.verified && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-800">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Verified Wearer
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 font-semibold text-sm text-obsidian-900">{r.title}</h3>
                  <p className="mt-1 text-sm text-obsidian-600">{r.comment}</p>
                  <p className="mt-3 text-xs font-medium text-obsidian-500">— {r.authorName}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-5">
          <form
            onSubmit={handleReviewSubmit}
            className="rounded-2xl border border-ivory-300 bg-white p-6 shadow-card space-y-4"
          >
            <h3 className="font-serif text-2xl font-semibold text-obsidian-900">Write a Review</h3>
            <div>
              <label htmlFor="rev-name" className="block text-xs font-semibold text-obsidian-700 mb-1">
                Your Name
              </label>
              <input
                id="rev-name"
                type="text"
                required
                value={revName}
                onChange={(e) => setRevName(e.target.value)}
                className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label htmlFor="rev-rating" className="block text-xs font-semibold text-obsidian-700 mb-1">
                Rating
              </label>
              <select
                id="rev-rating"
                value={revRating}
                onChange={(e) => setRevRating(Number(e.target.value))}
                className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-sm"
              >
                <option value={5}>5 Stars — Exceptional</option>
                <option value={4}>4 Stars — Very Good</option>
                <option value={3}>3 Stars — Good</option>
                <option value={2}>2 Stars — Fair</option>
                <option value={1}>1 Star — Needs Improvement</option>
              </select>
            </div>
            <div>
              <label htmlFor="rev-title" className="block text-xs font-semibold text-obsidian-700 mb-1">
                Headline
              </label>
              <input
                id="rev-title"
                type="text"
                required
                value={revTitle}
                onChange={(e) => setRevTitle(e.target.value)}
                placeholder="Comfortable bridge fit and crisp optics"
                className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label htmlFor="rev-comment" className="block text-xs font-semibold text-obsidian-700 mb-1">
                Your Experience
              </label>
              <textarea
                id="rev-comment"
                rows={3}
                required
                value={revComment}
                onChange={(e) => setRevComment(e.target.value)}
                className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={revSubmitting}
              className="w-full rounded-full bg-obsidian-900 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-emerald-800 transition-colors disabled:opacity-60"
            >
              {revSubmitting ? 'Publishing...' : 'Publish Review'}
            </button>
            {revStatus && <p className="text-xs text-emerald-800 font-medium">{revStatus}</p>}
          </form>
        </div>
      </section>
    </div>
  );
}
