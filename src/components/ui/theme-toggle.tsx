"use client";

import { useTheme } from "@/components/theme-provider";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === "dark" ? "Aktifkan Mode Terang" : "Aktifkan Mode Hangat"}
      title={theme === "dark" ? "Autumn Light" : "Autumn Evening"}
      className={`inline-flex items-center justify-center w-9 h-9 rounded-xl border border-orange-200 dark:border-autumn-700 bg-white dark:bg-autumn-850 text-stone-700 dark:text-amber-300 hover:bg-orange-50 dark:hover:bg-autumn-800 hover:border-brand-400 transition-all shadow-sm ${className}`}
    >
      {theme === "dark" ? (
        <Sun className="h-4 w-4" />
      ) : (
        <Moon className="h-4 w-4 text-brand-600" />
      )}
    </button>
  );
}
