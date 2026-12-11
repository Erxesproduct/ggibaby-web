import React from "react";
import Link from "next/link";
import { ArrowRight, Baby, Heart, Instagram, MapPin, Phone, ShieldCheck, Sparkles } from "lucide-react";
import {
  AGE_STAGES,
  COLLECTIONS,
  getAllProducts,
  getFeaturedProducts,
  getProductById,
  getProductsByCollection,
  getShopMeta,
} from "@/lib/catalog";
import { SunnyNurseryHero } from "@/components/SunnyNurseryHero";
import { BabyCloudCard } from "@/components/BabyCloudCard";
import { BabyMilestoneBuilder } from "@/components/BabyMilestoneBuilder";

const AGE_COLORS = [
  "bg-[#FFF0F5] text-[#D95B82] hover:bg-[#F59AB3] hover:text-white",
  "bg-[#E9F8F2] text-[#248F6E] hover:bg-[#38B593] hover:text-white",
  "bg-[#FFF5DC] text-[#C57D12] hover:bg-[#F8C548] hover:text-[#3A2B26]",
  "bg-[#EAF6FF] text-[#2B7DB8] hover:bg-[#60AEE8] hover:text-white",
  "bg-[#FFF0E4] text-[#E0684B] hover:bg-[#F27D63] hover:text-white",
  "bg-[#F3EEFF] text-[#7A54C7] hover:bg-[#9D7BE0] hover:text-white",
  "bg-[#E9F8F2] text-[#248F6E] hover:bg-[#38B593] hover:text-white",
];

export default function HomePage() {
  const shop = getShopMeta();
  const allProducts = getAllProducts();
  const featured = getFeaturedProducts(8);

  const newbornProd = getProductById(301931) || allProducts[0];
  const teetherProd = getProductById(462404) || allProducts[1];
  const feedingProd = getProductById(646402) || allProducts[2];
  const toddlerProd = getProductById(461692) || allProducts[3];

  return (
    <div>
      {/* 1. Adorable Sunlit Nursery Hero with Age Stage Switcher & Brand Medallions */}
      <SunnyNurseryHero
        newbornProd={newbornProd}
        teetherProd={teetherProd}
        feedingProd={feedingProd}
        toddlerProd={toddlerProd}
      />

      {/* 1.5 Official Brands Showcase (Munchkin, Nuby, Brush-Baby, Babybio — right at top like ggibaby.zochil.shop) */}
      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#F27D63]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Брэндээр сонгох</span>
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#3A2B26] sm:text-3xl">
              Албан ёсны 4 брэнд
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-xs font-extrabold text-[#F27D63] hover:underline"
          >
            Бүх брэнд үзэх →
          </Link>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            {
              name: "Munchkin",
              subtitle: "360° аяга, бэнто сав, хооллолт & усны тоглоом",
              badge: `${allProducts.filter((p) => p.brand === "Munchkin").length} бараа бэлэн`,
              img: "/images/brands/munchkin.jpg",
              href: "/shop?brand=Munchkin",
              ring: "border-[#F27D63]/20 hover:border-[#F27D63]",
              pill: "bg-[#FFF0E4] text-[#F27D63]",
            },
            {
              name: "Nuby",
              subtitle: "Хаздаг тоглоом, соска, угж & нярайн асаргаа",
              badge: `${allProducts.filter((p) => p.brand === "Nuby").length} бараа бэлэн`,
              img: "/images/brands/nuby.jpg",
              href: "/shop?brand=Nuby",
              ring: "border-[#38B593]/25 hover:border-[#38B593]",
              pill: "bg-[#E9F8F2] text-[#248F6E]",
            },
            {
              name: "Brush-Baby",
              subtitle: "Хүүхдийн автомат сойз, шүдний оо & амны салфетка",
              badge: "Утас: 8008-6310",
              img: "/images/brands/brushbaby.jpg",
              href: "/shop?brand=Brushbaby",
              ring: "border-[#3BA7E1]/25 hover:border-[#3BA7E1]",
              pill: "bg-[#EAF6FF] text-[#1D7BB5]",
            },
            {
              name: "Babybio",
              subtitle: "Францын органик сүү, каш, нухаш & жигнэмэг",
              badge: "Утас: 8008-6710",
              img: "/images/brands/babybio.jpg",
              href: "/shop?brand=Babybio",
              ring: "border-[#F59AB3]/30 hover:border-[#EE3E62]",
              pill: "bg-[#FFF0F5] text-[#D93D63]",
            },
          ].map((b) => (
            <Link
              key={b.name}
              href={b.href}
              className={`baby-card group flex flex-col overflow-hidden rounded-[2rem] border-2 bg-white shadow-sm ${b.ring}`}
            >
              <div className="aspect-[16/11] w-full overflow-hidden bg-white">
                <img
                  src={b.img}
                  alt={b.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-[#3A2B26]">{b.name}</h3>
                    <ArrowRight className="h-4 w-4 text-[#7A6760] transition group-hover:translate-x-1 group-hover:text-[#F27D63]" />
                  </div>
                  <p className="mt-1 line-clamp-2 text-[11px] font-semibold leading-relaxed text-[#7A6760]">
                    {b.subtitle}
                  </p>
                </div>
                <span className={`mt-3 w-fit rounded-full px-3 py-1 text-[10px] font-extrabold ${b.pill}`}>
                  {b.badge}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 2. Shop by Baby's Age Rainbow Bubble Bar */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border-2 border-[#F27D63]/12 bg-white p-6 shadow-sm sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Baby className="h-5 w-5 text-[#F27D63]" />
              <h2 className="font-display text-xl font-bold text-[#3A2B26] sm:text-2xl">
                Хүүхдийн насаар хайх
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-xs font-extrabold text-[#F27D63] hover:underline"
            >
              Бүгдийг үзэх →
            </Link>
          </div>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {AGE_STAGES.map((stage, i) => (
              <Link
                key={stage}
                href={`/shop?age=${encodeURIComponent(stage)}`}
                className={`rounded-full px-5 py-2.5 text-xs font-extrabold transition ${
                  AGE_COLORS[i % AGE_COLORS.length]
                }`}
              >
                {stage}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Pastel Nursery Worlds Grid */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#38B593]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>5 Хөөрхөн Ертөнц</span>
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold text-[#3A2B26] sm:text-4xl">
              Хайртай үрсдээ хэрэгтэй бүхэн
            </h2>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#F27D63]/25 bg-white px-5 py-2.5 text-xs font-extrabold text-[#3A2B26] hover:border-[#F27D63] hover:text-[#F27D63]"
          >
            <span>Бүх {allProducts.length} бараа</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {COLLECTIONS.map((col) => {
            const items = getProductsByCollection(col.key);
            const cover = items[0]?.images[0] || "/images/ggibaby-logo.png";
            return (
              <Link
                key={col.key}
                href={`/shop?collection=${col.key}`}
                className={`baby-card group flex flex-col justify-between overflow-hidden rounded-[2rem] border-2 border-white p-5 ${col.pastelBg}`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-[11px] font-extrabold ${col.accentText}`}>
                    {items.length} бараа
                  </span>
                  <ArrowRight className={`h-4 w-4 transition group-hover:translate-x-1 ${col.accentText}`} />
                </div>
                <div className="my-4 flex h-32 items-center justify-center rounded-3xl bg-white/85 p-3">
                  <img
                    src={cover}
                    alt={col.titleMn}
                    className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold leading-snug text-[#3A2B26]">
                    {col.titleMn}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-[11px] font-semibold text-[#7A6760]">
                    {col.subtitleMn}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4. Featured Adorable Picks */}
      <section className="mx-auto max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#F27D63]">
              <Heart className="h-3.5 w-3.5" fill="currentColor" />
              <span>Ээжүүдийн хайртай сонголт</span>
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold text-[#3A2B26] sm:text-4xl">
              Хамгийн их таалагддаг бүтээгдэхүүнүүд
            </h2>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-full bg-[#F27D63] px-5 py-2.5 text-xs font-extrabold text-white shadow-sm hover:bg-[#D96248]"
          >
            <span>Бүх бараа үзэх</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {featured.map((product) => (
            <BabyCloudCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 5. Interactive Baby Milestone Gift Box Builder */}
      <BabyMilestoneBuilder products={allProducts} />

      {/* 6. Official Brands & Food City Showroom */}
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <div className="grid gap-5 rounded-[2.2rem] border-2 border-[#38B593]/20 bg-white p-7 sm:p-10 lg:grid-cols-3">
          <div className="flex items-start gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF0E4] text-[#F27D63]">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-[#3A2B26]">
                GGI Plus Нэрийн дэлгүүр
              </h3>
              <p className="mt-1 text-xs font-semibold leading-relaxed text-[#7A6760]">
                {shop.address} — өөрөө ирж үзээд авах боломжтой (0₮).
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E9F8F2] text-[#248F6E]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-[#3A2B26]">
                Албан ёсны дистрибьютор
              </h3>
              <p className="mt-1 text-xs font-semibold leading-relaxed text-[#7A6760]">
                Munchkin, Nuby, Brushbaby, Babybio албан ёсны баталгаат бүтээгдэхүүн · QPay &amp; eBarimt.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF0F5] text-[#D95B82]">
              <Phone className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-[#3A2B26]">
                Зөвлөгөө · {shop.phone}
              </h3>
              <p className="mt-1 text-xs font-semibold leading-relaxed text-[#7A6760]">
                Munchkin/Nuby: {shop.phone} · Babybio: {shop.babybioPhone}
              </p>
              <a
                href={shop.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#F27D63] hover:underline"
              >
                <Instagram className="h-3.5 w-3.5" />
                <span>@munchkinmongolia</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
