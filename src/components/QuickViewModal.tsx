"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Baby, Heart, ShoppingBag, Sparkles, X } from "lucide-react";
import { useStore } from "@/lib/store-context";
import { formatMnt, getEffectivePrice } from "@/lib/catalog";

export function QuickViewModal() {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    toggleWishlist,
    isWishlisted,
    setCartDrawerOpen,
  } = useStore();
  const [imgIdx, setImgIdx] = useState(0);

  if (!quickViewProduct) return null;

  const images =
    quickViewProduct.images.length > 0 ? quickViewProduct.images : ["/images/ggibaby-logo.png"];
  const safeIdx = imgIdx < images.length ? imgIdx : 0;
  const price = getEffectivePrice(quickViewProduct);
  const wished = isWishlisted(quickViewProduct.id);

  function handleClose() {
    setImgIdx(0);
    setQuickViewProduct(null);
  }

  return (
    <div className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#3A2B26]/55 p-4 backdrop-blur-sm">
      <div className="relative grid max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[2.2rem] border-2 border-[#F59AB3]/40 bg-[#FFFBF5] shadow-2xl md:grid-cols-2">
        <button
          type="button"
          onClick={handleClose}
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#3A2B26] shadow hover:bg-[#F27D63] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Image */}
        <div className="bg-[#FFF0E4] p-6">
          <div className="aspect-square overflow-hidden rounded-3xl bg-white p-3">
            <img
              src={images[safeIdx]}
              alt={quickViewProduct.name}
              className="h-full w-full object-contain"
            />
          </div>
          {images.length > 1 && (
            <div className="mt-3 flex gap-2 overflow-x-auto pb-1 no-scrollbar">
              {images.map((img, i) => (
                <button
                  key={`${img}-${i}`}
                  type="button"
                  onClick={() => setImgIdx(i)}
                  className={`h-14 w-14 shrink-0 overflow-hidden rounded-2xl border-2 bg-white p-1 ${
                    safeIdx === i ? "border-[#F27D63]" : "border-transparent opacity-70"
                  }`}
                >
                  <img src={img} alt="" className="h-full w-full object-contain" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col justify-between p-6 sm:p-7">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#E9F8F2] px-3 py-1 text-[11px] font-extrabold text-[#248F6E]">
                {quickViewProduct.brand}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF4CC] px-3 py-1 text-[11px] font-extrabold text-[#B5720C]">
                <Baby className="h-3 w-3" />
                {quickViewProduct.ageStage}
              </span>
            </div>

            <h3 className="mt-3 font-display text-2xl font-bold leading-snug text-[#3A2B26]">
              {quickViewProduct.name}
            </h3>

            <div className="mt-3 flex items-baseline gap-2.5">
              <span className="font-display text-3xl font-bold text-[#F27D63]">
                {formatMnt(price)}
              </span>
              {quickViewProduct.isOnSale && (
                <>
                  <span className="text-sm text-[#7A6760] line-through">
                    {formatMnt(quickViewProduct.price)}
                  </span>
                  <span className="rounded-full bg-[#F8C548] px-2.5 py-0.5 text-[10px] font-extrabold text-[#3A2B26]">
                    -{quickViewProduct.discountPercent}%
                  </span>
                </>
              )}
            </div>

            <p className="mt-4 flex items-start gap-2 rounded-2xl bg-[#FFF0E4]/80 p-3.5 text-xs leading-relaxed text-[#7A6760]">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#F27D63]" />
              <span>{quickViewProduct.shortDescription}</span>
            </p>
          </div>

          <div className="mt-6 space-y-2.5">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  addToCart(quickViewProduct, 1);
                  handleClose();
                  setCartDrawerOpen(true);
                }}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#F27D63] px-5 py-3 text-xs font-extrabold text-white shadow-[0_10px_24px_-6px_rgba(242,125,99,0.75)] hover:bg-[#D96248]"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Сагсанд нэмэх</span>
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(quickViewProduct.id)}
                className={`flex h-11 w-11 items-center justify-center rounded-full border-2 transition ${
                  wished
                    ? "border-[#F59AB3] bg-[#F59AB3] text-white"
                    : "border-[#F27D63]/20 text-[#3A2B26] hover:border-[#F59AB3]"
                }`}
              >
                <Heart className="h-4 w-4" fill={wished ? "currentColor" : "none"} />
              </button>
            </div>
            <Link
              href={`/products/${quickViewProduct.slug}`}
              onClick={handleClose}
              className="flex items-center justify-center gap-1.5 rounded-full border-2 border-[#38B593]/30 py-2.5 text-xs font-extrabold text-[#248F6E] hover:bg-[#E9F8F2]"
            >
              <span>Дэлгэрэнгүй үзэх</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
