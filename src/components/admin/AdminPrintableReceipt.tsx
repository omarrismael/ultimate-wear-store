"use client";

import React from "react";
import { createPortal } from "react-dom";
import type { Order } from "@/types";
import { useI18n } from "@/lib/i18n/context";
import { getGovernorateLabel } from "@/lib/egypt-governorates";
import {
  getCustomerOrderStatusLabel,
  getOrderFinancials,
} from "@/lib/orders/pricing";

function PrintBarcode({ code }: { code: string }) {
  const bars = Array.from(code).flatMap((ch, idx) => {
    const n = ch.charCodeAt(0) + idx * 7;
    return [
      (n % 3) + 1,
      ((n >> 1) % 2) + 1,
      ((n >> 2) % 3) + 1,
    ];
  });

  return (
    <div className="mt-4 flex flex-col items-center border-t border-dashed border-[#A1A1AA] pt-3">
      <div className="flex h-10 items-stretch justify-center gap-[1.5px]">
        {bars.slice(0, 38).map((w, i) => (
          <span
            key={i}
            className={i % 2 === 0 ? "bg-[#111111]" : "bg-transparent"}
            style={{ width: `${w}px` }}
          />
        ))}
      </div>
      <span className="mt-1.5 text-[10px] tracking-[0.26em] text-[#111111]">
        {code}
      </span>
    </div>
  );
}

export function AdminPrintableReceipt({ order }: { order: Order | null }) {
  const { locale, t } = useI18n();
  const isAr = locale === "ar";

  if (!order || typeof document === "undefined") {
    return null;
  }

  const {
    isFullCod,
    subtotal,
    shippingFee,
    hasShippingFee,
    total,
    paidNow,
    remainingCod,
  } = getOrderFinancials(order);

  const statusText = getCustomerOrderStatusLabel(order, t, locale);
  const govLabel = getGovernorateLabel(
    order.governorate || order.city,
    locale
  );

  return createPortal(
    <div
      id="admin-printable-receipt"
      dir={isAr ? "rtl" : "ltr"}
      className="hidden print:block bg-white p-4 font-mono text-[11px] text-[#111111]"
    >
      <div className="border-b border-dashed border-[#A1A1AA] pb-3 text-center">
        <p className="text-sm font-extrabold uppercase tracking-[0.26em] text-[#111111]">
          ULTIMATE WEAR
        </p>
        <p className="mt-1 text-xs font-bold text-[#111111]">
          {order.order_code}
        </p>
        <p className="mt-0.5 text-[10px] text-[#3F3F46]">
          {new Date(order.created_at).toLocaleString()}
        </p>
        <p className="mt-1 text-[10px] font-semibold text-[#111111]">
          {statusText}
        </p>
      </div>

      <div className="mt-3 space-y-1 border-b border-dashed border-[#A1A1AA] pb-3 text-[10px] text-[#111111]">
        <p>
          <strong>{isAr ? "العميل:" : "Customer:"}</strong>{" "}
          {order.customer_phone} · {order.customer_email}
        </p>
        <p>
          <strong>{isAr ? "المحافظة:" : "Governorate:"}</strong> {govLabel}
        </p>
        <p>
          <strong>{isAr ? "العنوان:" : "Address:"}</strong>{" "}
          {order.shipping_address}
        </p>
        {order.notes && (
          <p>
            <strong>{isAr ? "ملاحظات:" : "Notes:"}</strong> {order.notes}
          </p>
        )}
      </div>

      <div className="mt-3 space-y-2 border-b border-dashed border-[#A1A1AA] pb-3">
        {order.order_items?.map((item) => (
          <div key={item.id} className="space-y-0.5">
            <div className="flex justify-between gap-2 font-semibold text-[#111111]">
              <span>{isAr ? item.product_title_ar : item.product_title_en}</span>
              <span className="shrink-0">
                {item.unit_price * item.quantity} {t.shop.egp}
              </span>
            </div>
            <p className="text-[10px] text-[#3F3F46]">
              {item.size}
              {item.color_name ? ` · ${item.color_name}` : ""} × {item.quantity}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-3 space-y-1.5 text-[11px] text-[#111111]">
        <div className="flex justify-between">
          <span>{t.cart.subtotal}</span>
          <span className="font-semibold">
            {subtotal} {t.shop.egp}
          </span>
        </div>

        <div className="flex justify-between">
          <span>{t.orders.shippingLabel}</span>
          <span className="font-semibold">
            {hasShippingFee
              ? `${shippingFee} ${t.shop.egp}`
              : t.orders.shippingPending}
          </span>
        </div>

        {hasShippingFee && (
          <div className="flex justify-between font-bold">
            <span>{t.orders.orderTotal}</span>
            <span>
              {total} {t.shop.egp}
            </span>
          </div>
        )}

        <div className="flex justify-between">
          <span>{isAr ? "طريقة الدفع" : "Payment"}</span>
          <span>
            {isFullCod
              ? t.orders.cashOnDelivery
              : t.orders.paymentMethod[order.payment_method]}
          </span>
        </div>

        {!isFullCod && (
          <div className="flex justify-between font-bold">
            <span>{t.orders.paidNow}</span>
            <span>
              {paidNow} {t.shop.egp}
            </span>
          </div>
        )}

        <div className="flex justify-between border-t border-dashed border-[#A1A1AA] pt-1.5 text-xs font-extrabold">
          <span>{t.orders.remainingCod}</span>
          <span>
            {remainingCod !== null
              ? `${remainingCod} ${t.shop.egp}`
              : isFullCod
                ? `${subtotal} ${t.shop.egp} ${t.orders.remainingCodPlusShipping}`
                : t.orders.remainingCodPendingShipping}
          </span>
        </div>
      </div>

      <PrintBarcode code={order.order_code} />
    </div>,
    document.body
  );
}
