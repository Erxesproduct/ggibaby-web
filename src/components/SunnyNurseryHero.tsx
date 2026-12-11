"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Baby, Heart, ShieldCheck, ShoppingBag, Sparkles } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatMnt, getEffectivePrice } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

interface StageSpotlight {
  id: string;
  label: string;
  badge: string;
  headline: string;
  subline: string;
  product: Product;
}

export function SunnyNurseryHero({
  newbornProd,
  teetherProd,
  feedingProd,
  toddlerProd,
}: {
  newbornProd: Product;
  teetherProd: Product;
  feedingProd: Product;
  toddlerProd: Product;
}) {
  const { addToCart, setCartDrawerOpen } = useStore();

  const stages: StageSpotlight[] = [
    {
      id: "feeding",
      label: "6–12 сар · Нэмэлт хоол",
      badge: "Ээжүүдийн #1 сонголт",
      headline: "Хайртай үрсийнхээ баярт мөч бүрийг илүү хөөрхөн болгоё.",
      subline:
        "Munchkin & Nuby-ийн BPA-free асгардаггүй 360° аяга, бэнто сав, зөөлөн халбаганууд — бяцхан гарт яг тохирсон аюулгүй сонголт.",
      product: feedingProd,
    },
    {
      id: "teething",
      label: "3–6 сар · Шүдлэлт",
      badge: "Зөөлөн силикон · BPA-Free",
      headline: "Анхны цагаан шүдийг инээд хөөрөөр угтая.",
      subline:
        "Авокадо, гадил, модон түлхүүрэн хаздаг тоглоом болон жимсний силикон сосканууд хүүхдийн буйлыг зөөлөн амраана.",
      product: teetherProd,
    },
    {
      id: "newborn",
      label: "0+ сар · Нярай & Ээж",
      badge: "Төрсөн цагаас нь хамт",
      headline: "Шинэ мэндэлсэн бяцхан сахиусан тэнгэрт хамгийн зөөлөн асаргаа.",
      subline:
        "Хөхний саалтуур, угж хатаагч, хүүхдийн банн, нус сорогч зэрэг нярайн өдөр тутмын бүх хэрэгцээ нэг дор.",
      product: newbornProd,
    },
    {
      id: "toddler",
      label: "12–36+ сар · Бие даах үе",
      badge: "Асгардаггүй ухаалаг загвар",
      headline: "Өөрөө ууж, өөрөө идэж сурах хамгийн хөгжилтэй алхам.",
      subline:
        "Коала аяга, шарка & юникорн спорт аяга, бэнто хоолны саваар цэцэрлэг болон зугаалгаа илүү өнгөлөг болгоорой.",
      product: toddlerProd,
    },
  ];

  const [activeIdx, setActiveIdx] = useState(0);
  const current = stages[activeIdx];
  const price = getEffectivePrice(current.product);

  return (
    <section className="relative overflow-hidden bg-[#FFF0E4]">
      <div className="relative min-h-[590px] lg:min-h-[640px]">
        {/* Full-bleed sunlit adorable baby photograph */}
        <img
          src="/images/baby-hero.jpg"
          alt="GGI baby · Munchkin Mongolia"
          className="absolute inset-0 h-full w-full object-cover object-center lg:object-right"
        />
        {/* Soft creamy morning-milk scrim on left so text is crystal clear without hiding the smiling baby */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FFFBF5]/96 via-[#FFFBF5]/78 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#FFFBF5]/90 via-transparent to-transparent lg:hidden" />

        <div className="relative mx-auto flex min-h-[590px] max-w-7xl flex-col justify-between px-4 py-10 sm:px-6 lg:min-h-[640px] lg:flex-row lg:items-end lg:px-8 lg:py-14">
          {/* Left Warm Storytelling & Age Bubble Switcher */}
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F27D63]/30 bg-white/90 px-3.5 py-1.5 text-xs font-extrabold text-[#F27D63] shadow-sm backdrop-blur">
              <img
                src="/images/ggibaby-logo.png"
                alt=""
                className="h-5 w-5 object-contain"
              />
              <span>{current.badge}</span>
            </div>

            {/* Interactive Age Stage Pills */}
            <div className="mt-5 flex flex-wrap gap-2">
              {stages.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold transition ${
                    activeIdx === idx
                      ? "bg-[#F27D63] text-white shadow-[0_8px_20px_-6px_rgba(242,125,99,0.75)]"
                      : "bg-white/85 text-[#7A6760] hover:bg-white hover:text-[#3A2B26]"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>

            <h1 className="mt-5 font-display text-3xl font-bold leading-[1.16] text-[#3A2B26] sm:text-5xl">
              {current.headline}
            </h1>

            <p className="mt-4 max-w-lg text-sm font-semibold leading-relaxed text-[#7A6760] sm:text-base">
              {current.subline}
            </p>

            {/* Trust Micro-Chips */}
            <div className="mt-5 flex flex-wrap gap-2.5 text-xs font-bold text-[#3A2B26]">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E9F8F2] px-3 py-1 text-[#248F6E]">
                <ShieldCheck className="h-3.5 w-3.5" />
                100% BPA-Free баталгаат
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF4CC] px-3 py-1 text-[#B5720C]">
                <Sparkles className="h-3.5 w-3.5" />
                Бүх бараа -5% хямдралтай
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF0F5] px-3 py-1 text-[#D95B82]">
                <Heart className="h-3.5 w-3.5" fill="currentColor" />
                54+ өхөөрдөм бараа
              </span>
            </div>

            {/* Official Brands Strip visible right at the top above the fold */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#7A6760]">
                Албан ёсны брэнд:
              </span>
              {[
                { name: "Munchkin", img: "/images/brands/munchkin.jpg", href: "/shop?brand=Munchkin" },
                { name: "Nuby", img: "/images/brands/nuby.jpg", href: "/shop?brand=Nuby" },
                { name: "Brushbaby", img: "/images/brands/brushbaby.jpg", href: "/shop?brand=Brushbaby" },
                { name: "Babybio", img: "/images/brands/babybio.jpg", href: "/shop?brand=Babybio" },
              ].map((b) => (
                <Link
                  key={b.name}
                  href={b.href}
                  className="group inline-flex items-center gap-2 rounded-full border-2 border-white bg-white/95 py-1 pl-1 pr-3 text-xs font-extrabold text-[#3A2B26] shadow-sm transition hover:-translate-y-0.5 hover:border-[#F27D63]"
                >
                  <img
                    src={b.img}
                    alt={b.name}
                    className="h-7 w-7 rounded-full object-cover"
                  />
                  <span>{b.name}</span>
                </Link>
              ))}
            </div>

            {/* CTAs */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-full bg-[#F27D63] px-7 py-3.5 text-xs font-extrabold text-white shadow-[0_12px_28px_-6px_rgba(242,125,99,0.8)] transition hover:bg-[#D96248]"
              >
                <span>Бүх бараа үзэх</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#milestone-builder"
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#38B593]/40 bg-white/90 px-6 py-3.5 text-xs font-extrabold text-[#248F6E] backdrop-blur transition hover:bg-[#E9F8F2]"
              >
                <Baby className="h-4 w-4" />
                <span>Насаар нь багц угсрах</span>
              </a>
            </div>
          </div>

          {/* Right Floating Cute Spotlight Card */}
          <div className="mt-8 w-full max-w-xs lg:mt-0">
            <div className="rounded-[2rem] border-2 border-white bg-white/92 p-4 shadow-[0_20px_45px_-18px_rgba(58,43,38,0.22)] backdrop-blur-md">
              <div className="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-wider">
                <span className="rounded-full bg-[#E9F8F2] px-2.5 py-0.5 text-[#248F6E]">
                  {current.product.ageStage}
                </span>
                <span className="text-[#F27D63]">{current.product.brand}</span>
              </div>

              <div className="mt-3 flex items-center gap-3">
                <Link
                  href={`/products/${current.product.slug}`}
                  className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-[#FFFBF5] p-1.5"
                >
                  <img
                    src={current.product.images[0] || "/images/ggibaby-logo.png"}
                    alt={current.product.name}
                    className="h-full w-full object-contain"
                  />
                </Link>
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/products/${current.product.slug}`}
                    className="line-clamp-2 font-display text-sm font-bold text-[#3A2B26] hover:text-[#F27D63]"
                  >
                    {current.product.name}
                  </Link>
                  <div className="mt-1 flex items-baseline gap-1.5">
                    <span className="text-base font-extrabold text-[#F27D63]">
                      {formatMnt(price)}
                    </span>
                    {current.product.isOnSale && (
                      <span className="text-[11px] text-[#7A6760] line-through">
                        {formatMnt(current.product.price)}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  addToCart(current.product, 1);
                  setCartDrawerOpen(true);
                }}
                className="mt-3.5 flex w-full items-center justify-center gap-2 rounded-full bg-[#38B593] py-2.5 text-xs font-extrabold text-white transition hover:bg-[#248F6E]"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span>Шууд сагслах</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Cute Scalloped Cloud Bottom Wave */}
      <svg
        viewBox="0 0 1440 54"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative -mt-1 block w-full text-[#FFFBF5]"
        preserveAspectRatio="none"
      >
        <path
          d="M0 36C120 8 240 8 360 32C480 56 600 56 720 32C840 8 960 8 1080 32C1200 56 1320 56 1440 28V54H0V36Z"
          fill="currentColor"
        />
      </svg>
    </section>
  );
}
