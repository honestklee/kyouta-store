import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { createServerSupabase } from "@/lib/supabase/server";
import { getSupplierAdapter } from "@/modules/providers/suppliers";
import { demoOrdersStore, isSupabaseConfigured } from "@/lib/demo-data";

async function checkAuth() {
  if (!isSupabaseConfigured()) return true;
  const supabase = await createServerSupabase();
  const { data: { session } } = await supabase.auth.getSession();
  return !!session;
}

export async function GET(req: NextRequest) {
  if (!(await checkAuth())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const status = req.nextUrl.searchParams.get("status");
  const limit = parseInt(req.nextUrl.searchParams.get("limit") || "20");
  const offset = parseInt(req.nextUrl.searchParams.get("offset") || "0");

  if (!isSupabaseConfigured()) {
    let orders = Array.from(demoOrdersStore.values()).sort(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
    if (status && status !== "all") {
      orders = orders.filter((o) => o.status === status);
    }
    const sliced = orders.slice(offset, offset + limit);
    return NextResponse.json({
      success: true,
      demo: true,
      data: sliced,
      total: orders.length,
    });
  }

  const supabase = createAdminClient();
  let query = supabase
    .from("orders")
    .select("*, games(name, slug), products(name)", { count: "exact" })
    .order("created_at", { ascending: false })
    .range(offset, offset + limit - 1);

  if (status && status !== "all") {
    query = query.eq("status", status);
  }

  const { data, error, count } = await query;
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ success: true, data, total: count });
}

export async function POST(req: NextRequest) {
  if (!(await checkAuth())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { order_id } = await req.json();

    if (!isSupabaseConfigured()) {
      const target = Array.from(demoOrdersStore.values()).find((o) => o.id === order_id);
      if (!target) {
        return NextResponse.json({ error: "Order not found" }, { status: 404 });
      }
      const adapter = getSupplierAdapter("sandbox");
      const result = await adapter.createTopupOrder(
        target.invoice_number,
        target.products?.supplier_product_code || "",
        target.user_identifier.user_id || target.user_identifier.riot_id || "",
        target.user_identifier.zone_id || target.user_identifier.server
      );
      target.status = result.success ? "success" : "failed";
      target.supplier_ref = result.ref_id;
      target.supplier_sn = result.sn || "";
      target.completed_at = result.success ? new Date().toISOString() : null;
      return NextResponse.json({ success: true, demo: true, data: result });
    }

    const supabase = createAdminClient();

    const { data: order } = await supabase
      .from("orders")
      .select("*, products(supplier_product_code)")
      .eq("id", order_id)
      .single();

    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    const { data: supplierIntegration } = await supabase
      .from("api_integrations")
      .select("*")
      .eq("provider_type", "supplier")
      .eq("is_active", true)
      .single();

    if (!supplierIntegration) {
      return NextResponse.json({ error: "No active supplier" }, { status: 400 });
    }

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

    return NextResponse.json({ success: true, data: result });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
