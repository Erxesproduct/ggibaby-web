"use client";

import React from "react";
import Link from "next/link";
import { Heart, Package, ShoppingBag } from "lucide-react";
import { useStore } from "@/lib/store-context";

export default function AccountPage() {
  const { cartCount, wishlist, orders } = useStore();

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-[2.2rem] bg-gradient-to-r from-[#FFF0E4] via-[#FFF0F5] to-[#E9F8F2] p-7 sm:p-10">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#F27D63]">
          GGI baby Family
        </p>
        <h1 className="mt-1.5 font-display text-4xl font-bold text-[#3A2B26]">Миний булан</h1>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <Link
          href="/orders"
          className="rounded-3xl border-2 border-[#F27D63]/15 bg-white p-6 hover:border-[#F27D63]"
        >
          <Package className="h-6 w-6 text-[#F27D63]" />
          <p className="mt-3 font-display text-3xl font-bold text-[#3A2B26]">{orders.length}</p>
          <p className="text-xs font-bold text-[#7A6760]">Миний захиалгууд</p>
        </Link>
        <Link
          href="/wishlist"
          className="rounded-3xl border-2 border-[#F59AB3]/25 bg-white p-6 hover:border-[#F59AB3]"
        >
          <Heart className="h-6 w-6 text-[#F59AB3]" />
          <p className="mt-3 font-display text-3xl font-bold text-[#3A2B26]">{wishlist.length}</p>
          <p className="text-xs font-bold text-[#7A6760]">Хайртай жагсаалт</p>
        </Link>
        <Link
          href="/cart"
          className="rounded-3xl border-2 border-[#38B593]/20 bg-white p-6 hover:border-[#38B593]"
        >
          <ShoppingBag className="h-6 w-6 text-[#38B593]" />
          <p className="mt-3 font-display text-3xl font-bold text-[#3A2B26]">{cartCount}</p>
          <p className="text-xs font-bold text-[#7A6760]">Сагсан дахь бараа</p>
        </Link>
      </div>
    </div>
  );
}
