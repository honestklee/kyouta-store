import type { SupplierAdapter, SupplierProduct, NicknameResult, TopupOrderResult } from "./types";

const SANDBOX_PRODUCTS: SupplierProduct[] = [
  // Mobile Legends
  { sku: "ml-86-dm", name: "86 Diamonds", category: "diamond", brand: "mobile-legends", price: 18000, description: "86 Diamonds Mobile Legends" },
  { sku: "ml-172-dm", name: "172 Diamonds", category: "diamond", brand: "mobile-legends", price: 34000, description: "172 Diamonds Mobile Legends" },
  { sku: "ml-257-dm", name: "257 Diamonds", category: "diamond", brand: "mobile-legends", price: 50000, description: "257 Diamonds Mobile Legends" },
  { sku: "ml-706-dm", name: "706 Diamonds", category: "diamond", brand: "mobile-legends", price: 135000, description: "706 Diamonds Mobile Legends" },
  { sku: "ml-weekly-pass", name: "Weekly Pass", category: "pass", brand: "mobile-legends", price: 27000, description: "Weekly Diamond Pass MLBB" },
  // Free Fire
  { sku: "ff-70-dm", name: "70 Diamonds", category: "diamond", brand: "free-fire", price: 10000, description: "70 Diamonds Free Fire" },
  { sku: "ff-140-dm", name: "140 Diamonds", category: "diamond", brand: "free-fire", price: 20000, description: "140 Diamonds Free Fire" },
  { sku: "ff-355-dm", name: "355 Diamonds", category: "diamond", brand: "free-fire", price: 50000, description: "355 Diamonds Free Fire" },
  { sku: "ff-720-dm", name: "720 Diamonds", category: "diamond", brand: "free-fire", price: 100000, description: "720 Diamonds Free Fire" },
  // Genshin Impact
  { sku: "gi-60-gc", name: "60 Genesis Crystals", category: "crystal", brand: "genshin-impact", price: 15000, description: "60 Genesis Crystals" },
  { sku: "gi-330-gc", name: "330 Genesis Crystals", category: "crystal", brand: "genshin-impact", price: 75000, description: "330 Genesis Crystals" },
  { sku: "gi-1980-gc", name: "1980 Genesis Crystals", category: "crystal", brand: "genshin-impact", price: 400000, description: "1980 Genesis Crystals" },
  { sku: "gi-welkin-moon", name: "Welkin Moon", category: "pass", brand: "genshin-impact", price: 75000, description: "Blessing of the Welkin Moon" },
  // PUBG Mobile
  { sku: "pubg-60-uc", name: "60 UC", category: "uc", brand: "pubg-mobile", price: 15000, description: "60 UC PUBG Mobile" },
  { sku: "pubg-325-uc", name: "325 UC", category: "uc", brand: "pubg-mobile", price: 75000, description: "325 UC PUBG Mobile" },
  { sku: "pubg-660-uc", name: "660 UC", category: "uc", brand: "pubg-mobile", price: 150000, description: "660 UC PUBG Mobile" },
  { sku: "pubg-royale-pass", name: "Royale Pass", category: "pass", brand: "pubg-mobile", price: 140000, description: "Royale Pass Season" },
  // Valorant
  { sku: "val-125-vp", name: "125 VP", category: "vp", brand: "valorant", price: 15000, description: "125 Valorant Points" },
  { sku: "val-420-vp", name: "420 VP", category: "vp", brand: "valorant", price: 50000, description: "420 Valorant Points" },
  { sku: "val-1000-vp", name: "1000 VP", category: "vp", brand: "valorant", price: 115000, description: "1000 Valorant Points" },
  { sku: "val-2050-vp", name: "2050 VP", category: "vp", brand: "valorant", price: 230000, description: "2050 Valorant Points" },
  // Roblox
  { sku: "rbx-80", name: "80 Robux", category: "robux", brand: "roblox", price: 15000, description: "80 Robux Official" },
  { sku: "rbx-400", name: "400 Robux", category: "robux", brand: "roblox", price: 72000, description: "400 Robux Official" },
  { sku: "rbx-800", name: "800 Robux", category: "robux", brand: "roblox", price: 140000, description: "800 Robux Official" },
  { sku: "rbx-1700", name: "1700 Robux", category: "robux", brand: "roblox", price: 285000, description: "1700 Robux Official" },
  // Honkai: Star Rail
  { sku: "hsr-60-os", name: "60 Oneiric Shard", category: "shard", brand: "honkai-star-rail", price: 15000, description: "60 Oneiric Shard HSR" },
  { sku: "hsr-330-os", name: "330 Oneiric Shard", category: "shard", brand: "honkai-star-rail", price: 75000, description: "330 Oneiric Shard HSR" },
  { sku: "hsr-esp", name: "Express Supply Pass", category: "pass", brand: "honkai-star-rail", price: 75000, description: "Express Supply Pass 30 Hari" },
  // Honor of Kings
  { sku: "hok-80-tk", name: "80 Tokens", category: "token", brand: "honor-of-kings", price: 15000, description: "80 Tokens Honor of Kings" },
  { sku: "hok-240-tk", name: "240 Tokens", category: "token", brand: "honor-of-kings", price: 43000, description: "240 Tokens Honor of Kings" },
  { sku: "hok-400-tk", name: "400 Tokens", category: "token", brand: "honor-of-kings", price: 70000, description: "400 Tokens Honor of Kings" },
  // Call of Duty: Mobile
  { sku: "codm-62-cp", name: "62 CP", category: "cp", brand: "call-of-duty-mobile", price: 10000, description: "62 CP Call of Duty Mobile" },
  { sku: "codm-320-cp", name: "320 CP", category: "cp", brand: "call-of-duty-mobile", price: 48000, description: "320 CP Call of Duty Mobile" },
  { sku: "codm-645-cp", name: "645 CP", category: "cp", brand: "call-of-duty-mobile", price: 95000, description: "645 CP Call of Duty Mobile" },
  // Clash of Clans
  { sku: "coc-80-gems", name: "80 Gems", category: "gems", brand: "clash-of-clans", price: 15000, description: "80 Gems Clash of Clans" },
  { sku: "coc-500-gems", name: "500 Gems", category: "gems", brand: "clash-of-clans", price: 72000, description: "500 Gems Clash of Clans" },
  { sku: "coc-gold-pass", name: "Gold Pass", category: "pass", brand: "clash-of-clans", price: 98000, description: "Gold Pass Season CoC" },
  // Arena of Valor
  { sku: "aov-40-vc", name: "40 Vouchers", category: "voucher", brand: "arena-of-valor", price: 10000, description: "40 Vouchers AOV" },
  { sku: "aov-230-vc", name: "230 Vouchers", category: "voucher", brand: "arena-of-valor", price: 48000, description: "230 Vouchers AOV" },
  { sku: "aov-470-vc", name: "470 Vouchers", category: "voucher", brand: "arena-of-valor", price: 95000, description: "470 Vouchers AOV" },
  // Point Blank
  { sku: "pb-1200", name: "1.200 PB Cash", category: "cash", brand: "point-blank", price: 10000, description: "1.200 PB Cash Zepetto" },
  { sku: "pb-2400", name: "2.400 PB Cash", category: "cash", brand: "point-blank", price: 20000, description: "2.400 PB Cash Zepetto" },
  { sku: "pb-6000", name: "6.000 PB Cash", category: "cash", brand: "point-blank", price: 50000, description: "6.000 PB Cash Zepetto" },
  // Steam Wallet
  { sku: "steam-12k", name: "Rp 12.000", category: "voucher", brand: "steam-wallet", price: 13000, description: "Steam Wallet Code IDR 12.000" },
  { sku: "steam-45k", name: "Rp 45.000", category: "voucher", brand: "steam-wallet", price: 46000, description: "Steam Wallet Code IDR 45.000" },
  { sku: "steam-120k", name: "Rp 120.000", category: "voucher", brand: "steam-wallet", price: 120000, description: "Steam Wallet Code IDR 120.000" },
  // Google Play
  { sku: "gplay-20k", name: "Rp 20.000", category: "voucher", brand: "google-play", price: 21000, description: "Google Play Gift Card 20.000" },
  { sku: "gplay-50k", name: "Rp 50.000", category: "voucher", brand: "google-play", price: 51000, description: "Google Play Gift Card 50.000" },
  { sku: "gplay-100k", name: "Rp 100.000", category: "voucher", brand: "google-play", price: 101000, description: "Google Play Gift Card 100.000" },
  // Garena Shells
  { sku: "garena-33", name: "33 Shells", category: "voucher", brand: "garena-shells", price: 10000, description: "33 Garena Shells" },
  { sku: "garena-165", name: "165 Shells", category: "voucher", brand: "garena-shells", price: 50000, description: "165 Garena Shells" },
  { sku: "garena-330", name: "330 Shells", category: "voucher", brand: "garena-shells", price: 98000, description: "330 Garena Shells" },
];

export class SandboxSupplier implements SupplierAdapter {
  name = "sandbox";

  async getProducts(): Promise<SupplierProduct[]> {
    return SANDBOX_PRODUCTS;
  }

  async checkNickname(gameCode: string, userId: string, zoneId?: string): Promise<NicknameResult> {
    await new Promise((r) => setTimeout(r, 400));
    const nicknames: Record<string, string> = {
      "mobile-legends": "MLBB_Player",
      "free-fire": "FF_Warrior",
      "genshin-impact": "Traveler",
      "pubg-mobile": "PUBG_Hero",
      "valorant": "Valorant_Agent",
      "roblox": "Robloxian",
      "honkai-star-rail": "Trailblazer",
      "honor-of-kings": "HOK_Champion",
      "call-of-duty-mobile": "CODM_Soldier",
      "clash-of-clans": "Chief_CoC",
      "arena-of-valor": "AOV_Challenger",
      "point-blank": "Trooper_PB",
    };
    const prefix = nicknames[gameCode] || "Player";
    return {
      success: true,
      nickname: `${prefix}_${userId.slice(0, 4)}`,
      userId,
      zoneId,
    };
  }

  async createTopupOrder(refId: string, sku: string, userId: string, zoneId?: string): Promise<TopupOrderResult> {
    await new Promise((r) => setTimeout(r, 800));
    const sn = `SBX${Date.now()}${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    return {
      success: true,
      ref_id: refId,
      sn,
      status: "success",
      message: `[SANDBOX] Top-up ${sku} berhasil untuk user ${userId}${zoneId ? ` (zone ${zoneId})` : ""}. SN: ${sn}`,
    };
  }
}
