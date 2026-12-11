"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Building2,
  CheckCircle2,
  CreditCard,
  MapPin,
  QrCode,
  Receipt,
  ShieldCheck,
  Sparkles,
  Truck,
  User,
} from "lucide-react";
import { useStore } from "@/lib/store-context";
import { formatMnt, getShopMeta } from "@/lib/catalog";
import {
  calculateDeliveryFee,
  DELIVERY_ZONES,
  FREE_DELIVERY_THRESHOLD_MNT,
  getDeliveryZone,
} from "@/lib/order-config";
import type { DeliveryZoneCode, EbarimtType, OrderRecord, PaymentMethodCode } from "@/lib/types";

export default function CheckoutPage() {
  const router = useRouter();
  const shop = getShopMeta();
  const { cart, cartSubtotal, saveOrder, clearCart, showToast } = useStore();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [deliveryZone, setDeliveryZone] = useState<DeliveryZoneCode>("ub_baby_delivery");
  const [district, setDistrict] = useState(DELIVERY_ZONES[0].districts[0]);
  const [addressLine, setAddressLine] = useState("");
  const [notes, setNotes] = useState("");

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodCode>("qpay");
  const [ebarimtType, setEbarimtType] = useState<EbarimtType>("individual");
  const [companyRegister, setCompanyRegister] = useState("");
  const [companyName, setCompanyName] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const selectedZone = useMemo(() => getDeliveryZone(deliveryZone), [deliveryZone]);
  const { feeMnt, freeDeliveryApplied } = useMemo(
    () => calculateDeliveryFee(deliveryZone, cartSubtotal),
    [deliveryZone, cartSubtotal]
  );
  const totalMnt = cartSubtotal + feeMnt;
  const remainingForFreeUb = Math.max(0, FREE_DELIVERY_THRESHOLD_MNT - cartSubtotal);

  function handleZoneChange(code: DeliveryZoneCode) {
    setDeliveryZone(code);
    const z = getDeliveryZone(code);
    setDistrict(z.districts[0] || "");
    if (code === "pickup_food_city_yarmag" && !addressLine.trim()) {
      setAddressLine('Яармаг, Food City 3 давхар "GGI Plus" (өөрөө авах)');
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMessage(null);

    if (cart.length === 0) {
      setErrorMessage("Сагс хоосон байна. Эхлээд бүтээгдэхүүн сонгоно уу.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart.map((i) => ({
            productId: i.productId,
            quantity: i.quantity,
            selectedOption: i.selectedOption,
          })),
          deliveryZone,
          paymentMethod,
          ebarimtType,
          companyRegister: ebarimtType === "organization" ? companyRegister.trim() : undefined,
          companyName: ebarimtType === "organization" ? companyName.trim() : undefined,
          customer: {
            fullName: fullName.trim(),
            phone: phone.trim(),
            email: email.trim(),
            city: deliveryZone === "aimag_intercity" ? district : "Улаанбаатар",
            district,
            addressLine: addressLine.trim(),
            notes: notes.trim() || undefined,
          },
        }),
      });

      const data = (await res.json()) as { order?: OrderRecord; error?: string };
      if (!res.ok || !data.order) {
        setErrorMessage(data.error || "Захиалга үүсгэхэд алдаа гарлаа.");
        setSubmitting(false);
        return;
      }

      saveOrder(data.order);
      clearCart();
      showToast(`Захиалга ${data.order.orderNumber} амжилттай үүслээ`);
      router.push(`/orders/${encodeURIComponent(data.order.orderNumber)}`);
    } catch {
      setErrorMessage("Сүлжээний алдаа гарлаа. Дахин оролдоно уу.");
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link
            href="/cart"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7A6760] hover:text-[#F27D63]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Сагс руу буцах</span>
          </Link>
          <h1 className="mt-2 font-display text-4xl font-bold text-[#3A2B26]">
            Захиалга баталгаажуулах
          </h1>
          <p className="mt-1 text-sm font-semibold text-[#7A6760]">
            QPay, Хаан Банк шилжүүлэг болон eBarimt баримт автоматаар үүснэ.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#38B593]/25 bg-[#E9F8F2] px-4 py-2 text-xs font-extrabold text-[#248F6E]">
          <ShieldCheck className="h-4 w-4" />
          <span>BPA-Free албан ёсны баталгаат бүтээгдэхүүн</span>
        </div>
      </div>

      {cart.length === 0 ? (
        <div className="rounded-[2.2rem] border-2 border-[#F27D63]/12 bg-white px-6 py-16 text-center">
          <Sparkles className="mx-auto h-10 w-10 text-[#F27D63]" />
          <h2 className="mt-3 font-display text-2xl font-bold text-[#3A2B26]">
            Таны сагс хоосон байна
          </h2>
          <p className="mt-2 text-sm font-semibold text-[#7A6760]">
            Munchkin, Nuby-ийн хөөрхөн аяга, бэнто сав, тоглоомоос сонгоорой.
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#F27D63] px-7 py-3 text-sm font-extrabold text-white hover:bg-[#D96248]"
          >
            Дэлгүүр рүү очих
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-[1fr_400px]">
          <div className="space-y-6">
            {/* Step 1: Delivery Zone */}
            <section className="rounded-3xl border-2 border-[#F27D63]/12 bg-white p-6">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F27D63] text-xs font-extrabold text-white">
                  1
                </span>
                <h2 className="font-display text-2xl font-bold text-[#3A2B26]">
                  Хүргэлтийн бүс сонгох
                </h2>
              </div>

              <div className="mt-4 space-y-3">
                {DELIVERY_ZONES.map((zone) => {
                  const active = deliveryZone === zone.code;
                  const zoneFee = calculateDeliveryFee(zone.code, cartSubtotal);
                  return (
                    <button
                      key={zone.code}
                      type="button"
                      onClick={() => handleZoneChange(zone.code)}
                      className={`w-full rounded-3xl border-2 p-4 text-left transition ${
                        active
                          ? "border-[#F27D63] bg-[#FFF0E4]/65"
                          : "border-[#F27D63]/12 bg-white hover:border-[#F27D63]/40"
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="flex items-start gap-2.5">
                          <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[#F27D63]" />
                          <div>
                            <p className="text-sm font-extrabold text-[#3A2B26]">{zone.nameMn}</p>
                            <p className="mt-0.5 text-xs font-semibold text-[#7A6760]">
                              {zone.estimatedTimeMn}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-extrabold ${
                            zoneFee.feeMnt === 0
                              ? "bg-[#E9F8F2] text-[#248F6E]"
                              : "bg-[#FFF4CC] text-[#B5720C]"
                          }`}
                        >
                          {zoneFee.feeMnt === 0 ? "ҮНЭГҮЙ (0₮)" : formatMnt(zoneFee.feeMnt)}
                        </span>
                      </div>
                      <p className="mt-2 text-xs font-semibold leading-relaxed text-[#7A6760]">
                        {zone.coverageMn}
                      </p>
                    </button>
                  );
                })}
              </div>

              {deliveryZone === "ub_baby_delivery" && remainingForFreeUb > 0 && (
                <div className="mt-3 rounded-2xl bg-[#E9F8F2] px-4 py-3 text-xs font-bold text-[#248F6E]">
                  {formatMnt(remainingForFreeUb)} нэмж захиалбал Улаанбаатар хотод ҮНЭГҮЙ хүргэнэ (
                  {formatMnt(FREE_DELIVERY_THRESHOLD_MNT)} босго).
                </div>
              )}
            </section>

            {/* Step 2: Customer Info */}
            <section className="rounded-3xl border-2 border-[#F27D63]/12 bg-white p-6">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#38B593] text-xs font-extrabold text-white">
                  2
                </span>
                <h2 className="font-display text-2xl font-bold text-[#3A2B26]">
                  Хүлээн авагчийн мэдээлэл
                </h2>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-xs font-bold text-[#7A6760]">Овог, нэр *</span>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ээж эсвэл аавын нэр"
                    className="mt-1.5 w-full rounded-2xl border-2 border-[#F27D63]/15 bg-[#FFFBF5] px-3.5 py-2.5 text-sm font-semibold text-[#3A2B26] focus:border-[#F27D63] focus:bg-white focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-bold text-[#7A6760]">Утасны дугаар *</span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="9900-0000"
                    className="mt-1.5 w-full rounded-2xl border-2 border-[#F27D63]/15 bg-[#FFFBF5] px-3.5 py-2.5 text-sm font-semibold text-[#3A2B26] focus:border-[#F27D63] focus:bg-white focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-bold text-[#7A6760]">Имэйл (баримт авах)</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="mt-1.5 w-full rounded-2xl border-2 border-[#F27D63]/15 bg-[#FFFBF5] px-3.5 py-2.5 text-sm font-semibold text-[#3A2B26] focus:border-[#F27D63] focus:bg-white focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-bold text-[#7A6760]">Дүүрэг / Аймаг *</span>
                  <select
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="mt-1.5 w-full rounded-2xl border-2 border-[#F27D63]/15 bg-[#FFFBF5] px-3.5 py-2.5 text-sm font-semibold text-[#3A2B26] focus:border-[#F27D63] focus:bg-white focus:outline-none"
                  >
                    {selectedZone.districts.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="mt-4 block">
                <span className="flex items-center gap-1.5 text-xs font-bold text-[#7A6760]">
                  <MapPin className="h-3.5 w-3.5 text-[#F27D63]" />
                  Дэлгэрэнгүй хаяг *
                </span>
                <input
                  type="text"
                  required
                  value={addressLine}
                  onChange={(e) => setAddressLine(e.target.value)}
                  placeholder="Хороо, хотхон, байр, орц, тоот..."
                  className="mt-1.5 w-full rounded-2xl border-2 border-[#F27D63]/15 bg-[#FFFBF5] px-3.5 py-2.5 text-sm font-semibold text-[#3A2B26] focus:border-[#F27D63] focus:bg-white focus:outline-none"
                />
              </label>

              <label className="mt-4 block">
                <span className="text-xs font-bold text-[#7A6760]">Нэмэлт тэмдэглэл</span>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Жишээ нь: Хүүхэд унтаж байгаа тул хаалганы хонх дарахгүй утсаар залгана уу..."
                  className="mt-1.5 w-full rounded-2xl border-2 border-[#F27D63]/15 bg-[#FFFBF5] px-3.5 py-2.5 text-sm font-semibold text-[#3A2B26] focus:border-[#F27D63] focus:bg-white focus:outline-none"
                />
              </label>
            </section>

            {/* Step 3: Payment */}
            <section className="rounded-3xl border-2 border-[#F27D63]/12 bg-white p-6">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F8C548] text-xs font-extrabold text-[#3A2B26]">
                  3
                </span>
                <h2 className="font-display text-2xl font-bold text-[#3A2B26]">
                  Төлбөрийн хэлбэр
                </h2>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("qpay")}
                  className={`rounded-3xl border-2 p-4 text-left transition ${
                    paymentMethod === "qpay"
                      ? "border-[#F27D63] bg-[#FFF0E4]/65"
                      : "border-[#F27D63]/12 bg-white hover:border-[#F27D63]/40"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <QrCode className="h-5 w-5 text-[#F27D63]" />
                    <span className="text-sm font-extrabold text-[#3A2B26]">QPay QR төлбөр</span>
                  </div>
                  <p className="mt-1.5 text-xs font-semibold text-[#7A6760]">
                    Монголын бүх банкны аппаар шууд QR уншуулж төлнө.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod("bank_transfer")}
                  className={`rounded-3xl border-2 p-4 text-left transition ${
                    paymentMethod === "bank_transfer"
                      ? "border-[#F27D63] bg-[#FFF0E4]/65"
                      : "border-[#F27D63]/12 bg-white hover:border-[#F27D63]/40"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5 text-[#F27D63]" />
                    <span className="text-sm font-extrabold text-[#3A2B26]">Дансаар шилжүүлэх</span>
                  </div>
                  <p className="mt-1.5 text-xs font-semibold text-[#7A6760]">
                    {shop.bankTransfer.bankName} · {shop.bankTransfer.accountNumber} (
                    {shop.bankTransfer.accountName})
                  </p>
                </button>
              </div>
            </section>

            {/* Step 4: eBarimt */}
            <section className="rounded-3xl border-2 border-[#F27D63]/12 bg-white p-6">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F59AB3] text-xs font-extrabold text-white">
                  4
                </span>
                <h2 className="font-display text-2xl font-bold text-[#3A2B26]">
                  eBarimt НӨАТ-ын баримт
                </h2>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setEbarimtType("individual")}
                  className={`flex items-center gap-2.5 rounded-3xl border-2 p-3.5 text-left transition ${
                    ebarimtType === "individual"
                      ? "border-[#F27D63] bg-[#FFF0E4]/65"
                      : "border-[#F27D63]/12 bg-white"
                  }`}
                >
                  <User className="h-4 w-4 text-[#F27D63]" />
                  <div>
                    <p className="text-sm font-extrabold text-[#3A2B26]">Хувь хүн (B2C)</p>
                    <p className="text-[11px] font-semibold text-[#7A6760]">Сугалааны дугаар + QR</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setEbarimtType("organization")}
                  className={`flex items-center gap-2.5 rounded-3xl border-2 p-3.5 text-left transition ${
                    ebarimtType === "organization"
                      ? "border-[#F27D63] bg-[#FFF0E4]/65"
                      : "border-[#F27D63]/12 bg-white"
                  }`}
                >
                  <Building2 className="h-4 w-4 text-[#F27D63]" />
                  <div>
                    <p className="text-sm font-extrabold text-[#3A2B26]">Байгууллага (B2B)</p>
                    <p className="text-[11px] font-semibold text-[#7A6760]">7 оронтой РД-ээр шивнэ</p>
                  </div>
                </button>
              </div>

              {ebarimtType === "organization" && (
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-xs font-bold text-[#7A6760]">
                      Байгууллагын РД (7 оронтой) *
                    </span>
                    <input
                      type="text"
                      required
                      maxLength={7}
                      value={companyRegister}
                      onChange={(e) => setCompanyRegister(e.target.value.replace(/\D/g, ""))}
                      placeholder="1234567"
                      className="mt-1.5 w-full rounded-2xl border-2 border-[#F27D63]/15 bg-[#FFFBF5] px-3.5 py-2.5 font-mono text-sm font-bold text-[#3A2B26] focus:border-[#F27D63] focus:bg-white focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-bold text-[#7A6760]">Байгууллагын нэр</span>
                    <input
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="Жишээ ХХК"
                      className="mt-1.5 w-full rounded-2xl border-2 border-[#F27D63]/15 bg-[#FFFBF5] px-3.5 py-2.5 text-sm font-semibold text-[#3A2B26] focus:border-[#F27D63] focus:bg-white focus:outline-none"
                    />
                  </label>
                </div>
              )}
            </section>
          </div>

          {/* Right Summary */}
          <aside className="h-fit rounded-[2.2rem] border-2 border-[#F27D63]/20 bg-white p-6 shadow-sm lg:sticky lg:top-24">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-bold text-[#3A2B26]">Захиалгын хураангуй</h2>
              <Receipt className="h-5 w-5 text-[#F27D63]" />
            </div>

            <ul className="mt-4 max-h-80 space-y-3 overflow-y-auto pr-1">
              {cart.map((item) => (
                <li
                  key={`${item.productId}-${item.selectedOption || ""}`}
                  className="flex items-center gap-3 border-b border-[#F27D63]/10 pb-3 last:border-0"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-14 w-14 shrink-0 rounded-2xl bg-[#FFFBF5] object-contain p-1"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-[#3A2B26]">{item.name}</p>
                    <p className="text-xs font-semibold text-[#7A6760]">
                      {item.quantity} × {formatMnt(item.unitPrice)}
                    </p>
                  </div>
                  <span className="text-sm font-extrabold text-[#3A2B26]">
                    {formatMnt(item.unitPrice * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-5 space-y-2.5 border-t border-[#F27D63]/12 pt-4 text-sm font-semibold">
              <div className="flex items-center justify-between text-[#7A6760]">
                <span>Барааны дүн</span>
                <span className="text-[#3A2B26]">{formatMnt(cartSubtotal)}</span>
              </div>
              <div className="flex items-center justify-between text-[#7A6760]">
                <span>Хүргэлт</span>
                <span className="text-[#248F6E]">
                  {freeDeliveryApplied ? "ҮНЭГҮЙ (0₮)" : formatMnt(feeMnt)}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-[#F27D63]/12 pt-3 text-base font-extrabold text-[#3A2B26]">
                <span>Нийт төлөх дүн</span>
                <span className="font-display text-2xl text-[#F27D63]">{formatMnt(totalMnt)}</span>
              </div>
            </div>

            {errorMessage && (
              <div className="mt-4 rounded-2xl border border-[#F27D63]/40 bg-[#FFF0E4] px-4 py-3 text-xs font-bold text-[#D96248]">
                {errorMessage}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#F27D63] px-6 py-3.5 text-xs font-extrabold text-white shadow-[0_12px_28px_-6px_rgba(242,125,99,0.85)] transition hover:bg-[#D96248] disabled:opacity-60"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>{submitting ? "Захиалга үүсгэж байна..." : "Захиалга баталгаажуулах"}</span>
            </button>
          </aside>
        </form>
      )}
    </div>
  );
}
