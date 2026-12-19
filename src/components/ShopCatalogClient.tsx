'use client';

import React, { useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Filter, Search, SlidersHorizontal, X } from 'lucide-react';
import { FRAME_MATERIALS, FRAME_SHAPES, PRODUCT_CATEGORIES } from '@/lib/constants';
import type { ProductDTO } from '@/lib/types';
import { ProductCard } from './ProductCard';

interface Props {
  initialProducts: ProductDTO[];
  initialCategory?: string;
  initialShape?: string;
  initialQuery?: string;
}

export function ShopCatalogClient({
  initialProducts,
  initialCategory = 'ALL',
  initialShape = 'ALL',
  initialQuery = '',
}: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [category, setCategory] = useState(initialCategory);
  const [shape, setShape] = useState(initialShape);
  const [material, setMaterial] = useState(searchParams.get('material') || 'ALL');
  const [gender, setGender] = useState(searchParams.get('gender') || 'ALL');
  const [sort, setSort] = useState(searchParams.get('sort') || 'featured');
  const [query, setQuery] = useState(initialQuery);
  const [inStockOnly, setInStockOnly] = useState(false);

  const updateUrl = (next: Record<string, string>) => {
    const params = new URLSearchParams();
    const merged = {
      category,
      shape,
      material,
      gender,
      sort,
      q: query,
      ...next,
    };
    Object.entries(merged).forEach(([k, v]) => {
      if (v && v !== 'ALL' && v !== 'featured') params.set(k, v);
    });
    const qs = params.toString();
    router.replace(qs ? `/shop?${qs}` : '/shop', { scroll: false });
  };

  const filtered = useMemo(() => {
    const qLower = query.trim().toLowerCase();
    const list = initialProducts.filter((p) => {
      if (category !== 'ALL' && p.category !== category) return false;
      if (shape !== 'ALL' && p.frameShape !== shape) return false;
      if (material !== 'ALL' && p.material !== material) return false;
      if (gender !== 'ALL' && p.gender !== gender) return false;
      if (inStockOnly && p.stockCount <= 0) return false;
      if (qLower) {
        const hay = `${p.name} ${p.brand} ${p.description} ${p.sku}`.toLowerCase();
        if (!hay.includes(qLower)) return false;
      }
      return true;
    });

    if (sort === 'price_asc') return [...list].sort((a, b) => a.priceInr - b.priceInr);
    if (sort === 'price_desc') return [...list].sort((a, b) => b.priceInr - a.priceInr);
    return list;
  }, [initialProducts, category, shape, material, gender, inStockOnly, query, sort]);

  const resetFilters = () => {
    setCategory('ALL');
    setShape('ALL');
    setMaterial('ALL');
    setGender('ALL');
    setSort('featured');
    setQuery('');
    setInStockOnly(false);
    router.replace('/shop', { scroll: false });
  };

  const hasActiveFilter =
    category !== 'ALL' ||
    shape !== 'ALL' ||
    material !== 'ALL' ||
    gender !== 'ALL' ||
    inStockOnly ||
    query.trim().length > 0;

  return (
    <div className="space-y-8">
      {/* Category Pill Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => {
            setCategory('ALL');
            updateUrl({ category: 'ALL' });
          }}
          className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
            category === 'ALL'
              ? 'bg-obsidian-900 text-ivory-50'
              : 'border border-ivory-300 bg-white text-obsidian-700 hover:bg-ivory-200'
          }`}
        >
          All Optical ({initialProducts.length})
        </button>
        {PRODUCT_CATEGORIES.map((c) => (
          <button
            key={c.value}
            type="button"
            onClick={() => {
              setCategory(c.value);
              updateUrl({ category: c.value });
            }}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              category === c.value
                ? 'bg-emerald-800 text-white'
                : 'border border-ivory-300 bg-white text-obsidian-700 hover:bg-ivory-200'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Filter Toolbar */}
      <div className="rounded-2xl border border-ivory-300 bg-white p-4 shadow-card">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
          <div className="relative lg:col-span-2">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-obsidian-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                updateUrl({ q: e.target.value });
              }}
              placeholder="Search frame name, titanium, SKU..."
              aria-label="Search eyewear catalog"
              className="w-full rounded-xl border border-ivory-300 bg-ivory-50 py-2.5 pl-10 pr-3 text-sm text-obsidian-900 placeholder:text-obsidian-500 focus:border-emerald-800 focus:outline-none"
            />
          </div>

          <select
            aria-label="Filter by frame shape"
            value={shape}
            onChange={(e) => {
              setShape(e.target.value);
              updateUrl({ shape: e.target.value });
            }}
            className="rounded-xl border border-ivory-300 bg-ivory-50 px-3 py-2.5 text-sm text-obsidian-800 focus:border-emerald-800 focus:outline-none"
          >
            <option value="ALL">All Shapes</option>
            {FRAME_SHAPES.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by material"
            value={material}
            onChange={(e) => {
              setMaterial(e.target.value);
              updateUrl({ material: e.target.value });
            }}
            className="rounded-xl border border-ivory-300 bg-ivory-50 px-3 py-2.5 text-sm text-obsidian-800 focus:border-emerald-800 focus:outline-none"
          >
            <option value="ALL">All Materials</option>
            {FRAME_MATERIALS.map((m) => (
              <option key={m.value} value={m.value}>
                {m.label}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by wearer"
            value={gender}
            onChange={(e) => {
              setGender(e.target.value);
              updateUrl({ gender: e.target.value });
            }}
            className="rounded-xl border border-ivory-300 bg-ivory-50 px-3 py-2.5 text-sm text-obsidian-800 focus:border-emerald-800 focus:outline-none"
          >
            <option value="ALL">All Wearers</option>
            <option value="UNISEX">Unisex</option>
            <option value="MEN">Men</option>
            <option value="WOMEN">Women</option>
            <option value="KIDS">Kids</option>
          </select>

          <select
            aria-label="Sort products"
            value={sort}
            onChange={(e) => {
              setSort(e.target.value);
              updateUrl({ sort: e.target.value });
            }}
            className="rounded-xl border border-ivory-300 bg-ivory-50 px-3 py-2.5 text-sm text-obsidian-800 focus:border-emerald-800 focus:outline-none"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-ivory-200 pt-3 text-xs text-obsidian-600">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-medium text-obsidian-800">
              <SlidersHorizontal className="h-3.5 w-3.5 text-emerald-800" />
              Showing {filtered.length} of {initialProducts.length} items
            </span>
            <label className="inline-flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="rounded border-ivory-400 text-emerald-800 focus:ring-emerald-800"
              />
              In Stock Only
            </label>
          </div>
          {hasActiveFilter && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 font-semibold text-emerald-800 hover:underline"
            >
              <X className="h-3.5 w-3.5" /> Clear Filters
            </button>
          )}
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-ivory-300 bg-white p-12 text-center shadow-card">
          <Filter className="mx-auto h-8 w-8 text-obsidian-400 mb-3" />
          <h2 className="font-serif text-2xl font-semibold text-obsidian-900">
            No matching eyewear found
          </h2>
          <p className="mt-2 text-sm text-obsidian-600 max-w-md mx-auto">
            Try clearing a shape or material filter, or book an in-clinic styling consult for
            custom frame sourcing.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 rounded-full bg-emerald-800 px-6 py-2.5 text-xs font-semibold text-white hover:bg-emerald-900 transition-colors"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
