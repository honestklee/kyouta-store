import { notFound } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import {
  DEMO_GAMES,
  getDemoProducts,
  isSupabaseConfigured,
} from "@/lib/demo-data";
import OrderPageClient from "./client";

interface Props {
  params: { slug: string };
}

export default async function OrderPage({ params }: Props) {
  if (!isSupabaseConfigured()) {
    const demoGame = DEMO_GAMES.find((g) => g.slug === params.slug);
    if (!demoGame) return notFound();
    const demoProducts = await getDemoProducts(demoGame.id);
    return <OrderPageClient game={demoGame} products={demoProducts} />;
  }

  try {
    const supabase = createAdminClient();

    const { data: game, error: gameErr } = await supabase
      .from("games")
      .select("*")
      .eq("slug", params.slug)
      .eq("is_active", true)
      .single();

    if (gameErr || !game) {
      const demoGame = DEMO_GAMES.find((g) => g.slug === params.slug);
      if (!demoGame) return notFound();
      const demoProducts = await getDemoProducts(demoGame.id);
      return <OrderPageClient game={demoGame} products={demoProducts} />;
    }

    const { data: products } = await supabase
      .from("products")
      .select("*")
      .eq("game_id", game.id)
      .eq("is_active", true)
      .order("base_price", { ascending: true });

    return <OrderPageClient game={game} products={products || []} />;
  } catch {
    const demoGame = DEMO_GAMES.find((g) => g.slug === params.slug);
    if (!demoGame) return notFound();
    const demoProducts = await getDemoProducts(demoGame.id);
    return <OrderPageClient game={demoGame} products={demoProducts} />;
  }
}
