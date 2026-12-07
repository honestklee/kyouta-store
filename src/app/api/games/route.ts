import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { DEMO_GAMES, isSupabaseConfigured } from "@/lib/demo-data";

export async function GET() {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ success: true, data: DEMO_GAMES, demo: true });
  }

  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("games")
      .select("*")
      .eq("is_active", true)
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return NextResponse.json({ success: true, data: DEMO_GAMES, demo: true });
    }
    return NextResponse.json({ success: true, data });
  } catch {
    return NextResponse.json({ success: true, data: DEMO_GAMES, demo: true });
  }
}
