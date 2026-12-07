import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { getSupplierAdapter } from "@/modules/providers/suppliers";
import { isSupabaseConfigured } from "@/lib/demo-data";

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 10;
const WINDOW_MS = 60_000;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_LIMIT) return false;
  entry.count++;
  return true;
}

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || "unknown";
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { success: false, error: "Terlalu banyak permintaan. Coba lagi nanti." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const { game_code, user_id, zone_id } = body;

    if (!game_code || !user_id) {
      return NextResponse.json(
        { success: false, error: "game_code dan user_id wajib diisi" },
        { status: 400 }
      );
    }

    let providerName = "sandbox";
    if (isSupabaseConfigured()) {
      try {
        const supabase = createAdminClient();
        const { data: integration } = await supabase
          .from("api_integrations")
          .select("provider_name")
          .eq("provider_type", "supplier")
          .eq("is_active", true)
          .single();
        if (integration?.provider_name) {
          providerName = integration.provider_name;
        }
      } catch {
        providerName = "sandbox";
      }
    }

    const adapter = getSupplierAdapter(providerName);
    const result = await adapter.checkNickname(game_code, user_id, zone_id);

    return NextResponse.json({ success: result.success, data: result });
  } catch (err) {
    return NextResponse.json(
      { success: false, error: String(err) },
      { status: 500 }
    );
  }
}
