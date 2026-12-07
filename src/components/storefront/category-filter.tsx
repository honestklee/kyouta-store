"use client";

import { GAME_CATEGORIES } from "@/lib/constants";
import { Flame, Smartphone, Monitor, Ticket, LayoutGrid } from "lucide-react";

interface CategoryFilterProps {
  activeCategory: string;
  onSelect: (cat: string) => void;
  counts?: Record<string, number>;
}

const categoryIcons: Record<string, React.ReactNode> = {
  popular: <Flame className="h-3.5 w-3.5" />,
  mobile: <Smartphone className="h-3.5 w-3.5" />,
  pc: <Monitor className="h-3.5 w-3.5" />,
  voucher: <Ticket className="h-3.5 w-3.5" />,
};

const tabs = [
  { id: "all", label: "Semua Game", icon: <LayoutGrid className="h-3.5 w-3.5" /> },
  ...GAME_CATEGORIES.map((cat) => ({
    id: cat.id,
    label: cat.label,
    icon: categoryIcons[cat.id],
  })),
];

export default function CategoryFilter({
  activeCategory,
  onSelect,
  counts,
}: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-2.5">
      {tabs.map((tab) => {
        const active = activeCategory === tab.id;
        const count = counts?.[tab.id];

        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onSelect(tab.id)}
            className={`group relative inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl font-pixel text-[9px] uppercase tracking-wide whitespace-nowrap border transition-all duration-200 active:translate-y-0.5 ${
              active
                ? "bg-gradient-to-b from-amber-300 via-amber-400 to-orange-500 text-stone-950 border-amber-200 shadow-[0_4px_0_#7C2D12,0_8px_20px_rgba(245,158,11,0.35)] -translate-y-0.5"
                : "bg-[#1C120C]/80 backdrop-blur-sm text-orange-100/80 border-[#6B472E]/70 hover:border-amber-400/80 hover:text-amber-200 hover:bg-[#281910]/90 hover:-translate-y-0.5 shadow-[0_3px_0_#100906]"
            }`}
          >
            <span
              className={`transition-transform duration-200 group-hover:scale-110 ${
                active ? "text-stone-950" : "text-amber-400/85 group-hover:text-amber-300"
              }`}
            >
              {tab.icon}
            </span>
            <span>{tab.label}</span>
            {typeof count === "number" && (
              <span
                className={`px-1.5 py-0.5 rounded-md text-[8px] leading-none font-bold transition-colors ${
                  active
                    ? "bg-stone-950/15 text-stone-950"
                    : "bg-[#2C1C12] text-amber-300/85 group-hover:bg-amber-500/20 group-hover:text-amber-200"
                }`}
              >
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
