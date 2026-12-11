"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useStore } from "@/lib/store-context";
import { formatMnt, getShopMeta } from "@/lib/catalog";

export default function CartPage() {
  const shop = getShopMeta();
  const { cart, cartSubtotal, updateCartQuantity, removeFromCart } = useStore();
  const remaining = Math.max(0, shop.freeDeliveryThresholdMnt - cartSubtotal);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-[2.2rem] bg-gradient-to-r from-[#FFF0E4] via-[#FFF7DC] to-[#E9F8F2] p-7 sm:p-10">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#F27D63]">
          Baby Shopping Bag
        </p>
        <h1 className="mt-1.5 font-display text-4xl font-bold text-[#3A2B26]">Таны сагс</h1>
      </div>

      {cart.length === 0 ? (
        <div className="mt-8 rounded-3xl border-2 border-[#F27D63]/12 bg-white py-16 text-center">
          <ShoppingBag className="mx-auto h-10 w-10 text-[#F27D63]/40" />
          <p className="mt-3 text-sm font-semibold text-[#7A6760]">Сагс хоосон байна.</p>
          <Link
            href="/shop"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#F27D63] px-6 py-2.5 text-xs font-extrabold text-white"
          >
            <span>Дэлгүүр үзэх</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="space-y-3">
            {cart.map((item) => (
              <div
                key={`${item.productId}-${item.selectedOption || ""}`}
                className="flex flex-col gap-4 rounded-3xl border-2 border-[#F27D63]/12 bg-white p-4 sm:flex-row sm:items-center"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-24 w-24 shrink-0 rounded-2xl bg-[#FFFBF5] object-contain p-1.5"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#38B593]">
                    {item.brand} · {item.ageStage}
                  </p>
                  <Link
                    href={`/products/${item.slug}`}
                    className="font-display text-base font-bold text-[#3A2B26] hover:text-[#F27D63]"
                  >
                    {item.name}
                  </Link>
                  <p className="mt-1 text-xs font-bold text-[#F27D63]">
                    {formatMnt(item.unitPrice)}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <div className="inline-flex items-center rounded-full border-2 border-[#F27D63]/15 bg-[#FFFBF5]">
                    <button
                      type="button"
                      onClick={() =>
                        updateCartQuantity(item.productId, item.selectedOption, item.quantity - 1)
                      }
                      className="px-3 py-1.5 hover:text-[#F27D63]"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="px-2 text-xs font-extrabold">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() =>
                        updateCartQuantity(item.productId, item.selectedOption, item.quantity + 1)
                      }
                      className="px-3 py-1.5 hover:text-[#F27D63]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <span className="w-24 text-right text-sm font-extrabold text-[#3A2B26]">
                    {formatMnt(item.unitPrice * item.quantity)}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.productId, item.selectedOption)}
                    className="text-[#7A6760] hover:text-[#F27D63]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <aside className="h-fit rounded-3xl border-2 border-[#F27D63]/20 bg-white p-6">
            <h2 className="font-display text-2xl font-bold text-[#3A2B26]">Төлбөрийн дүн</h2>
            <div className="mt-4 space-y-2 text-sm font-semibold">
              <div className="flex justify-between text-[#7A6760]">
                <span>Барааны дүн</span>
                <span className="text-[#3A2B26]">{formatMnt(cartSubtotal)}</span>
              </div>
              <div className="flex justify-between text-[#7A6760]">
                <span>УБ хүргэлт</span>
                <span className="text-[#248F6E]">
                  {remaining === 0 ? "ҮНЭГҮЙ (0₮)" : "6,000₮"}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#F27D63]/15 pt-3 text-base font-extrabold text-[#3A2B26]">
                <span>Нийт</span>
                <span className="font-display text-2xl text-[#F27D63]">
                  {formatMnt(cartSubtotal + (remaining === 0 ? 0 : 6000))}
                </span>
              </div>
            </div>

            {remaining > 0 && (
              <p className="mt-3 rounded-2xl bg-[#E9F8F2] p-3 text-xs font-bold text-[#248F6E]">
                {formatMnt(remaining)} нэмбэл УБ хотод ҮНЭГҮЙ хүргэнэ!
              </p>
            )}

            <Link
              href="/checkout"
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#F27D63] py-3.5 text-xs font-extrabold text-white shadow-[0_12px_26px_-6px_rgba(242,125,99,0.8)] hover:bg-[#D96248]"
            >
              <span>Захиалга баталгаажуулах</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
