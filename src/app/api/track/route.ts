import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { demoOrdersStore, isSupabaseConfigured } from "@/lib/demo-data";

export async function GET(req: NextRequest) {
  try {
    const invoice = req.nextUrl.searchParams.get("invoice");
    if (!invoice) {
      return NextResponse.json(
        { success: false, error: "Parameter invoice wajib diisi" },
        { status: 400 }
      );
    }

    if (!isSupabaseConfigured()) {
      const demoOrder = demoOrdersStore.get(invoice);
      if (!demoOrder) {
        return NextResponse.json(
          { success: false, error: "Order tidak ditemukan" },
          { status: 404 }
        );
      }
      return NextResponse.json({ success: true, data: demoOrder, demo: true });
    }

    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("orders")
      .select("*, games(name, slug, image_url), products(name, description)")
      .eq("invoice_number", invoice)
      .single();

    if (error || !data) {
      return NextResponse.json(
        { success: false, error: "Order tidak ditemukan" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data });
  } catch (err) {
    return NextResponse.json({ success: false, error: String(err) }, { status: 500 });
  }
}
