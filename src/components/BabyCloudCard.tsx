"use client";

import React from "react";
import Link from "next/link";
import { Baby, Eye, Heart, Plus } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatMnt, getEffectivePrice } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

export function BabyCloudCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isWishlisted, setQuickViewProduct } = useStore();
  const primaryImg = product.images[0] || "/images/ggibaby-logo.png";
  const price = getEffectivePrice(product);
  const wished = isWishlisted(product.id);

  return (
    <article className="baby-card group flex flex-col overflow-hidden rounded-[1.8rem] border-2 border-[#F27D63]/12 bg-white">
      {/* Clean Studio Product Frame */}
      <div className="relative aspect-square overflow-hidden bg-gradient-to-b from-[#FFFBF5] to-[#FFF4EB] p-4">
        <Link href={`/products/${product.slug}`} className="block h-full w-full">
          <img
            src={primaryImg}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Top Left Cute Pills */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-col gap-1.5">
          {product.isOnSale && product.discountPercent && (
            <span className="w-fit rounded-full bg-[#F8C548] px-2.5 py-0.5 text-[10px] font-extrabold text-[#3A2B26] shadow-sm">
              -{product.discountPercent}%
            </span>
          )}
          <span className="inline-flex w-fit items-center gap-1 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-extrabold text-[#38B593] shadow-sm">
            <Baby className="h-3 w-3" />
            {product.ageStage}
          </span>
        </div>

        {/* Top Right Quick Actions */}
        <div className="absolute right-3 top-3 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label="Хадгалах"
            className={`flex h-8 w-8 items-center justify-center rounded-full shadow-sm transition ${
              wished
                ? "bg-[#F59AB3] text-white"
                : "bg-white/95 text-[#7A6760] hover:bg-[#F59AB3] hover:text-white"
            }`}
          >
            <Heart className="h-3.5 w-3.5" fill={wished ? "currentColor" : "none"} />
          </button>
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            aria-label="Түргэн харах"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-[#7A6760] shadow-sm transition hover:bg-[#38B593] hover:text-white"
          >
            <Eye className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <span className="inline-block rounded-full bg-[#FFF0E4] px-2.5 py-0.5 text-[10px] font-extrabold text-[#F27D63]">
            {product.brand}
          </span>
          <Link
            href={`/products/${product.slug}`}
            className="mt-1.5 line-clamp-2 block font-display text-sm font-bold leading-snug text-[#3A2B26] transition hover:text-[#F27D63]"
          >
            {product.name}
          </Link>
        </div>

        <div className="mt-4 flex items-end justify-between gap-2">
          <div>
            <p className="text-base font-extrabold text-[#3A2B26]">{formatMnt(price)}</p>
            {product.isOnSale && (
              <p className="text-[11px] text-[#7A6760] line-through">{formatMnt(product.price)}</p>
            )}
          </div>

          <button
            type="button"
            onClick={() => addToCart(product, 1)}
            aria-label="Сагсанд нэмэх"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F27D63] text-white shadow-[0_8px_18px_-5px_rgba(242,125,99,0.75)] transition hover:scale-110 hover:bg-[#D96248]"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
