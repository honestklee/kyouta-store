"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import {
  LayoutDashboard,
  Settings,
  Plug,
  Package,
  ClipboardList,
  LogOut,
  Menu,
  X,
  Gamepad2,
  ExternalLink,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/settings", label: "Pengaturan Toko", icon: Settings },
  { href: "/admin/api-connections", label: "Koneksi API", icon: Plug },
  { href: "/admin/products", label: "Katalog Produk", icon: Package },
  { href: "/admin/transactions", label: "Riwayat Transaksi", icon: ClipboardList },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [openMobile, setOpenMobile] = useState(false);

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/auth/login");
    router.refresh();
  };

  return (
    <>
      {/* Mobile Header Bar */}
      <div className="lg:hidden fixed top-0 inset-x-0 z-30 h-14 bg-white/90 dark:bg-autumn-950/90 backdrop-blur-md border-b border-orange-200 dark:border-autumn-800 px-4 flex items-center justify-between">
        <Link href="/admin" className="flex items-center gap-2">
          <img src="/images/fox-icon.png" alt="Admin" className="w-8 h-8 object-contain" />
          <span className="font-pixel text-sm font-bold text-stone-900 dark:text-white">
            Admin Panel
          </span>
        </Link>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            onClick={() => setOpenMobile(!openMobile)}
            className="p-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl"
            aria-label="Toggle Sidebar"
          >
            {openMobile ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-white dark:bg-autumn-900 border-r border-orange-200 dark:border-autumn-800 flex flex-col transition-transform duration-200 ${
          openMobile ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Brand */}
        <div className="p-5 border-b border-orange-100 dark:border-autumn-800 flex items-center justify-between">
          <Link href="/admin" className="flex items-center gap-2.5">
            <img src="/images/fox-icon.png" alt="KyoutaStore" className="w-9 h-9 object-contain" />
            <div>
              <p className="font-pixel text-xs font-bold text-stone-900 dark:text-white leading-none">
                KyoutaStore
              </p>
              <p className="font-pixel text-[9px] text-brand-600 dark:text-brand-400 mt-1">
                ADMIN PANEL
              </p>
            </div>
          </Link>
          <div className="hidden lg:block">
            <ThemeToggle />
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpenMobile(false)}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-body text-sm font-medium transition-all ${
                  isActive
                    ? "bg-orange-50 dark:bg-brand-500/20 text-brand-700 dark:text-brand-300 font-semibold"
                    : "text-stone-600 dark:text-orange-100/80 hover:bg-orange-50/70 dark:hover:bg-autumn-800 hover:text-stone-900 dark:hover:text-white"
                }`}
              >
                <item.icon
                  className={`h-4 w-4 flex-shrink-0 ${
                    isActive
                      ? "text-brand-600 dark:text-brand-400"
                      : "text-slate-400 dark:text-slate-500"
                  }`}
                />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer Actions */}
        <div className="p-3 border-t border-slate-100 dark:border-slate-800 space-y-1">
          <Link
            href="/"
            className="flex items-center justify-between px-3.5 py-2.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white rounded-xl transition-colors"
          >
            <span>Lihat Toko</span>
            <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
          </Link>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2.5 w-full px-3.5 py-2.5 text-sm font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-xl transition-colors"
          >
            <LogOut className="h-4 w-4" />
            <span>Keluar</span>
          </button>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {openMobile && (
        <div
          className="lg:hidden fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-30"
          onClick={() => setOpenMobile(false)}
        />
      )}
    </>
  );
}
