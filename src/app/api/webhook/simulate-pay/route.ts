import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { getSupplierAdapter } from "@/modules/providers/suppliers";
import { demoOrdersStore, isSupabaseConfigured } from "@/lib/demo-data";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { invoice_number } = body;

    if (!invoice_number) {
      return NextResponse.json(
        { success: false, error: "invoice_number wajib diisi" },
        { status: 400 }
      );
    }

    if (!isSupabaseConfigured()) {
      const order = demoOrdersStore.get(invoice_number);
      if (!order) {
        return NextResponse.json(
          { success: false, error: "Order tidak ditemukan" },
          { status: 404 }
        );
      }
      if (order.status !== "pending") {
        return NextResponse.json(
          { success: false, error: "Order sudah diproses" },
          { status: 400 }
        );
      }

      const adapter = getSupplierAdapter("sandbox");
      const result = await adapter.createTopupOrder(
        order.invoice_number,
        order.products?.supplier_product_code || "",
        order.user_identifier.user_id || order.user_identifier.riot_id || "",
        order.user_identifier.zone_id || order.user_identifier.server
      );

      order.status = result.success ? "success" : "failed";
      order.paid_at = new Date().toISOString();
      order.completed_at = result.success ? new Date().toISOString() : null;
      order.supplier_ref = result.ref_id;
      order.supplier_sn = result.sn || "";
      demoOrdersStore.set(invoice_number, order);

      return NextResponse.json({
        success: true,
        demo: true,
        message: "Pembayaran berhasil disimulasikan",
      });
    }

    const supabase = createAdminClient();

    const { data: paymentIntegration } = await supabase
      .from("api_integrations")
      .select("*")
      .eq("provider_type", "payment")
      .eq("is_active", true)
      .single();

    if (!paymentIntegration?.is_sandbox) {
      return NextResponse.json(
        { success: false, error: "Simulasi bayar hanya tersedia dalam mode Sandbox" },
        { status: 403 }
      );
    }

    const { data: order, error: orderErr } = await supabase
      .from("orders")
      .select("*, products(supplier_product_code)")
      .eq("invoice_number", invoice_number)
      .single();

    if (orderErr || !order) {
      return NextResponse.json(
        { success: false, error: "Order tidak ditemukan" },
        { status: 404 }
      );
    }

    if (order.status !== "pending") {
      return NextResponse.json(
        { success: false, error: "Order sudah diproses" },
        { status: 400 }
      );
    }

    await supabase
      .from("orders")
      .update({ status: "paid", paid_at: new Date().toISOString() })
      .eq("id", order.id);

    const { data: supplierIntegration } = await supabase
      .from("api_integrations")
      .select("*")
      .eq("provider_type", "supplier")
      .eq("is_active", true)
      .single();

    if (supplierIntegration) {
      const adapter = getSupplierAdapter(supplierIntegration.provider_name);
      const userIdentifier = order.user_identifier as Record<string, string>;

      const result = await adapter.createTopupOrder(
        order.invoice_number,
        order.products?.supplier_product_code || "",
        userIdentifier.user_id || userIdentifier.riot_id || "",
        userIdentifier.zone_id || userIdentifier.server
      );

      await supabase
        .from("orders")
        .update({
          status: result.success ? "success" : "failed",
          supplier_ref: result.ref_id,
          supplier_sn: result.sn || "",
          completed_at: result.success ? new Date().toISOString() : null,
        })
        .eq("id", order.id);
    }

    return NextResponse.json({
      success: true,
      message: "Pembayaran berhasil disimulasikan",
    });
  } catch (err) {
    console.error("Simulate pay error:", err);
    return NextResponse.json({ success: false, error: String(err) }, { status: 500 });
  }
}
