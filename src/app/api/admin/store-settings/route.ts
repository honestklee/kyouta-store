import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { createServerSupabase } from "@/lib/supabase/server";
import { demoStoreSettings, isSupabaseConfigured } from "@/lib/demo-data";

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
    return NextResponse.json({ success: true, data: demoStoreSettings, demo: true });
  }

  const supabase = createAdminClient();
  const { data, error } = await supabase.from("store_settings").select("*").limit(1).single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ success: true, data });
}

export async function PUT(req: NextRequest) {
  if (!(await checkAuth())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();

  if (!isSupabaseConfigured()) {
    Object.assign(demoStoreSettings, body);
    return NextResponse.json({ success: true, demo: true });
  }

  const supabase = createAdminClient();
  const { data: existing } = await supabase.from("store_settings").select("id").limit(1).single();
  if (!existing) {
    return NextResponse.json({ error: "Settings not found" }, { status: 404 });
  }

  const { error } = await supabase
    .from("store_settings")
    .update(body)
    .eq("id", existing.id);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ success: true });
}
