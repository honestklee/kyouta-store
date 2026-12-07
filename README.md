# 🌸❄️ KyoutaStore — White-Label Gaming Top-Up Store

> **Turnkey Boilerplate** — Web toko top-up game siap jual. Pembeli web cukup login Dashboard Admin, ubah nama/logo toko, tempel API Key, tekan Sync Produk, dan toko langsung berjalan.

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-3ecf8e)

---

## ✨ Fitur Utama

### 🎮 Storefront (Halaman Publik)
- **Homepage** — Katalog game dengan filter kategori, pencarian real-time, dan hero banner promo bergaya JRPG
- **Halaman Order** — Form input User ID dinamis, cek nickname, pilih nominal, pilih metode pembayaran (QRIS, E-Wallet, VA)
- **Invoice & Pembayaran** — Halaman invoice dengan kode bayar, countdown timer, dan tombol "Simulasi Bayar" (mode Sandbox)
- **Lacak Pesanan** — Cek status order dengan progress bar bergaya RPG

### ⚙️ Dashboard Admin (`/admin`)
- **Pengaturan Toko (White-Label)** — Ubah nama, tagline, logo, banner, WhatsApp CS, margin profit
- **Koneksi API (Plug & Play)** — Form API Key untuk supplier & payment gateway dengan switch aktif/sandbox
- **Katalog & Sync Produk** — Tombol "Sync Produk dari Supplier" untuk menarik harga otomatis, edit margin per item
- **Riwayat Transaksi** — Tabel order dengan filter status, pagination, dan tombol resend order

### 🔌 Adapter Pattern (Modular)
| Supplier | Payment Gateway |
|----------|----------------|
| ✅ Sandbox Simulator | ✅ Sandbox Auto-Pay |
| ✅ Digiflazz | ✅ Tripay |
| ✅ VIP Reseller | ✅ Duitku |
| | ✅ Midtrans |

### 🎨 Tema Visual
- **Snowflake + Japanese + Pixel** — Estetika retro game Jepang cerah dengan ornamen salju pixel
- Palet warna: Sakura Pink, Sky Blue, Warm Gold, Mint Green di atas Snow White
- Font pixel (Silkscreen) + font modern (Plus Jakarta Sans)
- Animasi salju pixel, label bilingual Jepang-Indonesia, hard shadow retro

---

## 🚀 Panduan Deploy (Gratis!)

### Prasyarat
- Akun [Vercel](https://vercel.com) (gratis)
- Akun [Supabase](https://supabase.com) (gratis)
- Node.js 18+ dan npm

### Langkah 1: Siapkan Supabase

1. Buat project baru di [Supabase Dashboard](https://app.supabase.com)
2. Buka **SQL Editor** → klik **New Query**
3. Salin-tempel isi file `supabase/migrations/001_init.sql` lalu klik **Run**
4. Buka **Authentication** → **Users** → klik **Add User** → masukkan email & password untuk akun admin
5. Catat informasi berikut dari **Settings** → **API**:
   - `Project URL` → untuk `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public key` → untuk `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role secret key` → untuk `SUPABASE_SERVICE_ROLE_KEY`

### Langkah 2: Deploy ke Vercel

1. Push repository ini ke GitHub
2. Buka [Vercel](https://vercel.com) → **Import Project** → pilih repository
3. Di halaman konfigurasi, masukkan **Environment Variables**:

   ```
   NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...
   SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOi...
   NEXT_PUBLIC_SITE_URL=https://namatoko.vercel.app
   ```

4. Klik **Deploy** — tunggu hingga selesai
5. Buka URL yang diberikan Vercel → web toko sudah live! 🎉

### Langkah 3: Setup Admin

1. Buka `https://namatoko.vercel.app/auth/login`
2. Login dengan email & password yang dibuat di Supabase
3. Buka **Pengaturan Toko** → ubah nama, logo, tagline
4. Buka **Koneksi API** → tempel API Key supplier & payment gateway
5. Tekan **Sync Produk dari Supplier** → katalog langsung terisi!

### Langkah 4: Hubungkan Webhook

1. Di Dashboard Admin → **Koneksi API**, salin **Webhook URL** yang ditampilkan
2. Tempelkan URL tersebut di pengaturan webhook payment gateway Anda:
   - **Tripay**: Dashboard → Merchant → Webhook URL
   - **Duitku**: Dashboard → Project → Callback URL
   - **Midtrans**: Dashboard → Settings → Payment → Notification URL

---

## 🧪 Mode Sandbox (Testing)

Web ini sudah dilengkapi **Sandbox Simulator** bawaan agar bisa langsung dites tanpa API Key asli:

1. Pastikan di Dashboard Admin, supplier dan payment gateway yang aktif adalah **Sandbox** (sudah default)
2. Buka halaman utama → pilih game → masukkan User ID bebas → pilih nominal
3. Pilih metode bayar → klik **Beli Sekarang**
4. Di halaman Invoice, tekan tombol **⚡ Simulasi Bayar Lunas**
5. Order langsung berubah status menjadi **Top-Up Berhasil** ✅

---

## 📁 Struktur Folder

```
src/
├── app/                          # Next.js App Router
│   ├── page.tsx                  # Homepage
│   ├── order/[slug]/             # Halaman order game
│   ├── invoice/[invoice_number]/ # Halaman invoice
│   ├── track/                    # Lacak pesanan
│   ├── auth/login/               # Login admin
│   ├── admin/                    # Dashboard admin
│   │   ├── settings/             # Pengaturan toko
│   │   ├── api-connections/      # Koneksi API
│   │   ├── products/             # Katalog produk
│   │   └── transactions/         # Riwayat transaksi
│   └── api/                      # API Routes
│       ├── games/                # List game
│       ├── products/[gameId]/    # List produk per game
│       ├── check-nickname/       # Cek nickname
│       ├── create-order/         # Buat order baru
│       ├── track/                # Lacak order
│       ├── webhook/payment/      # Webhook payment gateway
│       ├── webhook/simulate-pay/ # Simulasi bayar (sandbox)
│       └── admin/                # Admin API (protected)
├── components/                   # React components
│   ├── ui/                       # shadcn-style components
│   ├── layout/                   # Navbar, Footer, Snowfall
│   ├── storefront/               # Komponen halaman publik
│   └── admin/                    # Komponen dashboard admin
├── lib/                          # Utilities & Supabase clients
│   ├── supabase/                 # Client, Server, Admin
│   ├── utils.ts                  # Helper functions
│   └── constants.ts              # Konstanta aplikasi
└── modules/
    └── providers/                # Adapter pattern
        ├── suppliers/            # Sandbox, Digiflazz, VIP Reseller
        └── payments/             # Sandbox, Tripay, Duitku, Midtrans
```

---

## 🔒 Keamanan

- ✅ **Validasi Webhook Signature** — Setiap webhook diverifikasi signature-nya (HMAC/MD5/SHA512)
- ✅ **Idempotency Check** — `/api/webhook/payment` tidak memproses ulang order yang sudah dibayar
- ✅ **Server-Side Price Calculation** — Harga dihitung di server, bukan dari input client
- ✅ **Rate Limiting** — Endpoint cek nickname dibatasi 5 request/menit per IP
- ✅ **RLS (Row Level Security)** — Supabase RLS aktif di semua tabel
- ✅ **Middleware Auth** — Semua route `/admin` dilindungi Supabase Auth

---

## 🛠️ Development Lokal

```bash
# 1. Clone repository
git clone https://github.com/username/kyoutastore.git
cd kyoutastore

# 2. Install dependencies
npm install

# 3. Salin file environment
cp .env.example .env.local
# Edit .env.local dengan kredensial Supabase Anda

# 4. Jalankan migrasi database
# Salin isi supabase/migrations/001_init.sql ke SQL Editor Supabase

# 5. Jalankan development server
npm run dev

# 6. Buka http://localhost:3000
```

---

## 📄 Lisensi

Hak cipta dilindungi. Web ini dijual sebagai boilerplate siap pakai.

---

<p align="center">
  🌸❄️ Dibuat dengan ❤️ menggunakan Next.js, Supabase, dan Tailwind CSS ❄️🌸
</p>
# kyouta-store
