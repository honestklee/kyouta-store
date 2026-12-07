import type { SupplierAdapter, SupplierProduct, NicknameResult, TopupOrderResult } from "./types";
import { createHash } from "crypto";

function md5(input: string): string {
  return createHash("md5").update(input).digest("hex");
}

export class DigiflazzSupplier implements SupplierAdapter {
  name = "digiflazz";
  private username: string;
  private apiKey: string;

  constructor() {
    this.username = process.env.DIGIFLAZZ_USERNAME || "";
    this.apiKey = process.env.DIGIFLAZZ_API_KEY || "";
  }

  async getProducts(): Promise<SupplierProduct[]> {
    const sign = md5(this.username + this.apiKey + "pricelist");
    const res = await fetch("https://api.digiflazz.com/v1/price-list", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        cmd: "prepaid",
        username: this.username,
        sign,
      }),
    });

    if (!res.ok) {
      throw new Error(`Digiflazz API error: ${res.status} ${res.statusText}`);
    }

    const data = await res.json();
    const products: SupplierProduct[] = (data.data || []).map((item: Record<string, unknown>) => ({
      sku: item.buyer_sku_code as string,
      name: item.product_name as string,
      category: item.category as string,
      brand: item.brand as string,
      price: item.price as number,
      description: item.desc as string || "",
    }));

    return products;
  }

  async checkNickname(gameCode: string, userId: string, zoneId?: string): Promise<NicknameResult> {
    const refId = `CHK${Date.now()}`;
    const sign = md5(this.username + this.apiKey + refId);

    const res = await fetch("https://api.digiflazz.com/v1/transaction", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: this.username,
        buyer_sku_code: gameCode,
        customer_no: zoneId ? `${userId}${zoneId}` : userId,
        ref_id: refId,
        sign,
        testing: false,
        commands: "game-feature",
      }),
    });

    if (!res.ok) {
      return { success: false, nickname: "", userId, zoneId };
    }

    const data = await res.json();
    return {
      success: data.data?.status === "Sukses",
      nickname: data.data?.customer_name || "",
      userId,
      zoneId,
    };
  }

  async createTopupOrder(refId: string, sku: string, userId: string, zoneId?: string): Promise<TopupOrderResult> {
    const sign = md5(this.username + this.apiKey + refId);

    const res = await fetch("https://api.digiflazz.com/v1/transaction", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: this.username,
        buyer_sku_code: sku,
        customer_no: zoneId ? `${userId}${zoneId}` : userId,
        ref_id: refId,
        sign,
      }),
    });

    if (!res.ok) {
      return { success: false, ref_id: refId, status: "failed", message: `Digiflazz error: ${res.status}` };
    }

    const data = await res.json();
    const trx = data.data || {};

    const statusMap: Record<string, TopupOrderResult["status"]> = {
      Sukses: "success",
      Pending: "processing",
      Gagal: "failed",
    };

    return {
      success: trx.status !== "Gagal",
      ref_id: trx.ref_id || refId,
      sn: trx.sn || undefined,
      status: statusMap[trx.status] || "pending",
      message: trx.message || trx.status || "No message",
    };
  }
}
