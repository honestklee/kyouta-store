export const DEFAULT_STORE_SETTINGS = {
  store_name: "KyoutaStore",
  tagline: "Top Up Game Instan, Aman & Terpercaya",
  logo_url: "",
  banner_url: "",
  whatsapp_cs: "628123456789",
  default_margin_percent: 10,
  meta_description:
    "Top up game online murah, cepat, dan terpercaya. Mobile Legends, Free Fire, Genshin Impact, dan lainnya.",
};

export const GAME_CATEGORIES = [
  { id: "popular", label: "Populer" },
  { id: "mobile", label: "Mobile Games" },
  { id: "pc", label: "PC Games" },
  { id: "voucher", label: "Voucher" },
] as const;

export const ORDER_STATUS_STEPS = [
  { key: "pending", label: "Menunggu Bayar", shortLabel: "Bayar" },
  { key: "paid", label: "Pembayaran Diterima", shortLabel: "Dibayar" },
  { key: "processing", label: "Diproses Sistem", shortLabel: "Proses" },
  { key: "success", label: "Top-Up Berhasil", shortLabel: "Selesai" },
] as const;

export const PAYMENT_METHODS = [
  {
    group: "QRIS (Instan)",
    description: "Scan via GoPay, OVO, DANA, ShopeePay, atau Mobile Banking",
    methods: [
      { code: "QRIS", name: "QRIS (Semua Aplikasi)", fee_flat: 0, fee_percent: 0.7 },
    ],
  },
  {
    group: "E-Wallet",
    description: "Bayar langsung menggunakan dompet digital",
    methods: [
      { code: "OVO", name: "OVO", fee_flat: 0, fee_percent: 2 },
      { code: "DANA", name: "DANA", fee_flat: 0, fee_percent: 2 },
      { code: "SHOPEEPAY", name: "ShopeePay", fee_flat: 0, fee_percent: 2 },
      { code: "GOPAY", name: "GoPay", fee_flat: 0, fee_percent: 2 },
    ],
  },
  {
    group: "Virtual Account",
    description: "Transfer otomatis tanpa perlu konfirmasi manual",
    methods: [
      { code: "VA_BCA", name: "BCA Virtual Account", fee_flat: 4000, fee_percent: 0 },
      { code: "VA_BNI", name: "BNI Virtual Account", fee_flat: 4000, fee_percent: 0 },
      { code: "VA_BRI", name: "BRI Virtual Account", fee_flat: 4000, fee_percent: 0 },
      { code: "VA_MANDIRI", name: "Mandiri Virtual Account", fee_flat: 4000, fee_percent: 0 },
    ],
  },
] as const;

export const SUPPLIER_PROVIDERS = ["sandbox", "digiflazz", "vip_reseller"] as const;
export const PAYMENT_PROVIDERS = ["sandbox", "tripay", "duitku", "midtrans"] as const;

export type SupplierProvider = (typeof SUPPLIER_PROVIDERS)[number];
export type PaymentProvider = (typeof PAYMENT_PROVIDERS)[number];
