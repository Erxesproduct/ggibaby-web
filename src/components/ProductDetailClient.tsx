"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Baby,
  CheckCircle2,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
} from "lucide-react";
import type { Product } from "@/lib/types";
import { formatMnt, getEffectivePrice } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";
import { BabyCloudCard } from "@/components/BabyCloudCard";

export function ProductDetailClient({
  product,
  related,
}: {
  product: Product;
  related: Product[];
}) {
  const { addToCart, toggleWishlist, isWishlisted, setCartDrawerOpen } = useStore();
  const images = product.images.length > 0 ? product.images : ["/images/ggibaby-logo.png"];
  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);

  const price = getEffectivePrice(product);
  const wished = isWishlisted(product.id);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/shop"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7A6760] hover:text-[#F27D63]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Бүх бараа руу буцах</span>
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1.05fr_1fr]">
        {/* Gallery */}
        <div>
          <div className="overflow-hidden rounded-[2.2rem] border-2 border-[#F27D63]/15 bg-white p-6">
            <div className="aspect-square w-full overflow-hidden rounded-3xl bg-[#FFFBF5]">
              <img
                src={images[activeImg]}
                alt={product.name}
                className="h-full w-full object-contain"
              />
            </div>
          </div>
          {images.length > 1 && (
            <div className="mt-3 flex gap-2.5 overflow-x-auto pb-1 no-scrollbar">
              {images.map((img, i) => (
                <button
                  key={`${img}-${i}`}
                  type="button"
                  onClick={() => setActiveImg(i)}
                  className={`h-16 w-16 shrink-0 overflow-hidden rounded-2xl border-2 bg-white p-1.5 transition ${
                    activeImg === i ? "border-[#F27D63]" : "border-transparent opacity-70"
                  }`}
                >
                  <img src={img} alt="" className="h-full w-full object-contain" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#FFF0E4] px-3.5 py-1 text-xs font-extrabold text-[#F27D63]">
                {product.brand}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#E9F8F2] px-3.5 py-1 text-xs font-extrabold text-[#248F6E]">
                <Baby className="h-3.5 w-3.5" />
                {product.ageStage}
              </span>
              <span className="font-mono text-[11px] text-[#7A6760]">SKU: {product.sku}</span>
            </div>

            <h1 className="mt-4 font-display text-3xl font-bold leading-snug text-[#3A2B26] sm:text-4xl">
              {product.name}
            </h1>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="font-display text-4xl font-bold text-[#F27D63]">
                {formatMnt(price)}
              </span>
              {product.isOnSale && (
                <>
                  <span className="text-base text-[#7A6760] line-through">
                    {formatMnt(product.price)}
                  </span>
                  <span className="rounded-full bg-[#F8C548] px-3 py-1 text-xs font-extrabold text-[#3A2B26]">
                    -{product.discountPercent}% ОНЛАЙН ХЯМДРАЛ
                  </span>
                </>
              )}
            </div>

            <div className="mt-5 rounded-3xl border-2 border-[#F59AB3]/25 bg-[#FFF0E4]/65 p-5">
              <div className="flex items-start gap-2.5">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#F27D63]" />
                <p className="text-sm font-semibold leading-relaxed text-[#3A2B26]">
                  {product.cuteNote}
                </p>
              </div>
              {product.description && product.description !== product.cuteNote && (
                <p className="mt-3 whitespace-pre-line border-t border-[#F27D63]/15 pt-3 text-xs leading-relaxed text-[#7A6760]">
                  {product.description}
                </p>
              )}
            </div>

            {/* Qty + Add */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center rounded-full border-2 border-[#F27D63]/20 bg-white px-2 py-1.5">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="p-2 hover:text-[#F27D63]"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-9 text-center text-sm font-extrabold">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(20, q + 1))}
                  className="p-2 hover:text-[#F27D63]"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  addToCart(product, qty);
                  setCartDrawerOpen(true);
                }}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#F27D63] px-6 py-3.5 text-xs font-extrabold text-white shadow-[0_12px_28px_-6px_rgba(242,125,99,0.8)] transition hover:bg-[#D96248]"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Сагсанд нэмэх · {formatMnt(price * qty)}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label="Хадгалах"
                className={`flex h-12 w-12 items-center justify-center rounded-full border-2 transition ${
                  wished
                    ? "border-[#F59AB3] bg-[#F59AB3] text-white"
                    : "border-[#F27D63]/20 bg-white text-[#3A2B26] hover:border-[#F59AB3]"
                }`}
              >
                <Heart className="h-4 w-4" fill={wished ? "currentColor" : "none"} />
              </button>
            </div>

            {/* Safety Pillars */}
            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              <div className="rounded-3xl bg-[#E9F8F2] p-4">
                <ShieldCheck className="h-4 w-4 text-[#248F6E]" />
                <p className="mt-1.5 text-xs font-extrabold text-[#3A2B26]">100% BPA-Free</p>
                <p className="mt-0.5 text-[11px] font-semibold text-[#7A6760]">
                  Аюулгүй, баталгаатай хүүхдийн материал
                </p>
              </div>
              <div className="rounded-3xl bg-[#FFF5DC] p-4">
                <Truck className="h-4 w-4 text-[#C57D12]" />
                <p className="mt-1.5 text-xs font-extrabold text-[#3A2B26]">100,000₮+ Үнэгүй</p>
                <p className="mt-0.5 text-[11px] font-semibold text-[#7A6760]">
                  Улаанбаатар хотод шуурхай хүргэлттэй
                </p>
              </div>
              <div className="rounded-3xl bg-[#FFF0F5] p-4">
                <CheckCircle2 className="h-4 w-4 text-[#D95B82]" />
                <p className="mt-1.5 text-xs font-extrabold text-[#3A2B26]">QPay &amp; eBarimt</p>
                <p className="mt-0.5 text-[11px] font-semibold text-[#7A6760]">
                  Хувь хүн ба байгууллагын баримттай
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-16 border-t border-[#F27D63]/15 pt-12">
          <h2 className="font-display text-3xl font-bold text-[#3A2B26]">
            Бас таалагдах өхөөрдөм сонголтууд
          </h2>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {related.map((item) => (
              <BabyCloudCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
