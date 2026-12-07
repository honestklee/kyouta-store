import type { Metadata } from "next";
import "./globals.css";
import { ToastProvider } from "@/components/ui/toast";
import { ThemeProvider } from "@/components/theme-provider";

export const metadata: Metadata = {
  title: "KyoutaStore — Top Up Game Instan & Terpercaya",
  description:
    "Top up game online murah, cepat, dan terpercaya. Mobile Legends, Free Fire, PUBG Mobile, Roblox, Genshin Impact, Valorant, dan lainnya.",
  icons: {
    icon: "/images/fox-icon.png",
    shortcut: "/images/fox-icon.png",
    apple: "/images/fox-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className="font-body antialiased min-h-screen bg-surface-50 dark:bg-autumn-950 text-stone-900 dark:text-orange-50 transition-colors duration-200">
        <ThemeProvider>
          <ToastProvider>{children}</ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
