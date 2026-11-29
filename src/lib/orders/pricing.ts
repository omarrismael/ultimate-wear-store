import type { Locale, Order } from "@/types";
import type { Dictionary } from "@/lib/i18n/dictionaries";

function roundMoney(value: number): number {
  return Math.round(value * 100) / 100;
}

export function isOrderFullCod(
  order: Pick<Order, "payment_mode" | "receipt_path">
): boolean {
  return (
    order.payment_mode === "full_cod" ||
    !order.receipt_path ||
    order.receipt_path.endsWith("/cod-no-receipt")
  );
}

export interface OrderFinancials {
  isFullCod: boolean;
  subtotal: number;
  shippingFee: number | null;
  hasShippingFee: boolean;
  total: number | null;
  paidNow: number;
  remainingCod: number | null;
}

/**
 * Computes authoritative order subtotal, shipping fee, grand total,
 * amount paid upfront, and remaining COD balance without double-counting.
 */
export function getOrderFinancials(order: Order): OrderFinancials {
  const isFullCod = isOrderFullCod(order);
  const items = Array.isArray(order.order_items) ? order.order_items : [];
  const subtotal =
    items.length > 0
      ? roundMoney(
          items.reduce(
            (sum, item) =>
              sum + Number(item.unit_price || 0) * Number(item.quantity || 0),
            0
          )
        )
      : roundMoney(Number(order.total_amount) || 0);

  const rawShipping = order.shipping_fee;
  const parsedShipping =
    rawShipping !== null &&
    rawShipping !== undefined &&
    rawShipping !== ("" as unknown) &&
    Number.isFinite(Number(rawShipping))
      ? roundMoney(Number(rawShipping))
      : null;
  const shippingFee =
    parsedShipping !== null && parsedShipping >= 0 ? parsedShipping : null;
  const hasShippingFee = shippingFee !== null;

  const total = hasShippingFee ? roundMoney(subtotal + shippingFee) : null;

  const paidNow = isFullCod
    ? 0
    : typeof order.paid_amount === "number" &&
        Number.isFinite(order.paid_amount)
      ? roundMoney(order.paid_amount)
      : subtotal;

  const remainingCod =
    total !== null ? Math.max(0, roundMoney(total - paidNow)) : null;

  return {
    isFullCod,
    subtotal,
    shippingFee,
    hasShippingFee,
    total,
    paidNow,
    remainingCod,
  };
}

/**
 * Formats customer-facing status text so COD orders never show
 * transfer-receipt verification copy.
 */
export function getCustomerOrderStatusLabel(
  order: Pick<Order, "status" | "payment_mode" | "receipt_path">,
  t: Dictionary,
  locale: Locale
): string {
  const fullCod = isOrderFullCod(order);
  if (fullCod && order.status === "pending_verification") {
    return locale === "ar"
      ? "تم تسجيل طلبك، هتدفع عند الاستلام"
      : "Order placed — Pay cash on delivery";
  }
  return t.orders.status[order.status];
}
