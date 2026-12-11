"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Baby, Check, Gift, ShoppingBag, Sparkles } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatMnt, getEffectivePrice } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

type MilestoneId = "0m" | "3m" | "6m" | "12m";

const MILESTONES: Array<{ id: MilestoneId; label: string; sub: string; bg: string }> = [
  { id: "0m", label: "0+ сар · Нярай", sub: "Төрсөн цагаас асаргаа", bg: "bg-[#FFF0F5]" },
  { id: "3m", label: "3–6 сар · Шүдлэлт", sub: "Зөөлөн хаздаг & соска", bg: "bg-[#E9F8F2]" },
  { id: "6m", label: "6–12 сар · Хооллолт", sub: "Анхны нэмэлт хоол & аяга", bg: "bg-[#FFF5DC]" },
  { id: "12m", label: "12–36+ сар · Алхалт", sub: "Бэнто сав & усны аяга", bg: "bg-[#EAF6FF]" },
];

export function BabyMilestoneBuilder({ products }: { products: Product[] }) {
  const { addBabyBoxToCart } = useStore();
  const [milestone, setMilestone] = useState<MilestoneId>("6m");

  const box = useMemo(() => {
    const byId = (id: number) => products.find((p) => p.id === id);

    let picks: Array<{ tag: string; product?: Product }> = [];
    if (milestone === "0m") {
      picks = [
        { tag: "Ээжийн туслах", product: byId(301931) || products[0] },
        { tag: "Нярайн асаргаа", product: byId(316618) || products[1] },
        { tag: "Зөөлөн соска", product: byId(316485) || products[2] },
      ];
    } else if (milestone === "3m") {
      picks = [
        { tag: "Авокадо хаздаг", product: byId(462404) || products[0] },
        { tag: "Жимсний соска", product: byId(462416) || products[1] },
        { tag: "Усны тоглоом", product: byId(462401) || products[2] },
      ];
    } else if (milestone === "6m") {
      picks = [
        { tag: "360° аяга", product: byId(646396) || byId(461692) || products[0] },
        { tag: "Силикон халбага", product: byId(462399) || byId(316497) || products[1] },
        { tag: "Хос таваг", product: byId(829823) || products[2] },
      ];
    } else {
      picks = [
        { tag: "Бэнто сав", product: byId(646402) || products[0] },
        { tag: "Соруултай аяга", product: byId(462407) || byId(367269) || products[1] },
        { tag: "Халбага сэрээ ком", product: byId(714686) || byId(367265) || products[2] },
      ];
    }

    const valid = picks.filter((x): x is { tag: string; product: Product } => Boolean(x.product));
    const total = valid.reduce((sum, x) => sum + getEffectivePrice(x.product), 0);
    return { items: valid, total };
  }, [products, milestone]);

  return (
    <section id="milestone-builder" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-[2.4rem] border-2 border-[#F59AB3]/30 bg-gradient-to-br from-[#FFF0E4] via-[#FFFBF5] to-[#E9F8F2] p-6 shadow-sm sm:p-10">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr]">
          {/* Left Controls + Adorable Flatlay */}
          <div className="flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-extrabold text-[#F27D63] shadow-sm">
                <Gift className="h-3.5 w-3.5" />
                <span>Насанд нь таарсан бэлгийн багц</span>
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold text-[#3A2B26] sm:text-4xl">
                Бяцхан үрийнхээ насаар багц угсраарай
              </h2>
              <p className="mt-2 text-xs font-semibold leading-relaxed text-[#7A6760]">
                Хүүхдийнхээ сарыг сонгоход яг тэр үед нь хамгийн их хэрэг болох 3 өхөөрдөм
                бүтээгдэхүүнийг бид автоматаар бүрдүүлж өгнө.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-2.5">
                {MILESTONES.map((m) => {
                  const active = milestone === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setMilestone(m.id)}
                      className={`rounded-3xl border-2 p-3.5 text-left transition ${
                        active
                          ? "border-[#F27D63] bg-white shadow-md"
                          : `border-transparent ${m.bg} hover:border-[#F27D63]/40`
                      }`}
                    >
                      <p className="flex items-center gap-1.5 text-xs font-extrabold text-[#3A2B26]">
                        <Baby className="h-3.5 w-3.5 text-[#F27D63]" />
                        {m.label}
                      </p>
                      <p className="mt-0.5 text-[11px] font-semibold text-[#7A6760]">{m.sub}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 overflow-hidden rounded-3xl border-2 border-white shadow-sm">
              <img
                src="/images/nursery-flatlay.jpg"
                alt="GGI baby Nursery Starter Box"
                className="h-44 w-full object-cover"
              />
            </div>
          </div>

          {/* Right Curated 3-Item Box */}
          <div className="flex flex-col justify-between rounded-[2rem] border-2 border-white bg-white/90 p-6 shadow-sm">
            <div>
              <div className="flex items-center justify-between">
                <p className="font-display text-lg font-bold text-[#3A2B26]">
                  Санал болгох 3 бүтээгдэхүүн
                </p>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF4CC] px-3 py-1 text-[11px] font-extrabold text-[#B5720C]">
                  <Sparkles className="h-3 w-3" />
                  -5% хямдарсан үнэ
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {box.items.map(({ tag, product }, idx) => (
                  <div
                    key={product.id}
                    className="flex items-center gap-3.5 rounded-3xl border border-[#F27D63]/15 bg-[#FFFBF5] p-3"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FFF0E4] font-display text-sm font-bold text-[#F27D63]">
                      {idx + 1}
                    </span>
                    <Link
                      href={`/products/${product.slug}`}
                      className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-white p-1"
                    >
                      <img
                        src={product.images[0] || "/images/ggibaby-logo.png"}
                        alt={product.name}
                        className="h-full w-full object-contain"
                      />
                    </Link>
                    <div className="min-w-0 flex-1">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#38B593]">
                        {tag} · {product.brand}
                      </span>
                      <Link
                        href={`/products/${product.slug}`}
                        className="line-clamp-1 block font-display text-sm font-bold text-[#3A2B26] hover:text-[#F27D63]"
                      >
                        {product.name}
                      </Link>
                      <p className="mt-0.5 text-xs font-extrabold text-[#F27D63]">
                        {formatMnt(getEffectivePrice(product))}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-3xl bg-[#E9F8F2] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-bold text-[#248F6E]">Багцын нийт дүн</p>
                  <p className="font-display text-3xl font-bold text-[#3A2B26]">
                    {formatMnt(box.total)}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-[11px] font-extrabold text-[#248F6E]">
                  <Check className="h-3.5 w-3.5" />
                  {box.total >= 100000 ? "УБ ҮНЭГҮЙ хүргэлттэй!" : "Шуурхай хүргэлттэй"}
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  addBabyBoxToCart(
                    box.items.map((x) => ({ product: x.product, quantity: 1 })),
                    "Хайртай үрийн 3-тай багц"
                  )
                }
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#F27D63] py-3.5 text-xs font-extrabold text-white shadow-[0_12px_26px_-6px_rgba(242,125,99,0.8)] transition hover:bg-[#D96248]"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>3 бүтээгдэхүүнийг багцаар нь сагслах</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
