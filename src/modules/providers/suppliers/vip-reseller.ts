import type { SupplierAdapter, SupplierProduct, NicknameResult, TopupOrderResult } from "./types";

const BASE_URL = "https://vip-reseller.co.id/api";

export class VipResellerSupplier implements SupplierAdapter {
  name = "vip_reseller";
  private apiId: string;
  private apiKey: string;

  constructor() {
    this.apiId = process.env.VIP_RESELLER_API_ID || "";
    this.apiKey = process.env.VIP_RESELLER_API_KEY || "";
  }

  private buildParams(extra: Record<string, string> = {}): URLSearchParams {
    return new URLSearchParams({ api_id: this.apiId, api_key: this.apiKey, ...extra });
  }

  async getProducts(): Promise<SupplierProduct[]> {
    const res = await fetch(`${BASE_URL}/game-feature?${this.buildParams()}`, {
      method: "GET",
    });

    if (!res.ok) {
      throw new Error(`VIP Reseller API error: ${res.status}`);
    }

    const data = await res.json();
    if (data.result === false) {
      throw new Error(data.message || "Failed to fetch products");
    }

    const products: SupplierProduct[] = (data.data || []).map((item: Record<string, unknown>) => ({
      sku: item.code as string,
      name: item.name as string,
      category: item.game as string || "general",
      brand: item.game as string || "unknown",
      price: Number(item.price) || 0,
      description: item.note as string || "",
    }));

    return products;
  }

  async checkNickname(gameCode: string, userId: string, zoneId?: string): Promise<NicknameResult> {
    try {
      const params = this.buildParams({
        game: gameCode,
        user_id: userId,
        ...(zoneId ? { zone_id: zoneId } : {}),
      });

      const res = await fetch(`${BASE_URL}/game-feature`, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: params.toString(),
      });

      if (!res.ok) {
        return { success: false, nickname: "", userId, zoneId };
      }

      const data = await res.json();
      return {
        success: data.result === true,
        nickname: data.data?.username || data.data?.nickname || "",
        userId,
        zoneId,
      };
    } catch {
      return { success: false, nickname: "", userId, zoneId };
    }
  }

  async createTopupOrder(refId: string, sku: string, userId: string, zoneId?: string): Promise<TopupOrderResult> {
    try {
      const params = this.buildParams({
        code: sku,
        target: zoneId ? `${userId}|${zoneId}` : userId,
        ref_id: refId,
      });

      const res = await fetch(`${BASE_URL}/game-feature`, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: params.toString(),
      });

      if (!res.ok) {
        return { success: false, ref_id: refId, status: "failed", message: `VIP Reseller error: ${res.status}` };
      }

      const data = await res.json();
      return {
        success: data.result === true,
        ref_id: data.data?.trx_id || refId,
        sn: data.data?.sn || undefined,
        status: data.result === true ? "processing" : "failed",
        message: data.message || "Order submitted",
      };
    } catch (err) {
      return { success: false, ref_id: refId, status: "failed", message: String(err) };
    }
  }
}
