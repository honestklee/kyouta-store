"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, Zap, ShieldCheck, Gamepad2 } from "lucide-react";
import AutumnPixelScene from "./autumn-pixel-scene";

interface HeroBannerProps {
  bannerText?: string;
  searchQuery?: string;
  onSearchChange?: (val: string) => void;
}

export default function HeroBanner({
  bannerText,
  searchQuery = "",
  onSearchChange,
}: HeroBannerProps) {
  const scrollToGames = (e?: React.FormEvent) => {
    e?.preventDefault();
    document.getElementById("game-section")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-x-clip transition-colors">
      {/* Soft pixel clouds in the sky only — forest sits on the ground strip */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-48 overflow-hidden z-0" aria-hidden="true">
        <svg
          className="hidden sm:block absolute top-14 left-8 w-28 h-14 text-white/90 dark:text-autumn-800/60"
          viewBox="0 0 64 32"
          shapeRendering="crispEdges"
        >
          <rect x="16" y="8" width="32" height="16" fill="currentColor" />
          <rect x="8" y="14" width="48" height="12" fill="currentColor" />
          <rect x="24" y="4" width="16" height="8" fill="currentColor" />
        </svg>
        <svg
          className="hidden sm:block absolute top-24 right-10 w-24 h-12 text-white/90 dark:text-autumn-800/60"
          viewBox="0 0 64 32"
          shapeRendering="crispEdges"
        >
          <rect x="14" y="8" width="36" height="14" fill="currentColor" />
          <rect x="6" y="14" width="52" height="10" fill="currentColor" />
          <rect x="22" y="4" width="18" height="8" fill="currentColor" />
        </svg>
      </div>

      {/* === FOREGROUND HERO CONTENT === */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-4 md:pt-14 md:pb-6 text-center">
        {/* Decorative Autumn Sparkles */}
        <span className="pointer-events-none hidden md:block absolute top-28 left-[22%] font-pixel text-sm text-orange-500 animate-pulse">
          ✦
        </span>
        <span className="pointer-events-none hidden md:block absolute top-24 right-[22%] font-pixel text-sm text-amber-500 animate-pulse">
          ✦
        </span>

        {/* Big Bold Pixel Headline */}
        <h1 className="font-pixel text-3xl sm:text-5xl md:text-[54px] text-stone-900 dark:text-white tracking-tight leading-[1.12] max-w-3xl mx-auto">
          Top-up cepat.
          <br />
          <span className="text-brand-600 dark:text-brand-400">Main puas.</span>
        </h1>

        <p className="font-body text-sm sm:text-base text-stone-600 dark:text-orange-100/80 max-w-lg mx-auto mt-4 leading-relaxed">
          {bannerText ||
            "Platform top-up game instan, resmi, dan aman 24 jam. Diamond MLBB, PUBG, Free Fire, Robux, hingga Voucher Game."}
        </p>

        {/* Center Mascot Only (Clean, Trees are in the background!) */}
        <div className="relative mt-6 mb-5 flex flex-col items-center justify-center">
          <div className="relative animate-float-slow">
            <div className="hidden sm:flex items-center gap-1 px-2.5 py-1 bg-white dark:bg-autumn-850 border-2 border-stone-900 dark:border-orange-300 rounded-xl shadow-sm absolute -top-2 -right-24">
              <span className="font-pixel text-[9px] text-brand-600 dark:text-brand-400">
                ⚡ INSTAN!
              </span>
            </div>
            <img
              src="/images/fox-icon.png"
              alt="KyoutaStore Fox Mascot"
              className="w-24 h-24 sm:w-28 sm:h-28 object-contain drop-shadow-[0_10px_14px_rgba(234,88,12,0.22)]"
            />
          </div>
          <div className="w-16 h-2 bg-orange-300/60 dark:bg-orange-500/30 rounded-full mt-1 blur-[1px]" />
        </div>

        {/* Search Bar Pill */}
        <form
          onSubmit={scrollToGames}
          className="relative z-20 max-w-xl mx-auto flex items-center gap-2 p-1.5 pl-4 bg-white dark:bg-autumn-850 border-2 border-brand-400 dark:border-brand-500/70 rounded-full shadow-soft-md focus-within:ring-4 focus-within:ring-brand-500/20 transition-all"
        >
          <Sparkles className="h-4 w-4 text-brand-500 flex-shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange?.(e.target.value)}
            placeholder="Cari game favoritmu (Mobile Legends, PUBG, Roblox)..."
            className="flex-1 bg-transparent text-sm text-stone-900 dark:text-orange-50 placeholder:text-stone-400 dark:placeholder:text-orange-200/50 focus:outline-none py-1.5"
          />
          <button
            type="submit"
            aria-label="Cari Game"
            className="w-10 h-9 rounded-full bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-600 hover:to-brand-700 text-white flex items-center justify-center shadow-sm transition-all flex-shrink-0"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </div>

      {/* === PIXEL FOREST + INTERACTIVE FOX + GROUND + FEATURE CARDS === */}
      <div className="relative mt-2">
        <AutumnPixelScene />

        {/* Autumn Orange Feature Band */}
        <div className="bg-gradient-to-b from-brand-500 to-brand-600 dark:from-brand-700 dark:to-brand-800 pb-10 pt-2 px-4 sm:px-6 relative z-10">
          <div className="max-w-6xl mx-auto">
            <p className="text-center font-pixel text-[10px] uppercase tracking-[0.2em] text-orange-100 mb-5">
              BUILT FOR GAMERS • PROSES OTOMATIS 24/7
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Feature Card 1 */}
              <Link
                href="/#game-section"
                className="bg-white/95 dark:bg-autumn-900/95 rounded-2xl p-5 flex items-start gap-4 shadow-soft hover:-translate-y-1 transition-all border border-orange-200/80 dark:border-autumn-700"
              >
                <div className="w-11 h-11 rounded-xl bg-amber-100 dark:bg-amber-500/20 flex items-center justify-center flex-shrink-0">
                  <Zap className="h-5 w-5 text-amber-600 dark:text-amber-300" />
                </div>
                <div className="text-left">
                  <h3 className="font-display text-sm font-bold text-stone-900 dark:text-white">
                    Proses Kilat 1-5 Detik
                  </h3>
                  <p className="text-xs text-stone-500 dark:text-orange-100/70 mt-1 leading-relaxed">
                    Diamond, UC, & Robux langsung masuk ke akun tanpa antri.
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 dark:text-brand-400 mt-2">
                    Pilih Game <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>

              {/* Feature Card 2 */}
              <Link
                href="/track"
                className="bg-white/95 dark:bg-autumn-900/95 rounded-2xl p-5 flex items-start gap-4 shadow-soft hover:-translate-y-1 transition-all border border-orange-200/80 dark:border-autumn-700"
              >
                <div className="w-11 h-11 rounded-xl bg-emerald-100 dark:bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                  <ShieldCheck className="h-5 w-5 text-emerald-600 dark:text-emerald-300" />
                </div>
                <div className="text-left">
                  <h3 className="font-display text-sm font-bold text-stone-900 dark:text-white">
                    100% Legal & Terlacak
                  </h3>
                  <p className="text-xs text-stone-500 dark:text-orange-100/70 mt-1 leading-relaxed">
                    Pantau status transaksi Anda secara real-time kapan saja.
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 dark:text-brand-400 mt-2">
                    Lacak Pesanan <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>

              {/* Feature Card 3 */}
              <Link
                href="/#game-section"
                className="bg-white/95 dark:bg-autumn-900/95 rounded-2xl p-5 flex items-start gap-4 shadow-soft hover:-translate-y-1 transition-all border border-orange-200/80 dark:border-autumn-700"
              >
                <div className="w-11 h-11 rounded-xl bg-orange-100 dark:bg-brand-500/20 flex items-center justify-center flex-shrink-0">
                  <Gamepad2 className="h-5 w-5 text-brand-600 dark:text-brand-400" />
                </div>
                <div className="text-left">
                  <h3 className="font-display text-sm font-bold text-stone-900 dark:text-white">
                    15+ Game & Voucher
                  </h3>
                  <p className="text-xs text-stone-500 dark:text-orange-100/70 mt-1 leading-relaxed">
                    Pembayaran lengkap via QRIS, E-Wallet, dan Virtual Account.
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 dark:text-brand-400 mt-2">
                    Lihat Katalog <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
