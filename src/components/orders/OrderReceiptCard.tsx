"use client";

import React, { useCallback, useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";
import type { Order } from "@/types";
import { useI18n } from "@/lib/i18n/context";
import { getGovernorateLabel } from "@/lib/egypt-governorates";
import {
  getCustomerOrderStatusLabel,
  getOrderFinancials,
} from "@/lib/orders/pricing";
import {
  ReceiptPrinter,
  type ReceiptPrinterStage,
} from "@/components/orders/ReceiptPrinter";

function BarcodeGraphic({ code }: { code: string }) {
  const bars = Array.from(code).flatMap((ch, idx) => {
    const n = ch.charCodeAt(0) + idx * 7;
    return [
      (n % 3) + 1,
      ((n >> 1) % 2) + 1,
      ((n >> 2) % 3) + 1,
    ];
  });

  return (
    <div className="mt-4 flex flex-col items-center border-t border-dashed border-[#D4D4D8] pt-3">
      <div className="flex h-9 items-stretch justify-center gap-[1.5px]">
        {bars.slice(0, 38).map((w, i) => (
          <span
            key={i}
            className={i % 2 === 0 ? "bg-[#111111]" : "bg-transparent"}
            style={{ width: `${w}px` }}
          />
        ))}
      </div>
      <span className="mt-1.5 text-[10px] tracking-[0.26em] text-[#3F3F46]">
        {code}
      </span>
    </div>
  );
}

export function OrderReceiptCard({
  order,
  index = 0,
}: {
  order: Order;
  index?: number;
}) {
  const { locale, t } = useI18n();
  const isAr = locale === "ar";

  const [stage, setStage] = useState<ReceiptPrinterStage>("processing");
  const [runKey, setRunKey] = useState(0);

  const runSequence = useCallback(() => {
    setStage("processing");
    const t1 = window.setTimeout(() => {
      setStage("printing");
    }, 350 + Math.min(index, 4) * 120);
    const t2 = window.setTimeout(() => {
      setStage("complete");
    }, 2150 + Math.min(index, 4) * 120);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [index]);

  useEffect(() => {
    return runSequence();
  }, [runSequence, runKey]);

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

  return (
    <div className="flex flex-col items-center">
      <ReceiptPrinter.Root key={runKey} stage={stage} feedMotion="stepped">
        <ReceiptPrinter.Machine>
          <ReceiptPrinter.Header>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#D4AF37]">
                ULTIMATE
              </p>
              <p className="font-mono text-xs font-bold text-white dark:text-[#09090B]">
                {order.order_code}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="max-w-[11.5rem] truncate rounded-lg border border-[#D4AF37]/50 bg-[#D4AF37]/15 px-2.5 py-1 text-[10px] font-semibold text-[#D4AF37]">
                {statusText}
              </span>
              <button
                type="button"
                onClick={() => setRunKey((k) => k + 1)}
                title={t.orders.replayReceipt}
                aria-label={t.orders.replayReceipt}
                className="rounded-lg border border-white/15 p-1.5 text-white/75 transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37] dark:border-black/20 dark:text-black/75"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          </ReceiptPrinter.Header>

          <ReceiptPrinter.Screen>
            <ReceiptPrinter.Status>
              {stage === "processing"
                ? isAr
                  ? "جاري تجهيز الإيصال..."
                  : "Processing order receipt"
                : stage === "printing"
                  ? isAr
                    ? "جاري طباعة الفاتورة..."
                    : "Printing thermal receipt"
                  : `${order.order_code} · ${statusText}`}
            </ReceiptPrinter.Status>
          </ReceiptPrinter.Screen>
        </ReceiptPrinter.Machine>

        <ReceiptPrinter.Output>
          <ReceiptPrinter.Paper>
            <div className="border-b border-dashed border-[#D4D4D8] pb-3 text-center text-[#111111]">
              <p className="text-xs font-extrabold uppercase tracking-[0.26em] text-[#111111]">
                ULTIMATE WEAR
              </p>
              <p className="mt-1 text-[10px] text-[#3F3F46]">
                {new Date(order.created_at).toLocaleString()}
              </p>
              <p className="mt-0.5 text-[10px] text-[#3F3F46]">{govLabel}</p>
              <p className="mt-1 text-[10px] font-semibold text-[#18181B]">
                {isFullCod
                  ? order.status === "pending_verification"
                    ? t.orders.codPendingBadge
                    : `${t.orders.cashOnDelivery} · ${statusText}`
                  : statusText}
              </p>
            </div>

            <div className="mt-3 space-y-2 border-b border-dashed border-[#D4D4D8] pb-3 text-[11px] text-[#111111]">
              {order.order_items?.map((item) => (
                <div key={item.id} className="space-y-0.5">
                  <div className="flex justify-between gap-2 font-semibold text-[#111111]">
                    <span className="truncate text-[#111111]">
                      {isAr ? item.product_title_ar : item.product_title_en}
                    </span>
                    <span className="shrink-0 text-[#111111]">
                      {item.unit_price * item.quantity} {t.shop.egp}
                    </span>
                  </div>
                  <p className="text-[10px] text-[#3F3F46]">
                    {item.size}
                    {item.color_name ? ` · ${item.color_name}` : ""} ×{" "}
                    {item.quantity}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-3 space-y-1.5 text-[11px] text-[#111111]">
              <div className="flex justify-between text-[#3F3F46]">
                <span>{t.cart.subtotal}</span>
                <span className="font-semibold text-[#111111]">
                  {subtotal} {t.shop.egp}
                </span>
              </div>

              {hasShippingFee ? (
                <>
                  <div className="flex justify-between text-[#3F3F46]">
                    <span>{t.orders.shippingLabel}</span>
                    <span className="font-semibold text-[#111111]">
                      {shippingFee} {t.shop.egp}
                    </span>
                  </div>
                  <div className="flex justify-between font-bold text-[#111111]">
                    <span>{t.orders.orderTotal}</span>
                    <span>
                      {total} {t.shop.egp}
                    </span>
                  </div>
                </>
              ) : (
                <p className="rounded border border-dashed border-[#D4D4D8] bg-[#F4F4F5] px-2 py-1 text-center text-[10px] font-semibold text-[#18181B]">
                  {t.orders.shippingPending}
                </p>
              )}

              {!isFullCod && (
                <div className="flex justify-between font-bold text-[#9E7C14]">
                  <span>{t.orders.paidNow}</span>
                  <span>
                    {paidNow} {t.shop.egp}
                  </span>
                </div>
              )}

              <div className="flex justify-between gap-2 border-t border-dashed border-[#D4D4D8] pt-1.5 text-xs font-extrabold text-[#111111]">
                <span>{t.orders.remainingCod}</span>
                <span className="text-end">
                  {remainingCod !== null
                    ? `${remainingCod} ${t.shop.egp}`
                    : isFullCod
                      ? `${subtotal} ${t.shop.egp} ${t.orders.remainingCodPlusShipping}`
                      : t.orders.remainingCodPendingShipping}
                </span>
              </div>
            </div>

            <BarcodeGraphic code={order.order_code} />
          </ReceiptPrinter.Paper>
        </ReceiptPrinter.Output>
      </ReceiptPrinter.Root>
    </div>
  );
}
