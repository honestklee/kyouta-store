import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { getDemoProducts, isSupabaseConfigured } from "@/lib/demo-data";

export async function GET(
  _req: NextRequest,
  { params }: { params: { gameId: string } }
) {
  if (!isSupabaseConfigured()) {
    const data = await getDemoProducts(params.gameId);
    return NextResponse.json({ success: true, data, demo: true });
  }

  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("game_id", params.gameId)
      .eq("is_active", true)
      .order("base_price", { ascending: true });

    if (error || !data) {
      const demo = await getDemoProducts(params.gameId);
      return NextResponse.json({ success: true, data: demo, demo: true });
    }
    return NextResponse.json({ success: true, data });
  } catch {
    const demo = await getDemoProducts(params.gameId);
    return NextResponse.json({ success: true, data: demo, demo: true });
  }
}
