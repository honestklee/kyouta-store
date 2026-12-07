"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatRupiah, getStatusColor, getStatusLabel } from "@/lib/utils";
import { ORDER_STATUS_STEPS } from "@/lib/constants";
import { useToast } from "@/components/ui/toast";
import PixelWalkingFox from "./pixel-walking-fox";
import {
  Loader2,
  Copy,
  Clock,
  CheckCircle2,
  Zap,
  Receipt,
  ArrowLeft,
  AlertCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

interface Order {
  id: string;
  invoice_number: string;
  status: string;
  total_price: number;
  selling_price: number;
  admin_fee: number;
  payment_method: string;
  payment_ref: string;
  user_identifier: Record<string, string>;
  nickname: string;
  supplier_sn: string;
  expired_at: string;
  paid_at: string | null;
  completed_at: string | null;
  created_at: string;
  games: { name: string; slug: string } | null;
  products: { name: string; description: string } | null;
}

export default function InvoiceView({ invoiceNumber }: { invoiceNumber: string }) {
  const { addToast } = useToast();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [simulating, setSimulating] = useState(false);
  const [countdown, setCountdown] = useState("");

  const fetchOrder = useCallback(async () => {
    try {
      const res = await fetch(`/api/track?invoice=${invoiceNumber}`);
      const data = await res.json();
      if (data.success) {
        setOrder(data.data);
      }
    } catch {
      // silent
    } finally {
      setLoading(false);
    }
  }, [invoiceNumber]);

  useEffect(() => {
    fetchOrder();
    const interval = setInterval(() => {
      if (
        order?.status === "pending" ||
        order?.status === "paid" ||
        order?.status === "processing"
      ) {
        fetchOrder();
      }
    }, 5000);
    return () => clearInterval(interval);
  }, [fetchOrder, order?.status]);

  useEffect(() => {
    if (!order?.expired_at || order.status !== "pending") return;
    const timer = setInterval(() => {
      const diff = new Date(order.expired_at).getTime() - Date.now();
      if (diff <= 0) {
        setCountdown("Kedaluwarsa");
        clearInterval(timer);
        return;
      }
      const h = Math.floor(diff / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setCountdown(
        `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s
          .toString()
          .padStart(2, "0")}`
      );
    }, 1000);
    return () => clearInterval(timer);
  }, [order?.expired_at, order?.status]);

  const handleSimulatePay = async () => {
    setSimulating(true);
    try {
      const res = await fetch("/api/webhook/simulate-pay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ invoice_number: invoiceNumber }),
      });
      const data = await res.json();
      if (data.success) {
        addToast("Pembayaran berhasil disimulasikan!", "success");
        fetchOrder();
      } else {
        addToast(data.error || "Simulasi gagal", "error");
      }
    } catch {
      addToast("Terjadi kesalahan", "error");
    } finally {
      setSimulating(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    addToast("Disalin ke clipboard!", "info");
  };

  if (loading) {
    return (
      <div className="terra-panel max-w-lg mx-auto p-12 flex flex-col items-center justify-center gap-3">
        <Loader2 className="h-8 w-8 animate-spin text-brand-600 dark:text-brand-400" />
        <p className="font-pixel text-xs text-stone-500 dark:text-orange-200/70">
          MEMUAT INVOICE...
        </p>
      </div>
    );
  }

  if (!order) {
    return (
      <Card className="max-w-lg mx-auto">
        <CardContent className="p-10 text-center space-y-3">
          <div className="w-12 h-12 rounded-xl border border-rose-300 bg-rose-50 dark:bg-rose-500/15 text-rose-500 flex items-center justify-center mx-auto">
            <AlertCircle className="h-6 w-6" />
          </div>
          <p className="font-pixel text-sm text-stone-900 dark:text-white">
            INVOICE TIDAK DITEMUKAN
          </p>
          <p className="text-sm text-stone-500 dark:text-orange-200/70">
            Periksa kembali nomor invoice Anda atau kembali ke beranda.
          </p>
          <Button asChild variant="outline" className="mt-2">
            <Link href="/">
              <ArrowLeft className="h-4 w-4" />
              Kembali ke Beranda
            </Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  const currentStepIndex = ORDER_STATUS_STEPS.findIndex((s) => s.key === order.status);
  const isSuccess = order.status === "success";

  return (
    <div className="space-y-6">
      {/* === TOP QUEST PROGRESS BANNER === */}
      <Card
        className={`relative overflow-hidden ${
          isSuccess
            ? "border-emerald-400 dark:border-emerald-500/50"
            : "border-orange-300 dark:border-autumn-700"
        }`}
      >
        <CardContent className="p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-dashed border-orange-200 dark:border-autumn-700">
            <div className="flex items-center gap-3.5">
              <div
                className={`w-12 h-12 rounded-xl border flex items-center justify-center flex-shrink-0 ${
                  isSuccess
                    ? "bg-emerald-100 dark:bg-emerald-500/20 border-emerald-400 text-emerald-600 dark:text-emerald-300"
                    : "bg-orange-100 dark:bg-brand-500/20 border-orange-300 dark:border-brand-400/50 text-brand-600 dark:text-brand-300"
                }`}
              >
                {isSuccess ? <CheckCircle2 className="h-6 w-6" /> : <Receipt className="h-6 w-6" />}
              </div>
              <div>
                <p className="font-pixel text-[10px] uppercase text-stone-500 dark:text-orange-200/70">
                  NOMOR INVOICE
                </p>
                <div className="flex items-center gap-2 mt-0.5">
                  <h2 className="font-pixel text-base sm:text-lg text-stone-900 dark:text-white tracking-wider">
                    {invoiceNumber}
                  </h2>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(invoiceNumber)}
                    className="p-1 text-stone-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                    title="Salin nomor invoice"
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            <span
              className={`inline-flex items-center self-start sm:self-center px-3.5 py-1.5 rounded-full font-pixel text-[10px] uppercase border ${getStatusColor(
                order.status
              )}`}
            >
              {getStatusLabel(order.status)}
            </span>
          </div>

          {/* RPG Stepper */}
          <div className="pt-5 space-y-3">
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
                      className={`w-8 h-8 rounded-xl border font-pixel text-[11px] flex items-center justify-center mb-1.5 transition-all ${
                        isDone
                          ? "bg-gradient-to-br from-brand-500 to-amber-500 border-brand-600 text-white shadow-sm"
                          : "bg-orange-50/70 dark:bg-autumn-850 border-orange-200 dark:border-autumn-700 text-stone-400"
                      }`}
                    >
                      {i + 1}
                    </div>
                    <span className="font-pixel text-[8px] sm:text-[9px] uppercase leading-tight">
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
                    ((Math.max(0, currentStepIndex) + 1) / ORDER_STATUS_STEPS.length) * 100
                  }%`,
                }}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* === 2-COLUMN DETAILS & PAYMENT PANEL === */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT: Order & Billing Receipt */}
        <Card className="lg:col-span-7">
          <CardHeader className="pb-3 border-b border-dashed border-orange-200 dark:border-autumn-700">
            <CardTitle className="flex items-center gap-2 font-pixel text-xs uppercase tracking-wider">
              <Sparkles className="h-4 w-4 text-amber-500" />
              Detail Pesanan & Tagihan
            </CardTitle>
          </CardHeader>
          <CardContent className="p-5 sm:p-6 space-y-5">
            {/* Item Info Slots */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="terra-slot p-3">
                <p className="font-pixel text-[9px] uppercase text-stone-500 dark:text-orange-200/60">
                  GAME
                </p>
                <p className="font-display text-sm font-bold text-stone-900 dark:text-white mt-0.5">
                  {order.games?.name || "-"}
                </p>
              </div>
              <div className="terra-slot p-3">
                <p className="font-pixel text-[9px] uppercase text-stone-500 dark:text-orange-200/60">
                  PRODUK
                </p>
                <p className="font-display text-sm font-bold text-brand-600 dark:text-amber-300 mt-0.5">
                  {order.products?.name || "-"}
                </p>
              </div>
              <div className="terra-slot p-3">
                <p className="font-pixel text-[9px] uppercase text-stone-500 dark:text-orange-200/60">
                  TUJUAN AKUN
                </p>
                <p className="font-body text-sm font-semibold text-stone-900 dark:text-orange-50 mt-0.5">
                  {Object.values(order.user_identifier).join(" • ")}
                </p>
              </div>
              <div className="terra-slot p-3">
                <p className="font-pixel text-[9px] uppercase text-stone-500 dark:text-orange-200/60">
                  NICKNAME
                </p>
                <p className="font-body text-sm font-semibold text-stone-900 dark:text-orange-50 mt-0.5">
                  {order.nickname || "-"}
                </p>
              </div>
            </div>

            {/* Dashed Pixel Receipt Divider */}
            <div className="border-t-2 border-dashed border-orange-200 dark:border-autumn-700 pt-4 space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-stone-500 dark:text-orange-200/70">Metode Pembayaran</span>
                <span className="font-semibold text-stone-900 dark:text-white">
                  {order.payment_method}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500 dark:text-orange-200/70">Harga Item</span>
                <span className="text-stone-900 dark:text-orange-100">
                  {formatRupiah(order.selling_price)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500 dark:text-orange-200/70">Biaya Admin</span>
                <span className="text-stone-900 dark:text-orange-100">
                  {formatRupiah(order.admin_fee)}
                </span>
              </div>
              <div className="flex justify-between items-center pt-3 border-t border-orange-100 dark:border-autumn-800">
                <span className="font-pixel text-xs text-stone-900 dark:text-white">
                  TOTAL TAGIHAN
                </span>
                <span className="font-display text-2xl font-extrabold text-brand-600 dark:text-amber-300">
                  {formatRupiah(order.total_price)}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* RIGHT: Payment Action / Result Panel */}
        <div className="lg:col-span-5 space-y-5">
          {order.status === "pending" && (
            <Card className="border-brand-300 dark:border-brand-500/50 bg-gradient-to-b from-white to-orange-50/50 dark:from-autumn-900 dark:to-autumn-850">
              <CardHeader className="pb-3">
                <CardTitle className="font-pixel text-xs uppercase tracking-wider flex items-center gap-2">
                  <Clock className="h-4 w-4 text-amber-500" />
                  Menunggu Pembayaran
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {order.payment_ref && (
                  <div className="terra-slot p-4 text-center space-y-2.5">
                    <p className="font-pixel text-[9px] text-stone-500 dark:text-orange-200/70 uppercase tracking-wider">
                      KODE PEMBAYARAN / REF
                    </p>
                    <div className="flex items-center justify-center gap-2">
                      <code className="px-3.5 py-2 bg-white dark:bg-autumn-900 border border-orange-200 dark:border-autumn-700 rounded-xl font-mono text-sm font-bold text-stone-900 dark:text-white break-all">
                        {order.payment_ref}
                      </code>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => copyToClipboard(order.payment_ref)}
                        aria-label="Salin kode"
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="inline-flex items-center gap-1.5 text-amber-700 dark:text-amber-300 bg-amber-100/80 dark:bg-amber-500/15 border border-amber-300/60 px-3 py-1 rounded-full font-pixel text-[10px]">
                      <Clock className="h-3.5 w-3.5" />
                      <span>{countdown || "..."}</span>
                    </div>
                  </div>
                )}

                <Button
                  variant="gold"
                  size="lg"
                  className="w-full"
                  onClick={handleSimulatePay}
                  disabled={simulating}
                >
                  {simulating ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Zap className="h-4 w-4" />
                  )}
                  {simulating ? "Memproses..." : "Simulasi Bayar Lunas (Sandbox)"}
                </Button>

                <p className="flex items-center justify-center gap-1.5 text-[11px] text-stone-500 dark:text-orange-200/60">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                  Status terupdate otomatis setiap 5 detik.
                </p>
              </CardContent>
            </Card>
          )}

          {isSuccess && (
            <Card className="border-emerald-400 dark:border-emerald-500/50 bg-gradient-to-b from-emerald-50/70 to-white dark:from-emerald-950/30 dark:to-autumn-900">
              <CardContent className="p-6 text-center space-y-3">
                <div className="w-16 h-12 mx-auto">
                  <PixelWalkingFox className="w-full h-full" />
                </div>
                <p className="font-pixel text-xs uppercase text-emerald-700 dark:text-emerald-300">
                  ★ QUEST SELESAI! TOP-UP BERHASIL
                </p>
                <p className="text-xs text-stone-600 dark:text-orange-100/80">
                  Item telah dikirim otomatis ke akun Anda. Selamat bermain!
                </p>
                {order.supplier_sn && (
                  <div className="terra-slot p-3 text-center">
                    <p className="font-pixel text-[8px] uppercase text-stone-500 dark:text-orange-200/60 mb-1">
                      SERIAL NUMBER (SN)
                    </p>
                    <p className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-300 break-all">
                      {order.supplier_sn}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Back to Home Card */}
          <div className="terra-panel p-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <img
                src="/images/fox-icon.png"
                alt="KyoutaStore"
                className="w-8 h-8 object-contain"
              />
              <span className="text-xs font-medium text-stone-600 dark:text-orange-100/80">
                Ingin top-up game lain?
              </span>
            </div>
            <Button asChild variant="outline" size="sm">
              <Link href="/">
                <ArrowLeft className="h-3.5 w-3.5" />
                Beranda
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
