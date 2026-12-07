"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { formatRupiah, getStatusColor, getStatusLabel } from "@/lib/utils";
import { ORDER_STATUS_STEPS } from "@/lib/constants";
import { useToast } from "@/components/ui/toast";
import PixelWalkingFox from "./pixel-walking-fox";
import {
  Search,
  Loader2,
  SearchX,
  Clock,
  Cpu,
  CheckCircle2,
  ArrowRight,
  Receipt,
} from "lucide-react";

interface Order {
  invoice_number: string;
  status: string;
  total_price: number;
  selling_price: number;
  admin_fee: number;
  payment_method: string;
  user_identifier: Record<string, string>;
  nickname: string;
  supplier_sn: string;
  created_at: string;
  paid_at: string | null;
  completed_at: string | null;
  games: { name: string } | null;
  products: { name: string } | null;
}

export default function TrackOrder() {
  const { addToast } = useToast();
  const [invoice, setInvoice] = useState("");
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = async () => {
    if (!invoice.trim()) {
      addToast("Masukkan nomor invoice terlebih dahulu", "error");
      return;
    }

    setLoading(true);
    setSearched(true);
    try {
      const res = await fetch(`/api/track?invoice=${encodeURIComponent(invoice.trim())}`);
      const data = await res.json();
      if (data.success) {
        setOrder(data.data);
      } else {
        setOrder(null);
        addToast("Pesanan tidak ditemukan", "error");
      }
    } catch {
      addToast("Terjadi kesalahan", "error");
    } finally {
      setLoading(false);
    }
  };

  const currentStepIndex = order
    ? ORDER_STATUS_STEPS.findIndex((s) => s.key === order.status)
    : -1;

  return (
    <div className="space-y-6">
      {/* === SEARCH BOX PANEL === */}
      <Card className="border-brand-300/80 dark:border-brand-500/40 bg-gradient-to-r from-white to-orange-50/50 dark:from-autumn-900 dark:to-autumn-850">
        <CardContent className="p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <img
              src="/images/fox-icon.png"
              alt="KyoutaStore"
              className="hidden sm:block w-10 h-10 object-contain flex-shrink-0"
            />
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400" />
              <Input
                className="pl-10"
                placeholder="Masukkan nomor invoice (cth: INV261201...)"
                value={invoice}
                onChange={(e) => setInvoice(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              />
            </div>
            <Button onClick={handleSearch} disabled={loading} size="lg" className="sm:w-auto w-full h-10">
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Search className="h-4 w-4" />
              )}
              Cek Status
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* === INITIAL STATE: AUTUMN GUIDE CARDS (NOT EMPTY) === */}
      {!searched && !order && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="terra-panel p-5 space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-500/20 flex items-center justify-center">
                <Clock className="h-5 w-5 text-amber-600 dark:text-amber-300" />
              </div>
              <p className="font-pixel text-[10px] uppercase text-brand-600 dark:text-brand-400">
                TAHAP 01
              </p>
              <h3 className="font-display text-sm font-bold text-stone-900 dark:text-white">
                Menunggu Pembayaran
              </h3>
              <p className="text-xs text-stone-500 dark:text-orange-100/70 leading-relaxed">
                Segera selesaikan pembayaran menggunakan kode QRIS, E-Wallet, atau VA sebelum waktu habis.
              </p>
            </div>

            <div className="terra-panel p-5 space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-sky-100 dark:bg-sky-500/20 flex items-center justify-center">
                <Cpu className="h-5 w-5 text-sky-600 dark:text-sky-300" />
              </div>
              <p className="font-pixel text-[10px] uppercase text-sky-600 dark:text-sky-400">
                TAHAP 02
              </p>
              <h3 className="font-display text-sm font-bold text-stone-900 dark:text-white">
                Diproses Sistem
              </h3>
              <p className="text-xs text-stone-500 dark:text-orange-100/70 leading-relaxed">
                Pembayaran diterima! Sistem otomatis langsung mengirimkan item ke akun game Anda.
              </p>
            </div>

            <div className="terra-panel p-5 space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-500/20 flex items-center justify-center">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-300" />
              </div>
              <p className="font-pixel text-[10px] uppercase text-emerald-600 dark:text-emerald-400">
                TAHAP 03
              </p>
              <h3 className="font-display text-sm font-bold text-stone-900 dark:text-white">
                Top-Up Berhasil
              </h3>
              <p className="text-xs text-stone-500 dark:text-orange-100/70 leading-relaxed">
                Transaksi selesai dan Serial Number (SN) tercatat otomatis sebagai bukti sah.
              </p>
            </div>
          </div>

          {/* Walking Fox Strip */}
          <div className="terra-panel p-4 flex flex-col sm:flex-row items-center justify-between gap-4 bg-gradient-to-r from-orange-50/70 to-amber-50/50 dark:from-autumn-900 dark:to-autumn-850">
            <div className="flex items-center gap-3">
              <div className="w-14 h-10 flex-shrink-0">
                <PixelWalkingFox className="w-full h-full" />
              </div>
              <div>
                <p className="font-pixel text-[10px] uppercase text-brand-700 dark:text-amber-300">
                  BELUM PUNYA PESANAN?
                </p>
                <p className="text-xs text-stone-600 dark:text-orange-100/80">
                  Jelajahi 15+ katalog game populer dengan proses otomatis 1-5 detik.
                </p>
              </div>
            </div>
            <Button asChild size="sm" className="flex-shrink-0">
              <Link href="/#game-section">
                Pilih Game <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>
        </div>
      )}

      {/* === NOT FOUND STATE === */}
      {searched && !loading && !order && (
        <Card>
          <CardContent className="p-10 text-center space-y-2.5">
            <div className="w-12 h-12 rounded-xl border border-orange-200 dark:border-autumn-700 bg-orange-50 dark:bg-autumn-850 text-brand-500 flex items-center justify-center mx-auto mb-3">
              <SearchX className="h-6 w-6" />
            </div>
            <p className="font-pixel text-sm text-stone-900 dark:text-white">
              PESANAN TIDAK DITEMUKAN
            </p>
            <p className="text-sm text-stone-500 dark:text-orange-200/70 max-w-md mx-auto">
              Pastikan nomor invoice yang Anda masukkan sudah benar dan lengkap (contoh: INV261201XXXXXX).
            </p>
          </CardContent>
        </Card>
      )}

      {/* === RESULT CARD === */}
      {order && (
        <Card className="shadow-soft-md">
          <CardHeader className="pb-4 border-b border-dashed border-orange-200 dark:border-autumn-700">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="font-pixel text-[10px] uppercase text-stone-500 dark:text-orange-200/70">
                  DETAIL PESANAN
                </p>
                <CardTitle className="text-lg tracking-wider mt-0.5">
                  {order.invoice_number}
                </CardTitle>
              </div>
              <span
                className={`inline-flex items-center self-start sm:self-center px-3.5 py-1.5 rounded-full font-pixel text-[10px] uppercase border ${getStatusColor(
                  order.status
                )}`}
              >
                {getStatusLabel(order.status)}
              </span>
            </div>
          </CardHeader>

          <CardContent className="p-5 sm:p-6 space-y-6">
            {/* RPG Progress Bar */}
            <div className="terra-slot p-4 space-y-3">
              <div className="flex justify-between gap-2">
                {ORDER_STATUS_STEPS.map((step, i) => {
                  const isDone = i <= currentStepIndex;
                  return (
                    <div
                      key={step.key}
                      className={`flex flex-col items-center flex-1 text-center ${
                        isDone
                          ? "text-stone-900 dark:text-white"
                          : "text-stone-400 dark:text-orange-200/40"
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-xl border font-pixel text-[10px] flex items-center justify-center mb-1.5 ${
                          isDone
                            ? "bg-gradient-to-br from-brand-500 to-amber-500 border-brand-600 text-white shadow-sm"
                            : "bg-white dark:bg-autumn-900 border-orange-200 dark:border-autumn-700 text-stone-400"
                        }`}
                      >
                        {i + 1}
                      </div>
                      <span className="font-pixel text-[8px] uppercase leading-tight">
                        {step.shortLabel}
                      </span>
                    </div>
                  );
                })}
              </div>
              <div className="progress-bar-track">
                <div
                  className="progress-bar-fill"
                  style={{
                    width: `${
                      ((Math.max(0, currentStepIndex) + 1) / ORDER_STATUS_STEPS.length) *
                      100
                    }%`,
                  }}
                />
              </div>
            </div>

            {/* Order Info Slots */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div className="terra-slot p-3">
                <p className="font-pixel text-[9px] uppercase text-stone-500 dark:text-orange-200/60">
                  GAME
                </p>
                <p className="font-display font-bold text-stone-900 dark:text-white mt-0.5">
                  {order.games?.name || "-"}
                </p>
              </div>
              <div className="terra-slot p-3">
                <p className="font-pixel text-[9px] uppercase text-stone-500 dark:text-orange-200/60">
                  PRODUK
                </p>
                <p className="font-display font-bold text-brand-600 dark:text-amber-300 mt-0.5">
                  {order.products?.name || "-"}
                </p>
              </div>
              <div className="terra-slot p-3">
                <p className="font-pixel text-[9px] uppercase text-stone-500 dark:text-orange-200/60">
                  TUJUAN AKUN
                </p>
                <p className="font-semibold text-stone-900 dark:text-orange-50 mt-0.5">
                  {Object.values(order.user_identifier).join(" • ")}
                </p>
              </div>
              <div className="terra-slot p-3">
                <p className="font-pixel text-[9px] uppercase text-stone-500 dark:text-orange-200/60">
                  TOTAL PEMBAYARAN
                </p>
                <p className="font-display font-extrabold text-brand-600 dark:text-amber-300 mt-0.5">
                  {formatRupiah(order.total_price)}
                </p>
              </div>
            </div>

            <Separator />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="space-y-1 text-stone-500 dark:text-orange-200/70">
                {order.nickname && (
                  <p>
                    Nickname: <span className="font-semibold text-stone-900 dark:text-white">{order.nickname}</span>
                  </p>
                )}
                {order.supplier_sn && (
                  <p>
                    SN: <span className="font-mono text-emerald-600 dark:text-emerald-300">{order.supplier_sn}</span>
                  </p>
                )}
                <p>Waktu Order: {new Date(order.created_at).toLocaleString("id-ID")}</p>
              </div>

              <Button asChild variant="outline" size="sm">
                <Link href={`/invoice/${order.invoice_number}`}>
                  <Receipt className="h-3.5 w-3.5" />
                  Buka Halaman Invoice
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
