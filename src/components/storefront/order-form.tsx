"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { formatRupiah } from "@/lib/utils";
import { PAYMENT_METHODS } from "@/lib/constants";
import { useToast } from "@/components/ui/toast";
import {
  Loader2,
  CheckCircle2,
  UserCheck,
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

interface RequiredField {
  field_name: string;
  label: string;
  placeholder: string;
  type: string;
}

interface Product {
  id: string;
  name: string;
  selling_price: number;
  base_price: number;
  description: string;
  category: string;
}

interface Game {
  id: string;
  name: string;
  slug: string;
  required_fields: RequiredField[];
}

interface OrderFormProps {
  game: Game;
  products: Product[];
}

export default function OrderForm({ game, products }: OrderFormProps) {
  const router = useRouter();
  const { addToast } = useToast();
  const [userFields, setUserFields] = useState<Record<string, string>>({});
  const [nickname, setNickname] = useState("");
  const [checkingNick, setCheckingNick] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedPayment, setSelectedPayment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFieldChange = (fieldName: string, value: string) => {
    setUserFields((prev) => ({ ...prev, [fieldName]: value }));
    if (nickname) setNickname("");
  };

  const handleCheckNickname = async () => {
    const userId = userFields.user_id || userFields.riot_id || "";
    if (!userId) {
      addToast("Masukkan User ID terlebih dahulu", "error");
      return;
    }
    setCheckingNick(true);
    try {
      const res = await fetch("/api/check-nickname", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          game_code: game.slug,
          user_id: userId,
          zone_id: userFields.zone_id || userFields.server || undefined,
        }),
      });
      const data = await res.json();
      if (data.success && data.data?.nickname) {
        setNickname(data.data.nickname);
        addToast(`Akun ditemukan: ${data.data.nickname}`, "success");
      } else {
        addToast("Nickname tidak ditemukan. Periksa kembali User ID Anda.", "error");
      }
    } catch {
      addToast("Gagal mengecek nickname", "error");
    } finally {
      setCheckingNick(false);
    }
  };

  const getAdminFee = () => {
    if (!selectedProduct || !selectedPayment) return 0;
    for (const group of PAYMENT_METHODS) {
      const method = group.methods.find((m) => m.code === selectedPayment);
      if (method) {
        return Math.ceil(
          method.fee_flat + (selectedProduct.selling_price * method.fee_percent) / 100
        );
      }
    }
    return 0;
  };

  const adminFee = getAdminFee();
  const totalPrice = selectedProduct ? selectedProduct.selling_price + adminFee : 0;

  const handleSubmit = async () => {
    const hasUserId = Object.values(userFields).some((v) => v.trim());
    if (!hasUserId) {
      addToast("Lengkapi data akun game Anda terlebih dahulu", "error");
      return;
    }
    if (!selectedProduct) {
      addToast("Pilih nominal item yang ingin dibeli", "error");
      return;
    }
    if (!selectedPayment) {
      addToast("Pilih metode pembayaran", "error");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          game_id: game.id,
          product_id: selectedProduct.id,
          user_identifier: userFields,
          nickname,
          payment_method: selectedPayment,
        }),
      });
      const data = await res.json();
      if (data.success) {
        addToast("Pesanan dibuat! Mengalihkan ke halaman pembayaran...", "success");
        router.push(`/invoice/${data.data.invoice_number}`);
      } else {
        addToast(data.error || "Gagal membuat pesanan", "error");
      }
    } catch {
      addToast("Terjadi kesalahan. Silakan coba lagi.", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Step 1: Account Data */}
      <Card>
        <CardHeader className="pb-4">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-500 to-amber-500 text-white font-pixel text-xs flex items-center justify-center flex-shrink-0 shadow-sm">
              1
            </span>
            <div>
              <CardTitle>Masukkan Data Akun</CardTitle>
              <CardDescription>
                Pastikan ID akun Anda benar sebelum melakukan pembelian
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {game.required_fields.map((field) => (
              <div
                key={field.field_name}
                className={game.required_fields.length === 1 ? "sm:col-span-2" : ""}
              >
                <label className="block font-pixel text-[10px] uppercase text-stone-700 dark:text-orange-200 mb-1.5">
                  {field.label}
                </label>
                <Input
                  placeholder={field.placeholder}
                  value={userFields[field.field_name] || ""}
                  onChange={(e) => handleFieldChange(field.field_name, e.target.value)}
                />
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleCheckNickname}
              disabled={checkingNick}
            >
              {checkingNick ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <UserCheck className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
              )}
              Cek Nickname
            </Button>
            {nickname && (
              <Badge variant="mint" className="py-1 px-3">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {nickname}
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Step 2: Select Product */}
      <Card>
        <CardHeader className="pb-4">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-500 to-amber-500 text-white font-pixel text-xs flex items-center justify-center flex-shrink-0 shadow-sm">
              2
            </span>
            <div>
              <CardTitle>Pilih Item / Nominal</CardTitle>
              <CardDescription>
                Pilih slot item diamond, UC, Robux, atau voucher yang diinginkan
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {products.map((product) => {
              const isSelected = selectedProduct?.id === product.id;
              return (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => setSelectedProduct(product)}
                  className={`relative text-left p-4 transition-all duration-150 ${
                    isSelected
                      ? "terra-slot-active"
                      : "terra-slot hover:border-brand-400 dark:hover:border-brand-400/70 hover:-translate-y-0.5"
                  }`}
                >
                  {isSelected ? (
                    <CheckCircle2 className="absolute top-3 right-3 h-4 w-4 text-brand-600 dark:text-brand-400" />
                  ) : (
                    <Sparkles className="absolute top-3 right-3 h-3.5 w-3.5 text-amber-400/70" />
                  )}
                  <p className="font-display text-sm font-bold text-stone-900 dark:text-white pr-5 leading-snug">
                    {product.name}
                  </p>
                  <p className="font-body text-sm font-bold text-brand-600 dark:text-amber-300 mt-1.5">
                    {formatRupiah(product.selling_price)}
                  </p>
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Step 3: Payment Method */}
      <Card>
        <CardHeader className="pb-4">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-500 to-amber-500 text-white font-pixel text-xs flex items-center justify-center flex-shrink-0 shadow-sm">
              3
            </span>
            <div>
              <CardTitle>Metode Pembayaran</CardTitle>
              <CardDescription>
                Pembayaran otomatis diverifikasi tanpa perlu konfirmasi manual
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-5">
          {PAYMENT_METHODS.map((group) => (
            <div key={group.group} className="space-y-2.5">
              <div>
                <p className="font-pixel text-[10px] uppercase text-stone-800 dark:text-orange-200">
                  {group.group}
                </p>
                <p className="text-[11px] text-stone-500 dark:text-orange-200/60">
                  {group.description}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {group.methods.map((method) => {
                  const isSelected = selectedPayment === method.code;
                  return (
                    <button
                      key={method.code}
                      type="button"
                      onClick={() => setSelectedPayment(method.code)}
                      className={`flex items-center justify-between p-3.5 text-left transition-all ${
                        isSelected
                          ? "terra-slot-active"
                          : "terra-slot hover:border-brand-400 dark:hover:border-brand-400/70"
                      }`}
                    >
                      <span className="font-body text-sm font-semibold text-stone-800 dark:text-orange-50">
                        {method.name}
                      </span>
                      <span className="font-pixel text-[9px] text-stone-500 dark:text-amber-300">
                        {method.fee_flat > 0
                          ? `+${formatRupiah(method.fee_flat)}`
                          : method.fee_percent > 0
                          ? `+${method.fee_percent}%`
                          : "GRATIS"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Step 4: Summary & Checkout */}
      <Card className="border-brand-300 dark:border-brand-500/50 bg-gradient-to-b from-white to-orange-50/50 dark:from-autumn-900 dark:to-autumn-850">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-brand-600 dark:text-brand-400" />
            <CardTitle>Ringkasan Pesanan</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {selectedProduct ? (
            <>
              <div className="flex justify-between text-sm">
                <span className="text-stone-500 dark:text-orange-200/70">Item Dipilih</span>
                <span className="font-semibold text-stone-900 dark:text-white">
                  {selectedProduct.name}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-stone-500 dark:text-orange-200/70">Harga Item</span>
                <span className="text-stone-900 dark:text-orange-100">
                  {formatRupiah(selectedProduct.selling_price)}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-stone-500 dark:text-orange-200/70">Biaya Admin</span>
                <span className="text-stone-900 dark:text-orange-100">
                  {selectedPayment ? formatRupiah(adminFee) : "-"}
                </span>
              </div>
              <Separator />
              <div className="flex justify-between items-center pt-1">
                <span className="font-pixel text-xs text-stone-900 dark:text-white">
                  TOTAL BAYAR
                </span>
                <span className="font-body text-xl font-extrabold text-brand-600 dark:text-amber-300">
                  {formatRupiah(totalPrice)}
                </span>
              </div>
            </>
          ) : (
            <p className="text-sm text-stone-500 dark:text-orange-200/70 py-2">
              Pilih slot item dan metode pembayaran untuk melihat rincian total.
            </p>
          )}

          <Button
            size="lg"
            className="w-full mt-2"
            onClick={handleSubmit}
            disabled={isSubmitting || !selectedProduct || !selectedPayment}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Memproses...
              </>
            ) : (
              <>
                Bayar Sekarang
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </Button>

          <p className="flex items-center justify-center gap-1.5 text-[11px] text-stone-500 dark:text-orange-200/60 pt-1">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
            Transaksi aman & terenkripsi. Item dikirim otomatis setelah pembayaran.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
