import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { createServerSupabase } from "@/lib/supabase/server";
import { getSupplierAdapter } from "@/modules/providers/suppliers";
import { calculateSellingPrice } from "@/lib/utils";
import {
  demoApiIntegrations,
  demoStoreSettings,
  getDemoProducts,
  isSupabaseConfigured,
} from "@/lib/demo-data";

async function checkAuth() {
  if (!isSupabaseConfigured()) return true;
  const supabase = await createServerSupabase();
  const { data: { session } } = await supabase.auth.getSession();
  return !!session;
}

export async function POST() {
  if (!(await checkAuth())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!isSupabaseConfigured()) {
    const activeSupplier = demoApiIntegrations.find(
      (i) => i.provider_type === "supplier" && i.is_active
    );
    const adapter = getSupplierAdapter(activeSupplier?.provider_name || "sandbox");
    const products = await adapter.getProducts();
    const current = await getDemoProducts();
    const margin = Number(demoStoreSettings.default_margin_percent) || 10;

    current.forEach((p) => {
      p.margin_percent = margin;
      p.selling_price = calculateSellingPrice(p.base_price, margin);
    });

    return NextResponse.json({
      success: true,
      demo: true,
      data: { synced: products.length, total: products.length },
    });
  }

  try {
    const supabase = createAdminClient();

    const { data: integration } = await supabase
      .from("api_integrations")
      .select("*")
      .eq("provider_type", "supplier")
      .eq("is_active", true)
      .single();

    if (!integration) {
      return NextResponse.json({ error: "Tidak ada supplier aktif" }, { status: 400 });
    }

    const { data: settings } = await supabase
      .from("store_settings")
      .select("default_margin_percent")
      .limit(1)
      .single();

    const marginPercent = Number(settings?.default_margin_percent) || 10;

    const adapter = getSupplierAdapter(integration.provider_name);
    const products = await adapter.getProducts();

    const { data: games } = await supabase.from("games").select("id, slug");
    const gameMap = new Map((games || []).map((g) => [g.slug, g.id]));

    let syncCount = 0;
    for (const product of products) {
      const gameId = gameMap.get(product.brand);
      if (!gameId) continue;

      const sellingPrice = calculateSellingPrice(product.price, marginPercent);

      const { error } = await supabase
        .from("products")
        .upsert(
          {
            game_id: gameId,
            sku: product.sku,
            name: product.name,
            description: product.description,
            base_price: product.price,
            selling_price: sellingPrice,
            margin_percent: marginPercent,
            category: product.category,
            is_active: true,
            supplier_product_code: product.sku,
          },
          { onConflict: "sku" }
        );

      if (!error) syncCount++;
    }

    return NextResponse.json({
      success: true,
      data: { synced: syncCount, total: products.length },
    });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
