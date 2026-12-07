"use client";

import React, { useEffect, useState, useCallback } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/components/ui/toast";
import { formatRupiah } from "@/lib/utils";
import { Loader2, RefreshCw, Save } from "lucide-react";

interface Product {
  id: string;
  sku: string;
  name: string;
  base_price: number;
  selling_price: number;
  margin_percent: number;
  is_active: boolean;
  category: string;
  games: { name: string } | null;
}

export default function ProductsPage() {
  const { addToast } = useToast();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [filterGame, setFilterGame] = useState("all");

  const fetchProducts = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/products");
      const data = await res.json();
      if (data.success) setProducts(data.data || []);
    } catch {
      addToast("Gagal memuat produk", "error");
    } finally {
      setLoading(false);
    }
  }, [addToast]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleSync = async () => {
    setSyncing(true);
    try {
      const res = await fetch("/api/admin/sync-products", { method: "POST" });
      const data = await res.json();
      if (data.success) {
        addToast(
          `Berhasil sync ${data.data.synced} dari ${data.data.total} produk!`,
          "success"
        );
        fetchProducts();
      } else {
        addToast(data.error || "Sync gagal", "error");
      }
    } catch {
      addToast("Terjadi kesalahan saat sync", "error");
    } finally {
      setSyncing(false);
    }
  };

  const handleSaveProduct = async (product: Product) => {
    setSavingId(product.id);
    try {
      const res = await fetch("/api/admin/products", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: product.id,
          selling_price: product.selling_price,
          margin_percent: product.margin_percent,
          is_active: product.is_active,
        }),
      });
      const data = await res.json();
      if (data.success) {
        addToast("Produk disimpan!", "success");
      } else {
        addToast(data.error || "Gagal menyimpan", "error");
      }
    } catch {
      addToast("Terjadi kesalahan", "error");
    } finally {
      setSavingId(null);
    }
  };

  const updateProduct = (id: string, field: string, value: number | boolean) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        const updated = { ...p, [field]: value };
        if (field === "margin_percent") {
          updated.selling_price = Math.ceil(
            updated.base_price * (1 + Number(value) / 100)
          );
        }
        return updated;
      })
    );
  };

  const gameNames = Array.from(new Set(products.map((p) => p.games?.name || "Unknown")));

  const filteredProducts =
    filterGame === "all"
      ? products
      : products.filter((p) => p.games?.name === filterGame);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-brand-600 dark:text-brand-400" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">
            Katalog Produk
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Tarik daftar produk otomatis dari supplier dan atur margin keuntungan per item.
          </p>
        </div>
        <Button onClick={handleSync} disabled={syncing}>
          {syncing ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <RefreshCw className="h-4 w-4" />
          )}
          {syncing ? "Menyinkronkan..." : "Sync Produk dari Supplier"}
        </Button>
      </div>

      {/* Filter Pills */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        <button
          onClick={() => setFilterGame("all")}
          className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
            filterGame === "all"
              ? "bg-brand-600 dark:bg-brand-500 text-white shadow-sm"
              : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800"
          }`}
        >
          Semua ({products.length})
        </button>
        {gameNames.map((name) => (
          <button
            key={name}
            onClick={() => setFilterGame(name)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
              filterGame === name
                ? "bg-brand-600 dark:bg-brand-500 text-white shadow-sm"
                : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800"
            }`}
          >
            {name} ({products.filter((p) => p.games?.name === name).length})
          </button>
        ))}
      </div>

      {/* Product Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full font-body text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider">
                  <th className="text-left py-3 px-4 font-semibold">Game</th>
                  <th className="text-left py-3 px-4 font-semibold">Produk</th>
                  <th className="text-right py-3 px-4 font-semibold">Harga Modal</th>
                  <th className="text-center py-3 px-4 font-semibold">Margin (%)</th>
                  <th className="text-right py-3 px-4 font-semibold">Harga Jual</th>
                  <th className="text-center py-3 px-4 font-semibold">Status</th>
                  <th className="text-center py-3 px-4 font-semibold">Simpan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filteredProducts.map((product) => (
                  <tr
                    key={product.id}
                    className="hover:bg-slate-50/70 dark:hover:bg-slate-800/50 transition-colors"
                  >
                    <td className="py-3 px-4 text-xs font-medium text-slate-600 dark:text-slate-300">
                      {product.games?.name || "-"}
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-semibold text-slate-900 dark:text-white">
                        {product.name}
                      </span>
                      <br />
                      <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500">
                        {product.sku}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right text-xs text-slate-600 dark:text-slate-300">
                      {formatRupiah(product.base_price)}
                    </td>
                    <td className="py-3 px-4">
                      <Input
                        type="number"
                        className="w-20 mx-auto text-center text-xs py-1.5 px-2"
                        value={product.margin_percent}
                        onChange={(e) =>
                          updateProduct(product.id, "margin_percent", Number(e.target.value))
                        }
                      />
                    </td>
                    <td className="py-3 px-4 text-right font-bold text-brand-600 dark:text-brand-400 text-xs">
                      {formatRupiah(product.selling_price)}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <Switch
                        checked={product.is_active}
                        onCheckedChange={(v) => updateProduct(product.id, "is_active", v)}
                      />
                    </td>
                    <td className="py-3 px-4 text-center">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleSaveProduct(product)}
                        disabled={savingId === product.id}
                      >
                        {savingId === product.id ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Save className="h-3.5 w-3.5" />
                        )}
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
