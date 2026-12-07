import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { createServerSupabase } from "@/lib/supabase/server";
import { demoApiIntegrations, isSupabaseConfigured } from "@/lib/demo-data";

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
    return NextResponse.json({ success: true, data: demoApiIntegrations, demo: true });
  }

  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("api_integrations")
    .select("*")
    .order("provider_type", { ascending: true });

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
    const idx = demoApiIntegrations.findIndex((item) => item.id === id);
    if (idx === -1) {
      return NextResponse.json({ error: "Integration not found" }, { status: 404 });
    }
    if (updates.is_active === true) {
      const pType = demoApiIntegrations[idx].provider_type;
      demoApiIntegrations.forEach((item) => {
        if (item.provider_type === pType && item.id !== id) {
          item.is_active = false;
        }
      });
    }
    Object.assign(demoApiIntegrations[idx], updates);
    return NextResponse.json({ success: true, demo: true });
  }

  const supabase = createAdminClient();

  if (updates.is_active === true) {
    const { data: current } = await supabase
      .from("api_integrations")
      .select("provider_type")
      .eq("id", id)
      .single();

    if (current) {
      await supabase
        .from("api_integrations")
        .update({ is_active: false })
        .eq("provider_type", current.provider_type)
        .neq("id", id);
    }
  }

  const { error } = await supabase
    .from("api_integrations")
    .update(updates)
    .eq("id", id);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ success: true });
}
