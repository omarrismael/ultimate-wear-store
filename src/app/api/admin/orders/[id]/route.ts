import { NextResponse, type NextRequest } from "next/server";
import { requireAdminApi } from "@/lib/security/admin-auth";
import { createOptionalServiceClient } from "@/lib/supabase/service";
import { adminOrderStatusSchema, uuidSchema } from "@/lib/security/validation";
import { isOrderFullCod } from "@/lib/orders/pricing";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { supabase, error } = await requireAdminApi();
  if (error) return error;

  const { id } = await context.params;
  if (!uuidSchema.safeParse(id).success) {
    return NextResponse.json({ error: "Invalid order ID" }, { status: 400 });
  }

  try {
    const body = await request.json();
    const parsed = adminOrderStatusSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid order update payload" },
        { status: 400 }
      );
    }

    const dbWriter = createOptionalServiceClient() ?? supabase;

    const updatePayload: Record<string, unknown> = {};
    if (parsed.data.status !== undefined) {
      updatePayload.status = parsed.data.status;
    }

    if (parsed.data.shipping_fee !== undefined) {
      const shippingFee =
        parsed.data.shipping_fee === null
          ? null
          : Math.round(parsed.data.shipping_fee * 100) / 100;

      const { data: existingOrder, error: fetchErr } = await dbWriter
        .from("orders")
        .select(
          "id, total_amount, paid_amount, payment_mode, receipt_path, order_items(unit_price, quantity)"
        )
        .eq("id", id)
        .maybeSingle();

      if (fetchErr || !existingOrder) {
        return NextResponse.json(
          { error: fetchErr?.message || "Order not found" },
          { status: fetchErr ? 400 : 404 }
        );
      }

      const items = Array.isArray(existingOrder.order_items)
        ? existingOrder.order_items
        : [];
      const subtotal =
        items.length > 0
          ? items.reduce(
              (sum, item) =>
                sum + Number(item.unit_price || 0) * Number(item.quantity || 0),
              0
            )
          : Number(existingOrder.total_amount || 0);

      const fullCod = isOrderFullCod(existingOrder);
      const paidNow = fullCod
        ? 0
        : typeof existingOrder.paid_amount === "number"
          ? existingOrder.paid_amount
          : subtotal;

      const nextTotal = shippingFee !== null ? subtotal + shippingFee : subtotal;
      const nextRemainingCod = Math.max(0, Math.round(nextTotal - paidNow));

      updatePayload.shipping_fee = shippingFee;
      updatePayload.remaining_cod_amount = nextRemainingCod;
    }

    const { data, error: updateErr } = await dbWriter
      .from("orders")
      .update(updatePayload)
      .eq("id", id)
      .select("*, order_items(*)")
      .single();

    if (updateErr || !data) {
      return NextResponse.json(
        { error: updateErr?.message || "Order not found" },
        { status: 400 }
      );
    }

    return NextResponse.json({ order: data });
  } catch {
    return NextResponse.json(
      { error: "Unable to update order" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { supabase, error } = await requireAdminApi();
  if (error) return error;

  const { id } = await context.params;
  if (!uuidSchema.safeParse(id).success) {
    return NextResponse.json({ error: "Invalid order ID" }, { status: 400 });
  }

  try {
    const adminDb = createOptionalServiceClient() ?? supabase;

    // 1. Inspect order to clean up any uploaded payment receipt in storage
    const { data: existingOrder, error: fetchErr } = await adminDb
      .from("orders")
      .select("id, receipt_path")
      .eq("id", id)
      .maybeSingle();

    if (fetchErr) {
      return NextResponse.json({ error: fetchErr.message }, { status: 400 });
    }
    if (!existingOrder) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    if (existingOrder.receipt_path) {
      const { error: storageErr } = await adminDb.storage
        .from("payment-receipts")
        .remove([existingOrder.receipt_path]);
      if (storageErr) {
        console.warn(
          `[Admin Order Delete] Failed to delete receipt '${existingOrder.receipt_path}':`,
          storageErr.message
        );
      }
    }

    // 2. Permanently delete order (order_items cascades via FK)
    const { error: delErr } = await adminDb
      .from("orders")
      .delete()
      .eq("id", id);

    if (delErr) {
      return NextResponse.json({ error: delErr.message }, { status: 400 });
    }

    return NextResponse.json({ deleted: true, id });
  } catch (err) {
    console.error("[Admin Order Delete] Unexpected error:", err);
    return NextResponse.json(
      { error: "Unable to delete order permanently." },
      { status: 500 }
    );
  }
}
