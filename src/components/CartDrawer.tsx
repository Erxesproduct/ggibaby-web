"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, Truck, X } from "lucide-react";
import { useStore } from "@/lib/store-context";
import { formatMnt, getShopMeta } from "@/lib/catalog";

export function CartDrawer() {
  const shop = getShopMeta();
  const {
    cart,
    cartSubtotal,
    cartDrawerOpen,
    setCartDrawerOpen,
    updateCartQuantity,
    removeFromCart,
  } = useStore();

  if (!cartDrawerOpen) return null;

  const threshold = shop.freeDeliveryThresholdMnt;
  const progress = Math.min(100, Math.round((cartSubtotal / threshold) * 100));
  const remaining = Math.max(0, threshold - cartSubtotal);

  return (
    <div className="no-print fixed inset-0 z-50 flex justify-end bg-[#3A2B26]/45 backdrop-blur-sm">
      <div className="flex h-full w-full max-w-md flex-col bg-[#FFFBF5] text-[#3A2B26] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#F27D63]/15 bg-[#FFF0E4] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#F27D63]" />
            <h2 className="font-display text-xl font-bold">Бяцхан сагс</h2>
          </div>
          <button
            type="button"
            onClick={() => setCartDrawerOpen(false)}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#3A2B26] shadow-sm hover:bg-[#F27D63] hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Free Delivery Progress */}
        <div className="border-b border-[#F27D63]/12 bg-[#E9F8F2] px-6 py-3">
          <div className="flex items-center gap-2 text-xs font-bold text-[#3A2B26]">
            <Truck className="h-4 w-4 text-[#38B593]" />
            {remaining === 0 ? (
              <span className="text-[#248F6E]">Улаанбаатар хотод ҮНЭГҮЙ хүргэлт нээгдлээ!</span>
            ) : (
              <span>
                <strong className="text-[#F27D63]">{formatMnt(remaining)}</strong> нэмбэл УБ-д ҮНЭГҮЙ хүргэнэ
              </span>
            )}
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-white">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#F27D63] via-[#F8C548] to-[#38B593] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <img src={shop.logo} alt="" className="bunny-bob h-20 w-20 object-contain" />
              <p className="mt-3 font-display text-xl font-bold">Сагс одоогоор хоосон байна</p>
              <p className="mt-1 text-xs text-[#7A6760]">
                Хайртай үрсдээ хэрэгтэй аяга, тоглоом, хооллох хэрэгслээсээ сонгоорой.
              </p>
              <Link
                href="/shop"
                onClick={() => setCartDrawerOpen(false)}
                className="mt-5 rounded-full bg-[#F27D63] px-6 py-2.5 text-xs font-extrabold text-white hover:bg-[#D96248]"
              >
                Дэлгүүр үзэх
              </Link>
            </div>
          ) : (
            <ul className="space-y-3">
              {cart.map((item) => (
                <li
                  key={`${item.productId}-${item.selectedOption || ""}`}
                  className="flex gap-3 rounded-3xl border border-[#F27D63]/15 bg-white p-3"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-20 w-20 shrink-0 rounded-2xl bg-[#FFFBF5] object-contain p-1"
                  />
                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/products/${item.slug}`}
                          onClick={() => setCartDrawerOpen(false)}
                          className="line-clamp-2 text-xs font-bold text-[#3A2B26] hover:text-[#F27D63]"
                        >
                          {item.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.productId, item.selectedOption)}
                          className="text-[#7A6760] hover:text-[#F27D63]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <p className="mt-0.5 text-[11px] font-extrabold text-[#F27D63]">
                        {formatMnt(item.unitPrice)}
                      </p>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-[#F27D63]/20 bg-[#FFFBF5]">
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(item.productId, item.selectedOption, item.quantity - 1)
                          }
                          className="px-2.5 py-1 hover:text-[#F27D63]"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-2 text-xs font-extrabold">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(item.productId, item.selectedOption, item.quantity + 1)
                          }
                          className="px-2.5 py-1 hover:text-[#F27D63]"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="text-xs font-extrabold text-[#3A2B26]">
                        {formatMnt(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t border-[#F27D63]/15 bg-white px-6 py-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#7A6760]">Нийт дүн</span>
              <span className="font-display text-2xl font-bold text-[#3A2B26]">
                {formatMnt(cartSubtotal)}
              </span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <Link
                href="/cart"
                onClick={() => setCartDrawerOpen(false)}
                className="flex items-center justify-center rounded-full border-2 border-[#F27D63]/25 py-3 text-xs font-extrabold text-[#3A2B26] hover:border-[#F27D63]"
              >
                Сагс харах
              </Link>
              <Link
                href="/checkout"
                onClick={() => setCartDrawerOpen(false)}
                className="flex items-center justify-center gap-1.5 rounded-full bg-[#F27D63] py-3 text-xs font-extrabold text-white shadow-[0_10px_22px_-6px_rgba(242,125,99,0.75)] hover:bg-[#D96248]"
              >
                <span>Захиалах</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
