"use client";

import React, { useEffect, useState, useCallback } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { formatRupiah, getStatusColor, getStatusLabel } from "@/lib/utils";
import { Loader2, RefreshCw, ChevronLeft, ChevronRight, ClipboardList } from "lucide-react";

interface Order {
  id: string;
  invoice_number: string;
  status: string;
  total_price: number;
  selling_price: number;
  base_price: number;
  admin_fee: number;
  payment_method: string;
  user_identifier: Record<string, string>;
  nickname: string;
  supplier_sn: string;
  created_at: string;
  games: { name: string; slug: string } | null;
  products: { name: string } | null;
}

const STATUS_FILTERS = [
  { value: "all", label: "Semua" },
  { value: "pending", label: "Pending" },
  { value: "paid", label: "Dibayar" },
  { value: "processing", label: "Diproses" },
  { value: "success", label: "Sukses" },
  { value: "failed", label: "Gagal" },
  { value: "expired", label: "Expired" },
];

const PAGE_SIZE = 10;

export default function TransactionsPage() {
  const { addToast } = useToast();
  const [orders, setOrders] = useState<Order[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(0);
  const [resendingId, setResendingId] = useState<string | null>(null);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        limit: String(PAGE_SIZE),
        offset: String(page * PAGE_SIZE),
        ...(statusFilter !== "all" ? { status: statusFilter } : {}),
      });
      const res = await fetch(`/api/admin/orders?${params}`);
      const data = await res.json();
      if (data.success) {
        setOrders(data.data || []);
        setTotal(data.total || 0);
      }
    } catch {
      addToast("Gagal memuat transaksi", "error");
    } finally {
      setLoading(false);
    }
  }, [statusFilter, page, addToast]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const handleResend = async (orderId: string) => {
    setResendingId(orderId);
    try {
      const res = await fetch("/api/admin/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ order_id: orderId }),
      });
      const data = await res.json();
      if (data.success) {
        addToast("Order berhasil dikirim ulang!", "success");
        fetchOrders();
      } else {
        addToast(data.error || "Gagal resend", "error");
      }
    } catch {
      addToast("Terjadi kesalahan", "error");
    } finally {
      setResendingId(null);
    }
  };

  const totalPages = Math.ceil(total / PAGE_SIZE);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">
          Riwayat Transaksi
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Pantau seluruh pesanan pelanggan dan kirim ulang pesanan secara manual jika diperlukan.
        </p>
      </div>

      {/* Status Filter */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {STATUS_FILTERS.map((sf) => (
          <button
            key={sf.value}
            onClick={() => {
              setStatusFilter(sf.value);
              setPage(0);
            }}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
              statusFilter === sf.value
                ? "bg-brand-600 dark:bg-brand-500 text-white shadow-sm"
                : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800"
            }`}
          >
            {sf.label}
          </button>
        ))}
      </div>

      {/* Table */}
      <Card>
        <CardContent className="p-0">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-6 w-6 animate-spin text-brand-600 dark:text-brand-400" />
            </div>
          ) : orders.length === 0 ? (
            <div className="text-center py-12 space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-400 flex items-center justify-center mx-auto">
                <ClipboardList className="h-6 w-6" />
              </div>
              <p className="font-body text-sm text-slate-500 dark:text-slate-400">
                Belum ada transaksi
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full font-body text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider">
                    <th className="text-left py-3 px-4 font-semibold">Invoice</th>
                    <th className="text-left py-3 px-4 font-semibold">Game</th>
                    <th className="text-left py-3 px-4 font-semibold">Produk</th>
                    <th className="text-left py-3 px-4 font-semibold">User ID</th>
                    <th className="text-right py-3 px-4 font-semibold">Total</th>
                    <th className="text-center py-3 px-4 font-semibold">Status</th>
                    <th className="text-left py-3 px-4 font-semibold">Waktu</th>
                    <th className="text-center py-3 px-4 font-semibold">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {orders.map((order) => (
                    <tr
                      key={order.id}
                      className="hover:bg-slate-50/70 dark:hover:bg-slate-800/50 transition-colors"
                    >
                      <td className="py-3 px-4 font-mono text-xs font-semibold text-slate-900 dark:text-white">
                        {order.invoice_number}
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-700 dark:text-slate-300">
                        {order.games?.name || "-"}
                      </td>
                      <td className="py-3 px-4 text-xs font-medium text-slate-900 dark:text-white">
                        {order.products?.name || "-"}
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-600 dark:text-slate-300">
                        {Object.values(order.user_identifier || {}).join(" • ")}
                      </td>
                      <td className="py-3 px-4 text-right text-xs font-bold text-slate-900 dark:text-white">
                        {formatRupiah(order.total_price)}
                      </td>
                      <td className="py-3 px-4 text-center">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${getStatusColor(
                            order.status
                          )}`}
                        >
                          {getStatusLabel(order.status)}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-500 dark:text-slate-400">
                        {new Date(order.created_at).toLocaleString("id-ID")}
                      </td>
                      <td className="py-3 px-4 text-center">
                        {["failed", "paid", "processing"].includes(order.status) && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleResend(order.id)}
                            disabled={resendingId === order.id}
                            title="Kirim Ulang ke Supplier"
                          >
                            {resendingId === order.id ? (
                              <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            ) : (
                              <RefreshCw className="h-3.5 w-3.5" />
                            )}
                          </Button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="font-body text-xs text-slate-500 dark:text-slate-400">
            Halaman {page + 1} dari {totalPages} ({total} transaksi)
          </p>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              disabled={page === 0}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
              disabled={page >= totalPages - 1}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
