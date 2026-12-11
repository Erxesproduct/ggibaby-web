import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, Phone, ShieldCheck, Truck } from "lucide-react";
import { DELIVERY_ZONES, FREE_DELIVERY_THRESHOLD_MNT, ORDER_STATUS_FLOW } from "@/lib/order-config";
import { formatMnt, getShopMeta } from "@/lib/catalog";

export const metadata = {
  title: "Хүргэлт ба Нөхцөл",
};

export default function DeliveryPage() {
  const shop = getShopMeta();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-[2.2rem] bg-gradient-to-r from-[#FFF0E4] via-[#FFF7DC] to-[#E9F8F2] p-7 sm:p-10">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#F27D63]">
          Delivery &amp; Care Promise
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold text-[#3A2B26] sm:text-5xl">
          Хүргэлтийн бүс &amp; Захиалгын нөхцөл
        </h1>
        <p className="mt-3 max-w-2xl text-sm font-semibold text-[#7A6760]">
          {formatMnt(FREE_DELIVERY_THRESHOLD_MNT)}-с дээш захиалгад Улаанбаатар хот дотор ҮНЭГҮЙ
          хүргэнэ. Яармаг Food City 3 давхарт байрлах &ldquo;GGI Plus&rdquo; дэлгүүрээс өөрөө авах боломжтой.
        </p>
      </div>

      {/* Zones */}
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {DELIVERY_ZONES.map((zone) => (
          <div
            key={zone.code}
            className="flex flex-col justify-between rounded-3xl border-2 border-[#F27D63]/12 bg-white p-6"
          >
            <div>
              <div className="flex items-center justify-between">
                <Truck className="h-5 w-5 text-[#F27D63]" />
                <span className="rounded-full bg-[#E9F8F2] px-3 py-1 text-xs font-extrabold text-[#248F6E]">
                  {zone.baseFeeMnt === 0 ? "ҮНЭГҮЙ (0₮)" : formatMnt(zone.baseFeeMnt)}
                </span>
              </div>
              <h2 className="mt-3 font-display text-xl font-bold text-[#3A2B26]">{zone.nameMn}</h2>
              <p className="mt-1.5 text-xs font-bold text-[#F27D63]">{zone.estimatedTimeMn}</p>
              <p className="mt-2.5 text-xs font-semibold leading-relaxed text-[#7A6760]">
                {zone.coverageMn}
              </p>
            </div>
            <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#F27D63]/10 pt-4">
              {zone.districts.map((d) => (
                <span
                  key={d}
                  className="rounded-full bg-[#FFFBF5] px-2.5 py-1 text-[10px] font-bold text-[#7A6760]"
                >
                  {d}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Order Statuses */}
      <section className="mt-10 rounded-3xl border-2 border-[#F27D63]/12 bg-white p-6 sm:p-8">
        <h2 className="font-display text-3xl font-bold text-[#3A2B26]">Захиалгын 6 шатлалт явц</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ORDER_STATUS_FLOW.filter((s) => s.code !== "cancelled").map((step) => (
            <div key={step.code} className="rounded-3xl bg-[#FFFBF5] p-4">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#38B593]" />
                <span className="text-xs font-extrabold text-[#248F6E]">Алхам {step.stepIndex}</span>
              </div>
              <p className="mt-1.5 font-display text-base font-bold text-[#3A2B26]">
                {step.labelMn}
              </p>
              <p className="mt-1 text-xs font-semibold leading-relaxed text-[#7A6760]">
                {step.descriptionMn}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Official Terms */}
      <section className="mt-10 rounded-[2rem] border-2 border-[#38B593]/25 bg-[#E9F8F2] p-7 sm:p-9">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-[#248F6E]" />
          <h2 className="font-display text-2xl font-bold text-[#3A2B26]">
            Munchkin Mongolia · Захиалгын нөхцөл
          </h2>
        </div>
        <p className="mt-3 text-sm font-semibold leading-relaxed text-[#3A2B26]">
          {shop.termsOfService}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#38B593]/20 pt-5 text-xs font-bold text-[#3A2B26]">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-[#F27D63]" />
              {shop.address}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Phone className="h-4 w-4 text-[#248F6E]" />
              {shop.phone}
            </span>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F27D63] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#D96248]"
          >
            <span>Дэлгүүр үзэх</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
