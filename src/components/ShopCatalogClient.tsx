"use client";

import React, { useMemo, useState } from "react";
import { Baby, Search, SlidersHorizontal, X } from "lucide-react";
import type { CollectionKey, Product } from "@/lib/types";
import { AGE_STAGES, COLLECTIONS, getBrandList, getEffectivePrice } from "@/lib/catalog";
import { BabyCloudCard } from "@/components/BabyCloudCard";

type SortMode = "featured" | "price-asc" | "price-desc";

export function ShopCatalogClient({
  products,
  initialCollection,
  initialBrand,
  initialAge,
  initialQuery,
}: {
  products: Product[];
  initialCollection?: string;
  initialBrand?: string;
  initialAge?: string;
  initialQuery?: string;
}) {
  const brands = useMemo(() => {
    const existing = getBrandList();
    const map = new Map(existing.map((b) => [b.name, b.count]));
    const ordered = ["Munchkin", "Nuby", "Brushbaby", "Babybio"];
    return ordered.map((name) => ({ name, count: map.get(name) || 0 }));
  }, []);
  const [collection, setCollection] = useState<string>(initialCollection || "all");
  const [brand, setBrand] = useState<string>(initialBrand || "all");
  const [age, setAge] = useState<string>(initialAge || "all");
  const [query, setQuery] = useState<string>(initialQuery || "");
  const [sort, setSort] = useState<SortMode>("featured");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((p) => {
      if (collection !== "all" && p.collectionKey !== (collection as CollectionKey)) return false;
      if (brand !== "all" && p.brand.toLowerCase() !== brand.toLowerCase()) return false;
      if (age !== "all" && p.ageStage !== age) return false;
      if (q) {
        const hay = `${p.name} ${p.brand} ${p.ageStage} ${p.categoryName}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sort === "price-asc") {
      return [...list].sort((a, b) => getEffectivePrice(a) - getEffectivePrice(b));
    }
    if (sort === "price-desc") {
      return [...list].sort((a, b) => getEffectivePrice(b) - getEffectivePrice(a));
    }
    return [...list].sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
  }, [products, collection, brand, age, query, sort]);

  function resetAll() {
    setCollection("all");
    setBrand("all");
    setAge("all");
    setQuery("");
    setSort("featured");
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Sunny Banner */}
      <div className="rounded-[2.2rem] bg-gradient-to-r from-[#FFF0E4] via-[#FFF7DC] to-[#E9F8F2] p-6 sm:p-9">
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#F27D63]">
          GGI baby · {products.length} өхөөрдөм бүтээгдэхүүн
        </p>
        <h1 className="mt-1.5 font-display text-3xl font-bold text-[#3A2B26] sm:text-5xl">
          Хүүхдийн барааны цуглуулга
        </h1>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A6760]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Коала аяга, бэнто сав, авокадо хаздаг, соска..."
              className="w-full rounded-full border-2 border-white bg-white/95 py-3 pl-11 pr-4 text-xs font-semibold text-[#3A2B26] placeholder:text-[#7A6760] focus:border-[#F27D63] focus:outline-none"
            />
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border-2 border-white bg-white px-4 py-2.5">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#F27D63]" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortMode)}
              className="bg-transparent text-xs font-bold text-[#3A2B26] focus:outline-none"
            >
              <option value="featured">Онцлох эхэндээ</option>
              <option value="price-asc">Үнэ: Багаас их рүү</option>
              <option value="price-desc">Үнэ: Ихээс бага руу</option>
            </select>
          </div>
        </div>
      </div>

      {/* Collection Tabs */}
      <div className="mt-6 flex gap-2 overflow-x-auto pb-2 no-scrollbar">
        <button
          type="button"
          onClick={() => setCollection("all")}
          className={`shrink-0 rounded-full px-4 py-2 text-xs font-extrabold transition ${
            collection === "all"
              ? "bg-[#3A2B26] text-white"
              : "border border-[#F27D63]/20 bg-white text-[#3A2B26] hover:border-[#F27D63]"
          }`}
        >
          Бүгд ({products.length})
        </button>
        {COLLECTIONS.map((col) => {
          const count = products.filter((p) => p.collectionKey === col.key).length;
          return (
            <button
              key={col.key}
              type="button"
              onClick={() => setCollection(col.key)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-extrabold transition ${
                collection === col.key
                  ? "bg-[#F27D63] text-white"
                  : "border border-[#F27D63]/20 bg-white text-[#3A2B26] hover:border-[#F27D63]"
              }`}
            >
              {col.titleMn} ({count})
            </button>
          );
        })}
      </div>

      {/* Age & Brand Filter Strip */}
      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <span className="mr-1 inline-flex items-center gap-1 text-[11px] font-extrabold text-[#38B593]">
          <Baby className="h-3.5 w-3.5" />
          Нас:
        </span>
        <button
          type="button"
          onClick={() => setAge("all")}
          className={`rounded-full px-3 py-1 text-[11px] font-bold ${
            age === "all" ? "bg-[#38B593] text-white" : "bg-white text-[#7A6760] hover:text-[#3A2B26]"
          }`}
        >
          Бүх нас
        </button>
        {AGE_STAGES.map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setAge(st)}
            className={`rounded-full px-3 py-1 text-[11px] font-bold ${
              age === st ? "bg-[#38B593] text-white" : "bg-white text-[#7A6760] hover:text-[#3A2B26]"
            }`}
          >
            {st}
          </button>
        ))}

        <span className="ml-2 mr-1 text-[11px] font-extrabold text-[#F27D63]">Брэнд:</span>
        <button
          type="button"
          onClick={() => setBrand("all")}
          className={`rounded-full px-3 py-1 text-[11px] font-bold ${
            brand === "all" ? "bg-[#F27D63] text-white" : "bg-white text-[#7A6760]"
          }`}
        >
          Бүгд
        </button>
        {brands.map((b) => (
          <button
            key={b.name}
            type="button"
            onClick={() => setBrand(b.name)}
            className={`rounded-full px-3 py-1 text-[11px] font-bold ${
              brand.toLowerCase() === b.name.toLowerCase()
                ? "bg-[#F27D63] text-white"
                : "bg-white text-[#7A6760]"
            }`}
          >
            {b.name} ({b.count})
          </button>
        ))}

        {(collection !== "all" || brand !== "all" || age !== "all" || query) && (
          <button
            type="button"
            onClick={resetAll}
            className="ml-2 inline-flex items-center gap-1 text-xs font-extrabold text-[#F27D63] hover:underline"
          >
            <X className="h-3.5 w-3.5" />
            Цэвэрлэх
          </button>
        )}
      </div>

      {/* Grid */}
      <div className="mt-7">
        <p className="mb-4 text-xs font-bold text-[#7A6760]">
          Нийт <strong className="text-[#3A2B26]">{filtered.length}</strong> бүтээгдэхүүн
        </p>

        {filtered.length === 0 ? (
          <div className="rounded-3xl border-2 border-[#F27D63]/15 bg-white px-6 py-14 text-center">
            <p className="font-display text-2xl font-bold text-[#3A2B26]">
              {brand === "Babybio" || brand === "Brushbaby"
                ? `${brand} брэндийн бараа нэрийн дэлгүүр болон утсаар захиалга авч байна`
                : "Хайлтад тохирох бараа олдсонгүй"}
            </p>
            {(brand === "Babybio" || brand === "Brushbaby") && (
              <p className="mx-auto mt-2 max-w-lg text-xs font-semibold leading-relaxed text-[#7A6760]">
                {brand === "Babybio"
                  ? 'Babybio органик сүү, каш, нухаш захиалах бол 8008-6710 дугаарт залгах эсвэл Яармаг, Food City 3 давхар "GGI Plus" нэрийн дэлгүүрт хандаарай.'
                  : 'Brush-Baby шүдний сойз, оо захиалах бол 8008-6310 дугаарт залгах эсвэл Яармаг, Food City 3 давхар "GGI Plus" нэрийн дэлгүүрт хандаарай.'}
              </p>
            )}
            <button
              type="button"
              onClick={resetAll}
              className="mt-5 rounded-full bg-[#F27D63] px-6 py-2.5 text-xs font-extrabold text-white hover:bg-[#D96248]"
            >
              Бэлэн байгаа бүх бараа харах ({products.length})
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
            {filtered.map((product) => (
              <BabyCloudCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
