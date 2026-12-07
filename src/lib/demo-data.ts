import { SandboxSupplier } from "@/modules/providers/suppliers/sandbox";

export function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  return Boolean(
    url &&
      serviceKey &&
      url.startsWith("http") &&
      !url.includes("xxxx.supabase.co")
  );
}

export interface DemoGame {
  id: string;
  name: string;
  slug: string;
  category: string;
  image_url: string;
  banner_url: string;
  description: string;
  required_fields: {
    field_name: string;
    label: string;
    placeholder: string;
    type: string;
  }[];
  is_active: boolean;
  sort_order: number;
}

export interface DemoProduct {
  id: string;
  game_id: string;
  sku: string;
  name: string;
  description: string;
  base_price: number;
  selling_price: number;
  margin_percent: number;
  category: string;
  is_active: boolean;
  supplier_product_code: string;
}

export const DEMO_GAMES: DemoGame[] = [
  {
    id: "a1b2c3d4-0001-4000-8000-000000000001",
    name: "Mobile Legends: Bang Bang",
    slug: "mobile-legends",
    category: "mobile",
    image_url: "/images/games/mobile-legends.svg",
    banner_url: "/images/games/mobile-legends.svg",
    description: "Game MOBA 5v5 paling populer di Indonesia! Top-up diamond Mobile Legends instan.",
    required_fields: [
      { field_name: "user_id", label: "User ID", placeholder: "Masukkan User ID", type: "text" },
      { field_name: "zone_id", label: "Zone ID", placeholder: "Masukkan Zone ID", type: "text" },
    ],
    is_active: true,
    sort_order: 1,
  },
  {
    id: "a1b2c3d4-0002-4000-8000-000000000002",
    name: "Free Fire",
    slug: "free-fire",
    category: "mobile",
    image_url: "/images/games/free-fire.svg",
    banner_url: "/images/games/free-fire.svg",
    description: "Battle Royale ringan dan seru! Top-up diamond Free Fire dengan cepat dan aman.",
    required_fields: [
      { field_name: "user_id", label: "User ID", placeholder: "Masukkan User ID", type: "text" },
    ],
    is_active: true,
    sort_order: 2,
  },
  {
    id: "a1b2c3d4-0004-4000-8000-000000000004",
    name: "PUBG Mobile",
    slug: "pubg-mobile",
    category: "mobile",
    image_url: "/images/games/pubg-mobile.svg",
    banner_url: "/images/games/pubg-mobile.svg",
    description: "Battle Royale taktis dengan grafis memukau! Top-up UC PUBG Mobile instan.",
    required_fields: [
      { field_name: "user_id", label: "Player ID", placeholder: "Masukkan Player ID", type: "text" },
    ],
    is_active: true,
    sort_order: 3,
  },
  {
    id: "a1b2c3d4-0006-4000-8000-000000000006",
    name: "Roblox",
    slug: "roblox",
    category: "mobile",
    image_url: "/images/games/roblox.svg",
    banner_url: "/images/games/roblox.svg",
    description: "Platform game kreatif terpopuler di dunia! Top-up Robux legal dan instan.",
    required_fields: [
      { field_name: "user_id", label: "Username Roblox", placeholder: "Masukkan Username Roblox", type: "text" },
    ],
    is_active: true,
    sort_order: 4,
  },
  {
    id: "a1b2c3d4-0003-4000-8000-000000000003",
    name: "Genshin Impact",
    slug: "genshin-impact",
    category: "pc",
    image_url: "/images/games/genshin-impact.svg",
    banner_url: "/images/games/genshin-impact.svg",
    description: "Petualangan open-world RPG HoYoverse. Top-up Genesis Crystal & Welkin Moon.",
    required_fields: [
      { field_name: "user_id", label: "UID", placeholder: "Masukkan UID Genshin", type: "text" },
      { field_name: "server", label: "Server", placeholder: "Asia / America / Europe", type: "text" },
    ],
    is_active: true,
    sort_order: 5,
  },
  {
    id: "a1b2c3d4-0005-4000-8000-000000000005",
    name: "Valorant",
    slug: "valorant",
    category: "pc",
    image_url: "/images/games/valorant.svg",
    banner_url: "/images/games/valorant.svg",
    description: "FPS taktis dari Riot Games. Top-up Valorant Points (VP) instan dan resmi.",
    required_fields: [
      { field_name: "riot_id", label: "Riot ID", placeholder: "Nama#TAG (contoh: Player#1234)", type: "text" },
    ],
    is_active: true,
    sort_order: 6,
  },
  {
    id: "a1b2c3d4-0007-4000-8000-000000000007",
    name: "Honkai: Star Rail",
    slug: "honkai-star-rail",
    category: "mobile",
    image_url: "/images/games/honkai-star-rail.svg",
    banner_url: "/images/games/honkai-star-rail.svg",
    description: "RPG strategi luar angkasa HoYoverse. Top-up Oneiric Shard & Express Pass.",
    required_fields: [
      { field_name: "user_id", label: "UID", placeholder: "Masukkan UID Star Rail", type: "text" },
      { field_name: "server", label: "Server", placeholder: "Asia / America / Europe", type: "text" },
    ],
    is_active: true,
    sort_order: 7,
  },
  {
    id: "a1b2c3d4-0008-4000-8000-000000000008",
    name: "Honor of Kings",
    slug: "honor-of-kings",
    category: "mobile",
    image_url: "/images/games/honor-of-kings.svg",
    banner_url: "/images/games/honor-of-kings.svg",
    description: "MOBA 5v5 kompetitif TiMi Studio! Top-up Tokens Honor of Kings murah & resmi.",
    required_fields: [
      { field_name: "user_id", label: "Player ID", placeholder: "Masukkan Player ID", type: "text" },
    ],
    is_active: true,
    sort_order: 8,
  },
  {
    id: "a1b2c3d4-0009-4000-8000-000000000009",
    name: "Call of Duty: Mobile",
    slug: "call-of-duty-mobile",
    category: "mobile",
    image_url: "/images/games/call-of-duty-mobile.svg",
    banner_url: "/images/games/call-of-duty-mobile.svg",
    description: "Game FPS multiplayer & battle royale penuh aksi! Top-up CP CODM Garena instan.",
    required_fields: [
      { field_name: "user_id", label: "OpenID", placeholder: "Masukkan OpenID CODM", type: "text" },
    ],
    is_active: true,
    sort_order: 9,
  },
  {
    id: "a1b2c3d4-0010-4000-8000-000000000010",
    name: "Clash of Clans",
    slug: "clash-of-clans",
    category: "mobile",
    image_url: "/images/games/clash-of-clans.svg",
    banner_url: "/images/games/clash-of-clans.svg",
    description: "Bangun desa dan pimpin klan! Top-up Gems dan Gold Pass Clash of Clans resmi.",
    required_fields: [
      { field_name: "user_id", label: "Player Tag", placeholder: "Contoh: #2PP8890", type: "text" },
    ],
    is_active: true,
    sort_order: 10,
  },
  {
    id: "a1b2c3d4-0011-4000-8000-000000000011",
    name: "Arena of Valor (AOV)",
    slug: "arena-of-valor",
    category: "mobile",
    image_url: "/images/games/arena-of-valor.svg",
    banner_url: "/images/games/arena-of-valor.svg",
    description: "Pertarungan MOBA 5v5 klasik! Top-up Vouchers AOV dengan pengiriman otomatis.",
    required_fields: [
      { field_name: "user_id", label: "OpenID", placeholder: "Masukkan OpenID AOV", type: "text" },
    ],
    is_active: true,
    sort_order: 11,
  },
  {
    id: "a1b2c3d4-0012-4000-8000-000000000012",
    name: "Point Blank",
    slug: "point-blank",
    category: "pc",
    image_url: "/images/games/point-blank.svg",
    banner_url: "/images/games/point-blank.svg",
    description: "Game FPS legendaris Indonesia! Top-up PB Cash Zepetto cepat dan otomatis.",
    required_fields: [
      { field_name: "user_id", label: "ID Zepetto", placeholder: "Masukkan ID Zepetto", type: "text" },
    ],
    is_active: true,
    sort_order: 12,
  },
  {
    id: "a1b2c3d4-0013-4000-8000-000000000013",
    name: "Steam Wallet (IDR)",
    slug: "steam-wallet",
    category: "voucher",
    image_url: "/images/games/steam-wallet.svg",
    banner_url: "/images/games/steam-wallet.svg",
    description: "Voucher Steam Wallet Code Indonesia resmi untuk membeli ribuan game PC di Steam.",
    required_fields: [
      { field_name: "user_id", label: "No. WhatsApp / Email", placeholder: "Untuk pengiriman kode voucher", type: "text" },
    ],
    is_active: true,
    sort_order: 13,
  },
  {
    id: "a1b2c3d4-0014-4000-8000-000000000014",
    name: "Google Play Gift Card",
    slug: "google-play",
    category: "voucher",
    image_url: "/images/games/google-play.svg",
    banner_url: "/images/games/google-play.svg",
    description: "Voucher Google Play resmi region Indonesia untuk game, aplikasi, dan langganan.",
    required_fields: [
      { field_name: "user_id", label: "No. WhatsApp / Email", placeholder: "Untuk pengiriman kode voucher", type: "text" },
    ],
    is_active: true,
    sort_order: 14,
  },
  {
    id: "a1b2c3d4-0015-4000-8000-000000000015",
    name: "Garena Shells",
    slug: "garena-shells",
    category: "voucher",
    image_url: "/images/games/garena-shells.svg",
    banner_url: "/images/games/garena-shells.svg",
    description: "Voucher resmi Garena Shells yang bisa ditukarkan untuk berbagai game Garena.",
    required_fields: [
      { field_name: "user_id", label: "No. WhatsApp / Email", placeholder: "Untuk pengiriman kode voucher", type: "text" },
    ],
    is_active: true,
    sort_order: 15,
  },
];

// Build demo products dynamically from SandboxSupplier so prices stay in sync
const gameSlugToId = new Map(DEMO_GAMES.map((g) => [g.slug, g.id]));
let cachedProducts: DemoProduct[] | null = null;

export async function getDemoProducts(gameId?: string): Promise<DemoProduct[]> {
  if (!cachedProducts) {
    const sandbox = new SandboxSupplier();
    const list = await sandbox.getProducts();
    cachedProducts = list.map((p) => ({
      id: `demo-prod-${p.sku}`,
      game_id: gameSlugToId.get(p.brand) || "",
      sku: p.sku.toUpperCase(),
      name: p.name,
      description: p.description,
      base_price: p.price,
      selling_price: Math.ceil(p.price * 1.1),
      margin_percent: 10,
      category: p.category,
      is_active: true,
      supplier_product_code: p.sku,
    }));
  }
  return gameId
    ? cachedProducts.filter((p) => p.game_id === gameId)
    : cachedProducts;
}

// In-memory store for demo orders when Supabase is not configured
export interface DemoOrderRecord {
  id: string;
  invoice_number: string;
  game_id: string;
  product_id: string;
  user_identifier: Record<string, string>;
  nickname: string;
  payment_method: string;
  payment_provider: string;
  supplier_provider: string;
  base_price: number;
  selling_price: number;
  admin_fee: number;
  total_price: number;
  status: string;
  payment_ref: string;
  supplier_ref: string;
  supplier_sn: string;
  paid_at: string | null;
  completed_at: string | null;
  expired_at: string;
  created_at: string;
  games: { name: string; slug: string; image_url: string } | null;
  products: { name: string; description: string; supplier_product_code: string } | null;
}

const globalForDemo = globalThis as unknown as {
  demoOrders?: Map<string, DemoOrderRecord>;
  demoStoreSettings?: {
    store_name: string;
    tagline: string;
    logo_url: string;
    banner_url: string;
    whatsapp_cs: string;
    default_margin_percent: number;
    meta_description: string;
  };
  demoApiIntegrations?: {
    id: string;
    provider_type: string;
    provider_name: string;
    api_key: string;
    secret_key: string;
    merchant_code: string;
    webhook_secret: string;
    is_active: boolean;
    is_sandbox: boolean;
  }[];
  demoProductsCache?: DemoProduct[];
};

export const demoOrdersStore: Map<string, DemoOrderRecord> =
  globalForDemo.demoOrders || new Map<string, DemoOrderRecord>();

if (!globalForDemo.demoOrders) {
  // Seed 2 realistic demo orders so Admin Dashboard looks ready immediately
  demoOrdersStore.set("INV261201DEMO01", {
    id: "demo-order-1",
    invoice_number: "INV261201DEMO01",
    game_id: "a1b2c3d4-0001-4000-8000-000000000001",
    product_id: "demo-prod-ml-86-dm",
    user_identifier: { user_id: "12345678", zone_id: "2024" },
    nickname: "MLBB_Player_1234",
    payment_method: "QRIS",
    payment_provider: "sandbox",
    supplier_provider: "sandbox",
    base_price: 18000,
    selling_price: 19800,
    admin_fee: 139,
    total_price: 19939,
    status: "success",
    payment_ref: "SANDBOX-INV261201DEMO01",
    supplier_ref: "INV261201DEMO01",
    supplier_sn: "SBX1796098001MLBB",
    paid_at: new Date(Date.now() - 3600_000).toISOString(),
    completed_at: new Date(Date.now() - 3590_000).toISOString(),
    expired_at: new Date(Date.now() + 82800_000).toISOString(),
    created_at: new Date(Date.now() - 3650_000).toISOString(),
    games: {
      name: "Mobile Legends: Bang Bang",
      slug: "mobile-legends",
      image_url: "/images/games/mobile-legends.svg",
    },
    products: {
      name: "86 Diamonds",
      description: "86 Diamonds Mobile Legends",
      supplier_product_code: "ml-86-dm",
    },
  });

  demoOrdersStore.set("INV261201DEMO02", {
    id: "demo-order-2",
    invoice_number: "INV261201DEMO02",
    game_id: "a1b2c3d4-0006-4000-8000-000000000006",
    product_id: "demo-prod-rbx-400",
    user_identifier: { user_id: "KyoutaPlayer99" },
    nickname: "Robloxian_Kyou",
    payment_method: "DANA",
    payment_provider: "sandbox",
    supplier_provider: "sandbox",
    base_price: 72000,
    selling_price: 79200,
    admin_fee: 1584,
    total_price: 80784,
    status: "pending",
    payment_ref: "SANDBOX-INV261201DEMO02",
    supplier_ref: "",
    supplier_sn: "",
    paid_at: null,
    completed_at: null,
    expired_at: new Date(Date.now() + 82800_000).toISOString(),
    created_at: new Date(Date.now() - 600_000).toISOString(),
    games: {
      name: "Roblox",
      slug: "roblox",
      image_url: "/images/games/roblox.svg",
    },
    products: {
      name: "400 Robux",
      description: "400 Robux Official",
      supplier_product_code: "rbx-400",
    },
  });

  globalForDemo.demoOrders = demoOrdersStore;
}

export const demoStoreSettings =
  globalForDemo.demoStoreSettings || {
    store_name: "KyoutaStore",
    tagline: "Top-up game cepat, aman & terpercaya 24/7",
    logo_url: "/images/fox-icon.png",
    banner_url: "",
    whatsapp_cs: "6281234567890",
    default_margin_percent: 10,
    meta_description:
      "KyoutaStore — Toko top-up game terpercaya dengan harga terjangkau dan proses instan.",
  };

if (!globalForDemo.demoStoreSettings) {
  globalForDemo.demoStoreSettings = demoStoreSettings;
}

export const demoApiIntegrations =
  globalForDemo.demoApiIntegrations || [
    {
      id: "demo-sup-sandbox",
      provider_type: "supplier",
      provider_name: "sandbox",
      api_key: "sandbox-api-key",
      secret_key: "sandbox-secret-key",
      merchant_code: "",
      webhook_secret: "",
      is_active: true,
      is_sandbox: true,
    },
    {
      id: "demo-sup-digiflazz",
      provider_type: "supplier",
      provider_name: "digiflazz",
      api_key: "",
      secret_key: "",
      merchant_code: "",
      webhook_secret: "",
      is_active: false,
      is_sandbox: true,
    },
    {
      id: "demo-sup-vip",
      provider_type: "supplier",
      provider_name: "vip_reseller",
      api_key: "",
      secret_key: "",
      merchant_code: "",
      webhook_secret: "",
      is_active: false,
      is_sandbox: true,
    },
    {
      id: "demo-pay-sandbox",
      provider_type: "payment",
      provider_name: "sandbox",
      api_key: "sandbox-api-key",
      secret_key: "sandbox-secret-key",
      merchant_code: "SBX001",
      webhook_secret: "sandbox-webhook-secret",
      is_active: true,
      is_sandbox: true,
    },
    {
      id: "demo-pay-tripay",
      provider_type: "payment",
      provider_name: "tripay",
      api_key: "",
      secret_key: "",
      merchant_code: "",
      webhook_secret: "",
      is_active: false,
      is_sandbox: true,
    },
    {
      id: "demo-pay-duitku",
      provider_type: "payment",
      provider_name: "duitku",
      api_key: "",
      secret_key: "",
      merchant_code: "",
      webhook_secret: "",
      is_active: false,
      is_sandbox: true,
    },
    {
      id: "demo-pay-midtrans",
      provider_type: "payment",
      provider_name: "midtrans",
      api_key: "",
      secret_key: "",
      merchant_code: "",
      webhook_secret: "",
      is_active: false,
      is_sandbox: true,
    },
  ];

if (!globalForDemo.demoApiIntegrations) {
  globalForDemo.demoApiIntegrations = demoApiIntegrations;
}
