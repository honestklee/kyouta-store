"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, MessageCircle, Package, ArrowRight, ShieldCheck } from "lucide-react";
import { ThemeToggle } from "@/components/ui/theme-toggle";

interface NavbarProps {
  storeName?: string;
  whatsappCs?: string;
  searchQuery?: string;
  onSearchChange?: (val: string) => void;
}

export default function Navbar({
  storeName = "KyoutaStore",
  whatsappCs,
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-surface-50/90 dark:bg-autumn-950/90 backdrop-blur-md border-b border-orange-200/70 dark:border-autumn-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Brand Logo with Pixel Fox Symbol */}
          <Link href="/" className="flex items-center gap-2.5 flex-shrink-0 group">
            <img
              src="/images/fox-icon.png"
              alt={storeName}
              className="w-9 h-9 object-contain group-hover:scale-110 transition-transform duration-200"
            />
            <span className="font-pixel text-base font-bold text-stone-900 dark:text-white tracking-tight">
              {storeName}
            </span>
          </Link>

          {/* Center Nav Links - Clean Minimalist like Pixo reference */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600 dark:text-orange-100/80">
            <Link
              href="/#game-section"
              className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
            >
              Katalog Game
            </Link>
            <Link
              href="/track"
              className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
            >
              Lacak Pesanan
            </Link>
            {whatsappCs && (
              <a
                href={`https://wa.me/${whatsappCs}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
              >
                Bantuan CS
              </a>
            )}
          </nav>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-2.5 flex-shrink-0">
            <ThemeToggle />
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-stone-700 dark:text-orange-100 bg-white dark:bg-autumn-850 border border-orange-200 dark:border-autumn-700 rounded-xl hover:bg-orange-50 dark:hover:bg-autumn-800 transition-all"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-brand-500" />
              Admin
            </Link>
            <Link
              href="/#game-section"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-600 hover:to-brand-700 rounded-xl shadow-soft hover:shadow-glow-autumn transition-all"
            >
              Mulai Top-Up
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Mobile Actions */}
          <div className="flex md:hidden items-center gap-2">
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-stone-700 dark:text-orange-100 border border-orange-200 dark:border-autumn-700 bg-white dark:bg-autumn-850 rounded-xl"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 pt-3 space-y-2 border-t border-orange-100 dark:border-autumn-800 animate-fade-up">
            <Link
              href="/#game-section"
              className="block px-3 py-2 text-sm font-semibold text-stone-800 dark:text-orange-100 hover:bg-orange-50 dark:hover:bg-autumn-800 rounded-xl"
              onClick={() => setIsOpen(false)}
            >
              Katalog Game
            </Link>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <Link
                href="/track"
                className="flex items-center justify-center gap-2 px-3 py-2.5 text-sm font-semibold text-stone-800 dark:text-orange-100 bg-white dark:bg-autumn-850 border border-orange-200 dark:border-autumn-700 rounded-xl"
                onClick={() => setIsOpen(false)}
              >
                <Package className="h-4 w-4 text-brand-500" />
                Lacak
              </Link>
              <Link
                href="/admin"
                className="flex items-center justify-center gap-2 px-3 py-2.5 text-sm font-semibold text-stone-800 dark:text-orange-100 bg-white dark:bg-autumn-850 border border-orange-200 dark:border-autumn-700 rounded-xl"
                onClick={() => setIsOpen(false)}
              >
                <ShieldCheck className="h-4 w-4 text-brand-500" />
                Admin
              </Link>
            </div>
            {whatsappCs && (
              <a
                href={`https://wa.me/${whatsappCs}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-3 py-2.5 text-sm font-semibold text-white bg-emerald-500 rounded-xl"
              >
                <MessageCircle className="h-4 w-4" />
                Bantuan CS
              </a>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
