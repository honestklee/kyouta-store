import Link from "next/link";
import { ShieldCheck, Zap, Headphones } from "lucide-react";

export default function Footer({ storeName = "KyoutaStore" }: { storeName?: string }) {
  return (
    <footer className="bg-white/90 dark:bg-autumn-950 border-t border-orange-200/80 dark:border-autumn-800 mt-16 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="flex items-center gap-2.5">
              <img
                src="/images/fox-icon.png"
                alt={storeName}
                className="w-8 h-8 object-contain"
              />
              <span className="font-pixel text-base font-bold text-stone-900 dark:text-white">
                {storeName}
              </span>
            </div>
            <p className="text-xs text-stone-500 dark:text-orange-200/60 text-center md:text-left">
              Platform top-up game otomatis, cepat, dan terpercaya 24/7.
            </p>
          </div>

          {/* Trust Pillars */}
          <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-stone-600 dark:text-orange-200/80">
            <div className="flex items-center gap-1.5">
              <Zap className="h-4 w-4 text-amber-500" />
              <span>Proses Instan</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              <span>Pembayaran Aman</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Headphones className="h-4 w-4 text-brand-500" />
              <span>CS Responsif</span>
            </div>
          </div>

          {/* Links & Copyright */}
          <div className="flex flex-col items-center md:items-end gap-1.5">
            <div className="flex items-center gap-4 text-xs font-semibold text-stone-600 dark:text-orange-200/70">
              <Link href="/" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                Beranda
              </Link>
              <Link href="/track" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                Lacak Pesanan
              </Link>
              <Link href="/admin" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                Admin
              </Link>
            </div>
            <p className="text-xs text-stone-400 dark:text-orange-200/40">
              © {new Date().getFullYear()} {storeName}. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
