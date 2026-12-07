"use client";

import Link from "next/link";
import { getGameImageUrl } from "@/lib/game-art";
import PixelMaple from "./pixel-maple";

interface GameCardProps {
  game: {
    id: string;
    name: string;
    slug: string;
    category: string;
    image_url: string;
    description: string;
  };
  isPopular?: boolean;
  index?: number;
}

const categoryLabel: Record<string, string> = {
  mobile: "MOBILE",
  pc: "PC",
  voucher: "VOUCHER",
};

const categoryTone: Record<string, { badge: string; dot: string }> = {
  mobile: {
    badge: "bg-[#3B170A]/90 text-amber-200 border-[#EA580C]/70",
    dot: "bg-orange-400",
  },
  pc: {
    badge: "bg-[#0F2A36]/90 text-cyan-200 border-cyan-400/60",
    dot: "bg-cyan-300",
  },
  voucher: {
    badge: "bg-[#3B2606]/90 text-yellow-200 border-amber-400/70",
    dot: "bg-yellow-300",
  },
};

function PixelCornerBracket({ position }: { position: "tl" | "tr" | "bl" | "br" }) {
  const posClass = {
    tl: "top-1.5 left-1.5",
    tr: "top-1.5 right-1.5 -scale-x-100",
    bl: "bottom-1.5 left-1.5 -scale-y-100",
    br: "bottom-1.5 right-1.5 -scale-x-100 -scale-y-100",
  }[position];

  return (
    <svg
      className={`pointer-events-none absolute ${posClass} z-20 w-3 h-3 text-[#C48A5A] group-hover:text-amber-300 transition-colors duration-300`}
      viewBox="0 0 8 8"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="0" y="0" width="6" height="2" fill="currentColor" />
      <rect x="0" y="2" width="2" height="4" fill="currentColor" />
      <rect x="2" y="2" width="2" height="2" fill="#FDE68A" fillOpacity="0.45" />
    </svg>
  );
}

export default function GameCard({ game, isPopular = false, index = 0 }: GameCardProps) {
  const imageSrc = getGameImageUrl(game.slug, game.image_url);
  const tone = categoryTone[game.category] || categoryTone.mobile;

  return (
    <Link
      href={`/order/${game.slug}`}
      className="block group h-full animate-fade-up"
      style={{ animationDelay: `${Math.min(index * 35, 280)}ms`, animationFillMode: "both" }}
    >
      <article className="relative h-full transition-all duration-300 ease-out group-hover:-translate-y-2 drop-shadow-[0_6px_0_rgba(14,8,5,0.92)] group-hover:drop-shadow-[0_12px_22px_rgba(245,158,11,0.26)]">
        {/* Stepped pixel-notched outer bevel border */}
        <div className="pixel-notch-card h-full p-[3px] bg-gradient-to-br from-[#9C6B43] via-[#5C3D26] to-[#2B1B11] group-hover:from-amber-300 group-hover:via-orange-500 group-hover:to-amber-700 transition-all duration-300">
          {/* Inner dark-oak RPG slot */}
          <div className="pixel-notch-card relative h-full flex flex-col bg-gradient-to-b from-[#23160F] via-[#1B110C] to-[#140C08] overflow-hidden">
            {/* Inner subtle rim */}
            <div className="pointer-events-none absolute inset-[2px] border border-[#3E281B]/70 group-hover:border-amber-400/25 transition-colors z-10" />

            {/* Handcrafted pixel corner brackets */}
            <PixelCornerBracket position="tl" />
            <PixelCornerBracket position="tr" />
            <PixelCornerBracket position="bl" />
            <PixelCornerBracket position="br" />

            {/* Top cartridge grip notch */}
            <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 z-20 flex gap-1 px-2.5 py-[2px] bg-[#2D1D14] border-x border-b border-[#5C3D26]/80 group-hover:border-amber-400/60 transition-colors">
              <span className="w-1.5 h-[2px] bg-[#8B5E3C] group-hover:bg-amber-300 transition-colors" />
              <span className="w-3 h-[2px] bg-[#8B5E3C] group-hover:bg-amber-300 transition-colors" />
              <span className="w-1.5 h-[2px] bg-[#8B5E3C] group-hover:bg-amber-300 transition-colors" />
            </div>

            {/* Framed Artwork Window */}
            <div className="relative p-2 pb-0">
              <div className="relative aspect-[16/10] overflow-hidden bg-[#120A07] border border-[#4D3322]/90 group-hover:border-amber-400/50 transition-colors">
                <img
                  src={imageSrc}
                  alt={game.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.07] transition-transform duration-500 ease-out"
                />

                {/* Smooth atmospheric vignette */}
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,12,8,0.18)_0%,transparent_42%,rgba(23,14,10,0.92)_100%)]" />

                {/* Warm torchlight glow on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[radial-gradient(circle_at_50%_85%,rgba(245,158,11,0.28),transparent_62%)]" />

                {/* Diagonal torchlight sweep */}
                <div className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-amber-200/20 to-transparent -translate-x-full animate-torch-sweep" />

                {/* Popular badge */}
                {isPopular && (
                  <div className="absolute top-2 left-2 z-10 inline-flex items-center gap-1 px-1.5 py-0.5 bg-gradient-to-r from-orange-600 to-amber-500 text-stone-950 font-pixel text-[8px] leading-none border border-amber-200 shadow-[0_2px_0_#7C2D12]">
                    <span className="inline-block w-1 h-1 bg-stone-950" />
                    HOT
                  </div>
                )}

                {/* Category pixel tag */}
                <div
                  className={`absolute top-2 right-2 z-10 inline-flex items-center gap-1 px-1.5 py-0.5 font-pixel text-[8px] leading-none border backdrop-blur-[2px] ${tone.badge}`}
                >
                  <span className={`w-1 h-1 ${tone.dot}`} />
                  {categoryLabel[game.category] || game.category}
                </div>

                {/* Subtle autumn pixel maple accent */}
                <PixelMaple
                  className="absolute bottom-1.5 left-2 w-4 h-4 opacity-85 group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-300"
                  color="#F97316"
                />
              </div>
            </div>

            {/* Card Content */}
            <div className="relative px-3.5 pt-2.5 pb-3.5 flex-1 flex flex-col">
              {/* Pixel dotted seam */}
              <div
                className="pointer-events-none h-[2px] w-full mb-2.5 opacity-65 group-hover:opacity-100 transition-opacity"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(90deg, #8B5E3C 0 4px, transparent 4px 8px)",
                }}
              />

              <h3 className="font-display text-sm sm:text-[15px] font-bold text-[#FFF7ED] mb-1 line-clamp-1 group-hover:text-amber-300 transition-colors">
                {game.name}
              </h3>

              <p className="font-body text-[11px] text-orange-100/60 line-clamp-2 leading-relaxed flex-1">
                {game.description}
              </p>

              {/* Bottom Action Bar */}
              <div className="mt-3 pt-2 border-t border-[#382418]/80 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#2B1B12] border border-[#6E492E] group-hover:bg-gradient-to-r group-hover:from-amber-400 group-hover:to-orange-500 group-hover:border-amber-200 group-hover:text-stone-950 font-pixel text-[8px] sm:text-[9px] text-amber-300 transition-all duration-200">
                  TOP UP
                  <span className="inline-block w-0 h-0 border-y-[3.5px] border-y-transparent border-l-[5px] border-l-current group-hover:translate-x-0.5 transition-transform" />
                </span>

                <span className="hidden sm:inline-flex items-center gap-1 font-pixel text-[8px] text-[#9A7452] group-hover:text-amber-200/80 transition-colors">
                  <span className="w-1.5 h-1.5 bg-emerald-400 animate-pulse" />
                  INSTAN
                </span>
              </div>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}
