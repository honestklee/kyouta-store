import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { createServerSupabase } from "@/lib/supabase/server";
import { DEMO_GAMES, getDemoProducts, isSupabaseConfigured } from "@/lib/demo-data";

async function checkAuth() {
  if (!isSupabaseConfigured()) return true;
  const supabase = await createServerSupabase();
  const { data: { session } } = await supabase.auth.getSession();
  return !!session;
}

export async function GET() {
  if (!(await checkAuth())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!isSupabaseConfigured()) {
    const list = await getDemoProducts();
    const gameNameMap = new Map(DEMO_GAMES.map((g) => [g.id, g.name]));
    const enriched = list.map((p) => ({
      ...p,
      games: { name: gameNameMap.get(p.game_id) || "Game" },
    }));
    return NextResponse.json({ success: true, data: enriched, demo: true });
  }

  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("products")
    .select("*, games(name)")
    .order("game_id")
    .order("base_price", { ascending: true });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ success: true, data });
}

export async function PUT(req: NextRequest) {
  if (!(await checkAuth())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { id, ...updates } = body;

  if (!id) {
    return NextResponse.json({ error: "ID is required" }, { status: 400 });
  }

  if (!isSupabaseConfigured()) {
    const list = await getDemoProducts();
    const target = list.find((p) => p.id === id);
    if (target) {
      Object.assign(target, updates);
    }
    return NextResponse.json({ success: true, demo: true });
  }

  const supabase = createAdminClient();
  const { error } = await supabase
    .from("products")
    .update(updates)
    .eq("id", id);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ success: true });
}
