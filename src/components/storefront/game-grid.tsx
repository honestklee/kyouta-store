"use client";

import GameCard from "./game-card";
import { Sparkles, RotateCcw } from "lucide-react";

interface Game {
  id: string;
  name: string;
  slug: string;
  category: string;
  image_url: string;
  description: string;
  sort_order?: number;
}

interface GameGridProps {
  games: Game[];
  activeCategory: string;
  searchQuery?: string;
  onResetFilters?: () => void;
}

export const POPULAR_SLUGS = new Set([
  "mobile-legends",
  "free-fire",
  "pubg-mobile",
  "roblox",
  "genshin-impact",
  "valorant",
  "honor-of-kings",
]);

const CATEGORY_TITLES: Record<string, string> = {
  all: "SEMUA KOLEKSI GAME",
  popular: "PALING POPULER",
  mobile: "MOBILE GAMES",
  pc: "PC GAMES",
  voucher: "VOUCHER & GIFT CARD",
};

function BoardCornerOrnament({ position }: { position: "tl" | "tr" | "bl" | "br" }) {
  const posClass = {
    tl: "top-2 left-2",
    tr: "top-2 right-2 -scale-x-100",
    bl: "bottom-2 left-2 -scale-y-100",
    br: "bottom-2 right-2 -scale-x-100 -scale-y-100",
  }[position];

  return (
    <svg
      className={`pointer-events-none absolute ${posClass} z-20 w-5 h-5 text-[#D99B52]`}
      viewBox="0 0 12 12"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="0" y="0" width="10" height="2" fill="currentColor" />
      <rect x="0" y="2" width="2" height="8" fill="currentColor" />
      <rect x="2" y="2" width="3" height="3" fill="#FDE68A" fillOpacity="0.65" />
      <rect x="5" y="2" width="2" height="1" fill="#9A3412" />
      <rect x="2" y="5" width="1" height="2" fill="#9A3412" />
    </svg>
  );
}

export default function GameGrid({
  games,
  activeCategory,
  searchQuery = "",
  onResetFilters,
}: GameGridProps) {
  const filtered = games.filter((game) => {
    const matchCategory =
      activeCategory === "all"
        ? true
        : activeCategory === "popular"
        ? POPULAR_SLUGS.has(game.slug) || (game.sort_order !== undefined && game.sort_order <= 6)
        : game.category === activeCategory;

    const matchSearch =
      !searchQuery || game.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  const hasActiveFilter = activeCategory !== "all" || Boolean(searchQuery.trim());

  return (
    <div className="relative drop-shadow-[0_12px_28px_rgba(0,0,0,0.55)]">
      {/* Outer stepped pixel-notched frame */}
      <div className="pixel-notch-lg p-[3px] bg-gradient-to-br from-[#9E6D43] via-[#5A3A24] to-[#26170E]">
        {/* Inner cave sanctuary container */}
        <div className="pixel-notch-lg relative bg-[#170F0B]/92 overflow-hidden">
          {/* Subtle inner pixel rim */}
          <div className="pointer-events-none absolute inset-[4px] border border-[#422B1C]/80 z-10" />

          {/* Warm ambient lantern glow */}
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(245,158,11,0.09),transparent_62%)]"
            aria-hidden="true"
          />

          {/* Ornamental pixel corner brackets */}
          <BoardCornerOrnament position="tl" />
          <BoardCornerOrnament position="tr" />
          <BoardCornerOrnament position="bl" />
          <BoardCornerOrnament position="br" />

          <div className="relative z-10 p-4 sm:p-6 lg:p-7">
            {/* Neat top status bar inside the games container */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-[#3A2518]">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center justify-center w-6 h-6 bg-[#2A1B12] border border-[#7C5234] text-amber-400">
                  <Sparkles className="w-3.5 h-3.5" />
                </span>
                <div>
                  <p className="font-pixel text-[10px] sm:text-[11px] text-amber-200 tracking-wide">
                    {CATEGORY_TITLES[activeCategory] || "KATALOG GAME"}
                  </p>
                  {searchQuery.trim() && (
                    <p className="font-body text-[11px] text-orange-200/65 mt-0.5">
                      Hasil pencarian: <span className="text-amber-300 font-semibold">&ldquo;{searchQuery}&rdquo;</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 bg-[#22160F] border border-[#5C3D26] font-pixel text-[9px] text-amber-300">
                  {filtered.length} GAME
                </span>
                {hasActiveFilter && onResetFilters && (
                  <button
                    type="button"
                    onClick={onResetFilters}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#2A1B12] hover:bg-[#3A2418] border border-[#7C5234] hover:border-amber-400/70 font-pixel text-[8px] text-orange-100/85 hover:text-amber-200 transition-colors"
                  >
                    <RotateCcw className="w-3 h-3" />
                    RESET
                  </button>
                )}
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="py-12 px-4 text-center border-2 border-dashed border-[#4F3423] bg-[#120B08]/70">
                <p className="font-pixel text-xs sm:text-sm text-amber-200 mb-2">
                  GAME TIDAK DITEMUKAN
                </p>
                <p className="font-body text-xs sm:text-sm text-orange-100/60 max-w-md mx-auto mb-4">
                  Coba pilih kategori lain atau ubah kata kunci pencarian Anda.
                </p>
                {hasActiveFilter && onResetFilters && (
                  <button
                    type="button"
                    onClick={onResetFilters}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-b from-amber-400 to-orange-500 text-stone-950 font-pixel text-[9px] border-2 border-amber-200 shadow-[0_3px_0_#7C2D12] hover:brightness-105 transition-all"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    TAMPILKAN SEMUA GAME
                  </button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3.5 sm:gap-5">
                {filtered.map((game, idx) => {
                  const isPopular =
                    POPULAR_SLUGS.has(game.slug) ||
                    (game.sort_order !== undefined && game.sort_order <= 6);
                  return (
                    <GameCard
                      key={game.id}
                      game={game}
                      isPopular={isPopular}
                      index={idx}
                    />
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
