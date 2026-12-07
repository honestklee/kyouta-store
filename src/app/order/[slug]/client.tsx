"use client";

import Link from "next/link";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import OrderForm from "@/components/storefront/order-form";
import AutumnLeaves from "@/components/storefront/autumn-leaves";
import { getGameImageUrl } from "@/lib/game-art";
import { ChevronRight, Zap, ShieldCheck, Headphones, HelpCircle } from "lucide-react";

interface RequiredField {
  field_name: string;
  label: string;
  placeholder: string;
  type: string;
}

interface Game {
  id: string;
  name: string;
  slug: string;
  category: string;
  image_url: string;
  description: string;
  required_fields: RequiredField[];
}

interface Product {
  id: string;
  name: string;
  selling_price: number;
  base_price: number;
  description: string;
  category: string;
}

export default function OrderPageClient({
  game,
  products,
}: {
  game: Game;
  products: Product[];
}) {
  const imageSrc = getGameImageUrl(game.slug, game.image_url);

  return (
    <div className="min-h-screen flex flex-col bg-surface-50 dark:bg-autumn-950 transition-colors relative">
      <AutumnLeaves />
      <Navbar />

      <main className="relative z-10 flex-1 max-w-6xl mx-auto px-4 sm:px-6 py-8 w-full">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs font-medium text-stone-500 dark:text-orange-200/70 mb-5">
          <Link href="/" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
            Beranda
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-stone-900 dark:text-white font-semibold">{game.name}</span>
        </nav>

        {/* Rich Autumn Game Banner */}
        <div className="terra-panel relative overflow-hidden p-5 sm:p-7 mb-7 bg-gradient-to-r from-white via-orange-50/50 to-amber-50/70 dark:from-autumn-900 dark:via-autumn-900 dark:to-autumn-850">
          {/* Decorative Autumn Pixel Trees inside banner right */}
          <svg
            className="hidden md:block pointer-events-none absolute right-2 bottom-0 w-44 h-28 opacity-25 dark:opacity-30"
            viewBox="0 0 160 100"
            shapeRendering="crispEdges"
            aria-hidden="true"
          >
            <rect x="44" y="60" width="8" height="40" fill="#78350F" />
            <rect x="30" y="34" width="36" height="30" fill="#EA580C" />
            <rect x="36" y="26" width="24" height="10" fill="#F97316" />
            <rect x="104" y="54" width="10" height="46" fill="#78350F" />
            <rect x="86" y="24" width="46" height="36" fill="#DC2626" />
            <rect x="94" y="16" width="30" height="12" fill="#F59E0B" />
          </svg>

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="w-full sm:w-44 aspect-[5/3] rounded-xl overflow-hidden border-2 border-orange-300/80 dark:border-autumn-700 shadow-soft flex-shrink-0 bg-autumn-900">
              <img
                src={imageSrc}
                alt={game.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="inline-flex items-center gap-1 font-pixel text-[9px] uppercase text-brand-700 dark:text-orange-200 bg-orange-100 dark:bg-brand-500/20 border border-orange-300/70 dark:border-brand-400/40 px-2.5 py-0.5 rounded-full">
                  <Zap className="h-3 w-3 text-amber-500" /> Proses 1-5 Detik
                </span>
                <span className="inline-flex items-center gap-1 font-pixel text-[9px] uppercase text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-500/20 border border-emerald-300/70 dark:border-emerald-400/40 px-2.5 py-0.5 rounded-full">
                  <ShieldCheck className="h-3 w-3" /> Resmi & Legal
                </span>
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white">
                {game.name}
              </h1>
              <p className="font-body text-sm text-stone-600 dark:text-orange-100/80 mt-1 max-w-2xl">
                {game.description}
              </p>
            </div>
          </div>
        </div>

        {/* 2-Column Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT SIDEBAR: Guide & Mascot Card */}
          <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
            <div className="terra-panel p-5 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-orange-100 dark:border-autumn-800">
                <img
                  src="/images/fox-icon.png"
                  alt="KyoutaStore Guide"
                  className="w-10 h-10 object-contain"
                />
                <div>
                  <p className="font-pixel text-[10px] uppercase text-brand-600 dark:text-brand-400">
                    PANDUAN CEPAT
                  </p>
                  <h2 className="font-display text-sm font-bold text-stone-900 dark:text-white">
                    Cara Top-Up {game.name}
                  </h2>
                </div>
              </div>

              <ol className="space-y-3 text-xs text-stone-600 dark:text-orange-100/80">
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-orange-100 dark:bg-brand-500/20 text-brand-700 dark:text-brand-300 font-bold flex items-center justify-center flex-shrink-0 text-[11px]">
                    1
                  </span>
                  <span>Masukkan Data Akun / ID game Anda lalu klik Cek Nickname.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-orange-100 dark:bg-brand-500/20 text-brand-700 dark:text-brand-300 font-bold flex items-center justify-center flex-shrink-0 text-[11px]">
                    2
                  </span>
                  <span>Pilih nominal item / diamond yang Anda inginkan.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-orange-100 dark:bg-brand-500/20 text-brand-700 dark:text-brand-300 font-bold flex items-center justify-center flex-shrink-0 text-[11px]">
                    3
                  </span>
                  <span>Pilih metode bayar & selesaikan pembayaran. Item masuk otomatis!</span>
                </li>
              </ol>

              <div className="pt-3 border-t border-orange-100 dark:border-autumn-800 flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 text-stone-500 dark:text-orange-200/70">
                  <Headphones className="h-3.5 w-3.5 text-brand-500" />
                  Butuh Bantuan?
                </span>
                <Link
                  href="/track"
                  className="inline-flex items-center gap-1 font-semibold text-brand-600 dark:text-brand-400 hover:underline"
                >
                  <HelpCircle className="h-3.5 w-3.5" />
                  Lacak Order
                </Link>
              </div>
            </div>
          </div>

          {/* RIGHT MAIN: Order Form */}
          <div className="lg:col-span-8">
            <OrderForm game={game} products={products} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
