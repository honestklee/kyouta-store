const GAME_SVG_SLUGS = new Set([
  "mobile-legends",
  "free-fire",
  "pubg-mobile",
  "roblox",
  "genshin-impact",
  "valorant",
  "honkai-star-rail",
  "honor-of-kings",
  "call-of-duty-mobile",
  "clash-of-clans",
  "arena-of-valor",
  "point-blank",
  "steam-wallet",
  "google-play",
  "garena-shells",
]);

export function getGameImageUrl(slug: string, dbImageUrl?: string): string {
  // If user configured a custom external URL in admin, prefer it
  if (dbImageUrl && (dbImageUrl.startsWith("http://") || dbImageUrl.startsWith("https://"))) {
    return dbImageUrl;
  }
  if (GAME_SVG_SLUGS.has(slug)) {
    return `/images/games/${slug}.png`;
  }
  return dbImageUrl || "/images/games/mobile-legends.png";
}
