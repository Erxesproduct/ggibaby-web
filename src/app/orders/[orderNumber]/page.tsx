"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  ExternalLink,
  MapPin,
  Phone,
  Printer,
  QrCode,
  Receipt,
} from "lucide-react";
import { useStore } from "@/lib/store-context";
import { formatMnt, getShopMeta } from "@/lib/catalog";
import { getOrderStatusMeta, ORDER_STATUS_FLOW } from "@/lib/order-config";

export default function OrderReceiptPage() {
  const params = useParams<{ orderNumber: string }>();
  const orderNumber = decodeURIComponent(params?.orderNumber || "");
  const { getSavedOrder } = useStore();
  const shop = getShopMeta();

  const order = useMemo(() => getSavedOrder(orderNumber), [getSavedOrder, orderNumber]);

  if (!order) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <div className="rounded-[2.2rem] border-2 border-[#F27D63]/15 bg-white p-10">
          <Receipt className="mx-auto h-10 w-10 text-[#F27D63]" />
          <h1 className="mt-3 font-display text-3xl font-bold text-[#3A2B26]">
            Захиалга олдсонгүй
          </h1>
          <p className="mt-2 text-sm font-semibold text-[#7A6760]">
            <span className="font-mono font-extrabold text-[#3A2B26]">{orderNumber}</span> дугаартай
            захиалга энэ хөтөч дээр хадгалагдаагүй байна.
          </p>
          <p className="mt-1 text-xs font-semibold text-[#7A6760]">
            Лавлах бол {shop.phone} дугаараар GGI baby багтай холбогдоно уу.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/orders"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#F27D63]/25 px-5 py-2.5 text-xs font-extrabold text-[#3A2B26]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Захиалгууд руу буцах
            </Link>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 rounded-full bg-[#F27D63] px-5 py-2.5 text-xs font-extrabold text-white"
            >
              Шинэ захиалга өгөх
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const currentStatus = getOrderStatusMeta(order.status);
  const progressSteps = ORDER_STATUS_FLOW.filter((s) => s.code !== "cancelled");

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/orders"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7A6760] hover:text-[#F27D63]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Бүх захиалгууд</span>
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-full border-2 border-[#F27D63]/25 bg-white px-4 py-2 text-xs font-extrabold text-[#3A2B26] hover:border-[#F27D63]"
        >
          <Printer className="h-3.5 w-3.5" />
          <span>Баримт хэвлэх</span>
        </button>
      </div>

      {/* Header */}
      <div className="rounded-[2.2rem] bg-gradient-to-r from-[#FFF0E4] via-[#FFF7DC] to-[#E9F8F2] p-7 sm:p-9">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#F27D63]">
              GGI baby · Захиалгын баримт
            </p>
            <h1 className="mt-1.5 font-display text-3xl font-bold text-[#3A2B26] sm:text-4xl">
              {order.orderNumber}
            </h1>
            <p className="mt-1 text-xs font-semibold text-[#7A6760]">
              Үүсгэсэн: {new Date(order.createdAt).toLocaleString("mn-MN")}
            </p>
          </div>
          <div className="rounded-3xl bg-white/90 px-5 py-3 text-right shadow-sm">
            <span className="inline-block rounded-full bg-[#38B593] px-3 py-0.5 text-[11px] font-extrabold text-white">
              {currentStatus.labelMn}
            </span>
            <p className="mt-1.5 font-display text-2xl font-bold text-[#F27D63]">
              {formatMnt(order.totalMnt)}
            </p>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <section className="mt-6 rounded-3xl border-2 border-[#F27D63]/12 bg-white p-6">
        <h2 className="font-display text-xl font-bold text-[#3A2B26]">Захиалгын явц</h2>
        <p className="mt-1 text-xs font-semibold text-[#7A6760]">{currentStatus.descriptionMn}</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {progressSteps.map((step) => {
            const done = currentStatus.stepIndex >= step.stepIndex;
            return (
              <div
                key={step.code}
                className={`rounded-2xl border-2 p-3 ${
                  done
                    ? "border-[#38B593] bg-[#E9F8F2]"
                    : "border-[#F27D63]/10 bg-white opacity-60"
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <CheckCircle2
                    className={`h-4 w-4 ${done ? "text-[#248F6E]" : "text-[#7A6760]/40"}`}
                  />
                  <span className="text-[11px] font-extrabold text-[#248F6E]">
                    Алхам {step.stepIndex}
                  </span>
                </div>
                <p className="mt-1.5 text-xs font-bold text-[#3A2B26]">{step.labelMn}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Payment & eBarimt */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className="rounded-3xl border-2 border-[#F27D63]/12 bg-white p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {order.paymentMethod === "qpay" ? (
                <QrCode className="h-5 w-5 text-[#F27D63]" />
              ) : (
                <CreditCard className="h-5 w-5 text-[#F27D63]" />
              )}
              <h2 className="font-display text-2xl font-bold text-[#3A2B26]">
                {order.paymentMethod === "qpay" ? "QPay төлбөр" : "Дансаар шилжүүлэх"}
              </h2>
            </div>
            {order.qpayInvoice && (
              <span className="rounded-full bg-[#FFF0E4] px-2.5 py-1 text-[10px] font-extrabold uppercase text-[#F27D63]">
                {order.qpayInvoice.mode === "live" ? "QPay Live" : "QPay Preview"}
              </span>
            )}
          </div>

          {order.paymentMethod === "qpay" && order.qpayInvoice ? (
            <div className="mt-4 space-y-4">
              {order.qpayInvoice.qrImageUrl ? (
                <div className="flex justify-center rounded-2xl bg-[#FFFBF5] p-4">
                  <img
                    src={order.qpayInvoice.qrImageUrl}
                    alt="QPay QR Code"
                    className="h-44 w-44 rounded-xl bg-white p-2"
                  />
                </div>
              ) : (
                <div className="rounded-2xl border-2 border-dashed border-[#F27D63]/30 bg-[#FFF0E4]/65 p-4 text-xs font-semibold text-[#7A6760]">
                  <p className="font-extrabold text-[#3A2B26]">
                    QPay нэхэмжлэх: <span className="font-mono">{order.qpayInvoice.invoiceId}</span>
                  </p>
                  <p className="mt-1">
                    erxes 3.0 админ дээр QPay merchant тохируулахад бодит QR код энд харагдана
                    (Settings → Payments → QPay).
                  </p>
                </div>
              )}

              <div>
                <p className="text-xs font-bold text-[#7A6760]">Банкны аппаар нээх:</p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {order.qpayInvoice.deepLinks.slice(0, 6).map((bank) => (
                    <a
                      key={bank.name}
                      href={bank.link}
                      className="flex items-center justify-between rounded-2xl border border-[#F27D63]/15 px-3 py-2 text-xs font-bold text-[#3A2B26] hover:border-[#F27D63]"
                    >
                      <span className="truncate">{bank.description}</span>
                      <ExternalLink className="h-3 w-3 shrink-0 text-[#F27D63]" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-4 space-y-2 rounded-2xl bg-[#FFF0E4]/65 p-4 text-xs font-semibold text-[#3A2B26]">
              <p>
                <span className="text-[#7A6760]">Банк:</span>{" "}
                <strong>{shop.bankTransfer.bankName}</strong>
              </p>
              <p>
                <span className="text-[#7A6760]">Дансны дугаар:</span>{" "}
                <strong className="font-mono text-sm">{shop.bankTransfer.accountNumber}</strong>
              </p>
              <p>
                <span className="text-[#7A6760]">Хүлээн авагч:</span>{" "}
                <strong>{shop.bankTransfer.accountName}</strong>
              </p>
              <p>
                <span className="text-[#7A6760]">Гүйлгээний утга:</span>{" "}
                <strong className="font-mono text-[#F27D63]">{order.orderNumber}</strong>
              </p>
              <p>
                <span className="text-[#7A6760]">Төлөх дүн:</span>{" "}
                <strong>{formatMnt(order.totalMnt)}</strong>
              </p>
            </div>
          )}
        </section>

        <section className="rounded-3xl border-2 border-[#F27D63]/12 bg-white p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Receipt className="h-5 w-5 text-[#38B593]" />
              <h2 className="font-display text-2xl font-bold text-[#3A2B26]">eBarimt баримт</h2>
            </div>
            <span className="rounded-full bg-[#E9F8F2] px-2.5 py-1 text-[10px] font-extrabold uppercase text-[#248F6E]">
              {order.ebarimt.type === "organization" ? "Байгууллага (B2B)" : "Хувь хүн (B2C)"}
            </span>
          </div>

          <div className="mt-4 space-y-2 rounded-2xl bg-[#E9F8F2]/75 p-4 text-xs font-semibold text-[#3A2B26]">
            <div className="flex justify-between">
              <span className="text-[#7A6760]">ДДТД:</span>
              <span className="font-mono font-bold">{order.ebarimt.ddtd}</span>
            </div>
            {order.ebarimt.lotteryNumber && (
              <div className="flex justify-between">
                <span className="text-[#7A6760]">Сугалааны дугаар:</span>
                <span className="font-mono font-extrabold text-[#F27D63]">
                  {order.ebarimt.lotteryNumber}
                </span>
              </div>
            )}
            {order.ebarimt.companyRegister && (
              <div className="flex justify-between">
                <span className="text-[#7A6760]">Байгууллагын РД:</span>
                <span className="font-mono font-bold">
                  {order.ebarimt.companyRegister}
                  {order.ebarimt.companyName ? ` (${order.ebarimt.companyName})` : ""}
                </span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-[#7A6760]">НӨАТ (10%):</span>
              <span>{formatMnt(order.ebarimt.vatAmountMnt)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#7A6760]">Нийт дүн:</span>
              <span className="font-extrabold">{formatMnt(order.ebarimt.totalAmountMnt)}</span>
            </div>
            <div className="flex justify-between border-t border-[#38B593]/20 pt-2">
              <span className="text-[#7A6760]">Төлөв:</span>
              <span className="font-bold text-[#248F6E]">
                {order.ebarimt.mode === "live"
                  ? "PosAPI 3.0 баталгаажсан"
                  : "PosAPI тохиргоо хүлээгдэж буй (Preview)"}
              </span>
            </div>
          </div>
        </section>
      </div>

      {/* Items & Customer */}
      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_340px]">
        <section className="rounded-3xl border-2 border-[#F27D63]/12 bg-white p-6">
          <h2 className="font-display text-2xl font-bold text-[#3A2B26]">
            Захиалсан бараанууд ({order.items.length})
          </h2>
          <ul className="mt-4 divide-y divide-[#F27D63]/10">
            {order.items.map((item) => (
              <li
                key={`${item.productId}-${item.selectedOption || ""}`}
                className="flex items-center justify-between gap-3 py-3"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-14 w-14 rounded-2xl bg-[#FFFBF5] object-contain p-1"
                  />
                  <div>
                    <p className="text-sm font-bold text-[#3A2B26]">{item.name}</p>
                    <p className="text-xs font-semibold text-[#7A6760]">
                      {item.quantity} × {formatMnt(item.unitPrice)}
                    </p>
                  </div>
                </div>
                <span className="text-sm font-extrabold text-[#3A2B26]">
                  {formatMnt(item.unitPrice * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-4 space-y-1.5 border-t border-[#F27D63]/12 pt-4 text-sm font-semibold">
            <div className="flex justify-between text-[#7A6760]">
              <span>Барааны дүн</span>
              <span>{formatMnt(order.subtotalMnt)}</span>
            </div>
            <div className="flex justify-between text-[#7A6760]">
              <span>{order.deliveryZoneLabel}</span>
              <span>
                {order.freeDeliveryApplied ? "ҮНЭГҮЙ (0₮)" : formatMnt(order.deliveryFeeMnt)}
              </span>
            </div>
            <div className="flex justify-between pt-2 text-base font-extrabold text-[#3A2B26]">
              <span>Нийт</span>
              <span className="font-display text-2xl text-[#F27D63]">
                {formatMnt(order.totalMnt)}
              </span>
            </div>
          </div>
        </section>

        <section className="h-fit rounded-3xl border-2 border-[#F27D63]/12 bg-white p-6">
          <h2 className="font-display text-2xl font-bold text-[#3A2B26]">Хүргэлтийн мэдээлэл</h2>
          <div className="mt-4 space-y-2.5 text-xs font-semibold text-[#7A6760]">
            <p className="font-extrabold text-[#3A2B26]">{order.customer.fullName}</p>
            <p className="flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5 text-[#F27D63]" />
              <span>{order.customer.phone}</span>
            </p>
            <p className="flex items-start gap-1.5">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F27D63]" />
              <span>
                {order.customer.city}, {order.customer.district} — {order.customer.addressLine}
              </span>
            </p>
            {order.customer.notes && (
              <div className="rounded-2xl bg-[#FFF0E4] p-3 text-[#3A2B26]">
                <p className="font-extrabold text-[#F27D63]">Тэмдэглэл:</p>
                <p className="mt-0.5">{order.customer.notes}</p>
              </div>
            )}
          </div>
          <div className="mt-5 border-t border-[#F27D63]/12 pt-4 text-xs font-semibold text-[#7A6760]">
            <p className="font-extrabold text-[#3A2B26]">{shop.companyName}</p>
            <p className="mt-0.5">{shop.address}</p>
            <p className="mt-0.5">Утас: {shop.phone}</p>
          </div>
        </section>
      </div>
    </div>
  );
}
