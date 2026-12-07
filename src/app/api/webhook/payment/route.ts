import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { getPaymentAdapter } from "@/modules/providers/payments";
import { getSupplierAdapter } from "@/modules/providers/suppliers";

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const headers: Record<string, string> = {};
    req.headers.forEach((value, key) => {
      headers[key] = value;
    });

    const supabase = createAdminClient();

    // Get active payment provider
    const { data: paymentIntegration } = await supabase
      .from("api_integrations")
      .select("*")
      .eq("provider_type", "payment")
      .eq("is_active", true)
      .single();

    if (!paymentIntegration) {
      return NextResponse.json({ success: false, error: "No active payment provider" }, { status: 500 });
    }

    // Verify webhook signature
    const paymentAdapter = getPaymentAdapter(paymentIntegration.provider_name);
    const verification = await paymentAdapter.verifyWebhookSignature(headers, rawBody);

    if (!verification.valid) {
      console.error("Invalid webhook signature");
      return NextResponse.json({ success: false, error: "Invalid signature" }, { status: 403 });
    }

    // Fetch the order
    const { data: order, error: orderErr } = await supabase
      .from("orders")
      .select("*, products(supplier_product_code)")
      .eq("invoice_number", verification.invoice_number)
      .single();

    if (orderErr || !order) {
      console.error("Order not found:", verification.invoice_number);
      return NextResponse.json({ success: false, error: "Order not found" }, { status: 404 });
    }

    // IDEMPOTENCY CHECK: Don't process if already paid/processing/success
    if (["paid", "processing", "success"].includes(order.status)) {
      return NextResponse.json({ success: true, message: "Already processed" });
    }

    if (verification.status === "paid") {
      // Update order to paid
      await supabase
        .from("orders")
        .update({ status: "paid", paid_at: new Date().toISOString() })
        .eq("id", order.id);

      // Process top-up with supplier
      try {
        const { data: supplierIntegration } = await supabase
          .from("api_integrations")
          .select("*")
          .eq("provider_type", "supplier")
          .eq("is_active", true)
          .single();

        if (supplierIntegration) {
          const supplierAdapter = getSupplierAdapter(supplierIntegration.provider_name);
          const userIdentifier = order.user_identifier as Record<string, string>;

          const topupResult = await supplierAdapter.createTopupOrder(
            order.invoice_number,
            order.products?.supplier_product_code || "",
            userIdentifier.user_id || userIdentifier.riot_id || "",
            userIdentifier.zone_id || userIdentifier.server
          );

          await supabase
            .from("orders")
            .update({
              status: topupResult.success ? "success" : "processing",
              supplier_ref: topupResult.ref_id,
              supplier_sn: topupResult.sn || "",
              completed_at: topupResult.success ? new Date().toISOString() : null,
            })
            .eq("id", order.id);
        }
      } catch (supplierErr) {
        console.error("Supplier error:", supplierErr);
        await supabase
          .from("orders")
          .update({ status: "processing" })
          .eq("id", order.id);
      }
    } else if (verification.status === "expired") {
      await supabase
        .from("orders")
        .update({ status: "expired" })
        .eq("id", order.id);
    } else {
      await supabase
        .from("orders")
        .update({ status: "failed" })
        .eq("id", order.id);
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Webhook error:", err);
    return NextResponse.json({ success: false, error: String(err) }, { status: 500 });
  }
}
