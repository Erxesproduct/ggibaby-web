"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";
import { useStore } from "@/lib/store-context";
import { getAllProducts } from "@/lib/catalog";
import { BabyCloudCard } from "@/components/BabyCloudCard";

export default function WishlistPage() {
  const { wishlist } = useStore();
  const saved = getAllProducts().filter((p) => wishlist.includes(p.id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-[2.2rem] bg-gradient-to-r from-[#FFF0F5] via-[#FFF0E4] to-[#E9F8F2] p-7 sm:p-10">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#D95B82]">
          Baby Wishlist
        </p>
        <h1 className="mt-1.5 font-display text-4xl font-bold text-[#3A2B26]">
          Хайртай үрийн жагсаалт ({saved.length})
        </h1>
      </div>

      {saved.length === 0 ? (
        <div className="mt-8 rounded-3xl border-2 border-[#F27D63]/12 bg-white py-16 text-center">
          <Heart className="mx-auto h-10 w-10 text-[#F59AB3]" />
          <p className="mt-3 text-sm font-semibold text-[#7A6760]">
            Одоогоор хадгалсан бүтээгдэхүүн алга.
          </p>
          <Link
            href="/shop"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#F27D63] px-6 py-2.5 text-xs font-extrabold text-white"
          >
            <span>Дэлгүүр үзэх</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {saved.map((p) => (
            <BabyCloudCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
