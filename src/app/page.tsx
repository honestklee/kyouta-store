"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import HeroBanner from "@/components/storefront/hero-banner";
import CategoryFilter from "@/components/storefront/category-filter";
import GameGrid, { POPULAR_SLUGS } from "@/components/storefront/game-grid";
import CaveAutumnBackground from "@/components/storefront/cave-autumn-bg";
import PixelMaple from "@/components/storefront/pixel-maple";

interface Game {
  id: string;
  name: string;
  slug: string;
  category: string;
  image_url: string;
  description: string;
  sort_order?: number;
}

interface StoreSettings {
  store_name: string;
  tagline: string;
  whatsapp_cs: string;
  banner_url: string;
}

export default function HomePage() {
  const [games, setGames] = useState<Game[]>([]);
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [settings, setSettings] = useState<StoreSettings | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const gamesRes = await fetch("/api/games");
        const gamesData = await gamesRes.json();
        if (gamesData.success) setGames(gamesData.data || []);
      } catch (err) {
        console.error("Failed to fetch data:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const categoryCounts = {
    all: games.length,
    popular: games.filter(
      (g) => POPULAR_SLUGS.has(g.slug) || (g.sort_order !== undefined && g.sort_order <= 6)
    ).length,
    mobile: games.filter((g) => g.category === "mobile").length,
    pc: games.filter((g) => g.category === "pc").length,
    voucher: games.filter((g) => g.category === "voucher").length,
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface-50 dark:bg-autumn-950 transition-colors">
      <Navbar
        storeName={settings?.store_name}
        whatsappCs={settings?.whatsapp_cs}
      />

      <main className="flex-1">
        <HeroBanner
          bannerText={settings?.tagline}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        <section
          id="game-section"
          className="relative overflow-hidden bg-[#2A1D16] py-12 sm:py-16 border-t-[3px] border-[#4A362A] shadow-[inset_0_16px_36px_rgba(10,6,4,0.72)]"
        >
          <CaveAutumnBackground />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
            <div className="mb-8 sm:mb-10">
              <div className="flex flex-col items-center lg:items-start gap-2.5 mb-6">
                {/* Eyebrow pixel pill */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1B110C]/80 border border-[#6E492E]/70 backdrop-blur-sm shadow-sm">
                  <PixelMaple className="w-3.5 h-3.5" color="#F97316" />
                  <span className="font-pixel text-[8px] sm:text-[9px] text-amber-300/90 tracking-widest uppercase">
                    Autumn Cave Catalog
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                </div>

                {/* Free-breathing expressive pixel title */}
                <h2 className="font-pixel text-xl sm:text-2xl md:text-[26px] text-amber-100 tracking-wide text-center lg:text-left [text-shadow:0_3px_0_#120C09,0_0_24px_rgba(245,158,11,0.28)]">
                  PILIH GAME{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-orange-400 to-amber-200 [text-shadow:none] drop-shadow-[0_3px_0_#431407]">
                    FAVORITMU
                  </span>
                </h2>

                <p className="font-body text-xs sm:text-sm text-orange-100/70 text-center lg:text-left max-w-xl leading-relaxed">
                  Katalog top-up di dalam gua musim gugur — pilih game, isi item, langsung main.
                </p>
              </div>

              <CategoryFilter
                activeCategory={activeCategory}
                onSelect={setActiveCategory}
                counts={loading ? undefined : categoryCounts}
              />
            </div>

            {loading ? (
              <div className="pixel-notch-lg p-[3px] bg-gradient-to-br from-[#9E6D43] via-[#5A3A24] to-[#26170E]">
                <div className="pixel-notch-lg bg-[#170F0B]/92 p-4 sm:p-6 lg:p-7">
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3.5 sm:gap-5">
                    {Array.from({ length: 10 }).map((_, i) => (
                      <div
                        key={i}
                        className="pixel-notch-card h-60 animate-pulse bg-[#22150E] border border-[#4A3224]"
                      />
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <GameGrid
                games={games}
                activeCategory={activeCategory}
                searchQuery={searchQuery}
                onResetFilters={() => {
                  setActiveCategory("all");
                  setSearchQuery("");
                }}
              />
            )}
          </div>
        </section>
      </main>

      <Footer storeName={settings?.store_name} />
    </div>
  );
}
