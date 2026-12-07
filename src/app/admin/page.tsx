"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatRupiah, getStatusColor, getStatusLabel } from "@/lib/utils";
import { Loader2, TrendingUp, ShoppingCart, Package, Coins } from "lucide-react";

interface Stats {
  totalOrders: number;
  revenue: number;
  todayOrders: number;
  activeProducts: number;
}

interface RecentOrder {
  id: string;
  invoice_number: string;
  status: string;
  total_price: number;
  created_at: string;
  games: { name: string } | null;
  products: { name: string } | null;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [recentOrders, setRecentOrders] = useState<RecentOrder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [ordersRes, productsRes] = await Promise.all([
          fetch("/api/admin/orders?limit=5"),
          fetch("/api/admin/products"),
        ]);

        const ordersData = await ordersRes.json();
        const productsData = await productsRes.json();

        const orders = ordersData.data || [];
        const products = productsData.data || [];

        const today = new Date().toISOString().split("T")[0];
        const todayOrders = orders.filter(
          (o: RecentOrder) => o.created_at?.startsWith(today)
        );

        const successOrders = orders.filter(
          (o: RecentOrder) => o.status === "success"
        );
        const revenue = successOrders.reduce(
          (sum: number, o: RecentOrder) => sum + Number(o.total_price),
          0
        );

        setStats({
          totalOrders: ordersData.total || orders.length,
          revenue,
          todayOrders: todayOrders.length,
          activeProducts: products.filter(
            (p: { is_active: boolean }) => p.is_active
          ).length,
        });

        setRecentOrders(orders.slice(0, 5));
      } catch (err) {
        console.error("Dashboard fetch error:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-brand-600 dark:text-brand-400" />
      </div>
    );
  }

  const statCards = [
    {
      icon: ShoppingCart,
      label: "Total Transaksi",
      value: String(stats?.totalOrders || 0),
      color: "text-brand-600 dark:text-brand-400",
      bg: "bg-brand-50 dark:bg-brand-500/15",
    },
    {
      icon: Coins,
      label: "Total Pendapatan",
      value: formatRupiah(stats?.revenue || 0),
      color: "text-emerald-600 dark:text-emerald-400",
      bg: "bg-emerald-50 dark:bg-emerald-500/15",
    },
    {
      icon: TrendingUp,
      label: "Transaksi Hari Ini",
      value: String(stats?.todayOrders || 0),
      color: "text-sky-600 dark:text-sky-400",
      bg: "bg-sky-50 dark:bg-sky-500/15",
    },
    {
      icon: Package,
      label: "Produk Aktif",
      value: String(stats?.activeProducts || 0),
      color: "text-amber-600 dark:text-amber-400",
      bg: "bg-amber-50 dark:bg-amber-500/15",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">
          Ringkasan Toko
        </h1>
        <p className="font-body text-sm text-slate-500 dark:text-slate-400 mt-1">
          Pantau performa penjualan dan aktivitas transaksi toko Anda secara real-time.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-5 flex items-center gap-4">
              <div
                className={`w-12 h-12 rounded-2xl ${stat.bg} flex items-center justify-center flex-shrink-0`}
              >
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {stat.label}
                </p>
                <p className="font-display text-xl font-bold text-slate-900 dark:text-white truncate mt-0.5">
                  {stat.value}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Orders */}
      <Card>
        <CardHeader>
          <CardTitle>Transaksi Terbaru</CardTitle>
        </CardHeader>
        <CardContent>
          {recentOrders.length === 0 ? (
            <p className="text-center py-10 text-sm text-slate-500 dark:text-slate-400">
              Belum ada transaksi yang tercatat.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full font-body text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider">
                    <th className="text-left py-3 px-4 font-semibold">Invoice</th>
                    <th className="text-left py-3 px-4 font-semibold">Game</th>
                    <th className="text-left py-3 px-4 font-semibold">Total</th>
                    <th className="text-left py-3 px-4 font-semibold">Status</th>
                    <th className="text-left py-3 px-4 font-semibold">Waktu</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {recentOrders.map((order) => (
                    <tr
                      key={order.id}
                      className="hover:bg-slate-50/70 dark:hover:bg-slate-800/50 transition-colors"
                    >
                      <td className="py-3 px-4 font-mono text-xs font-semibold text-slate-900 dark:text-white">
                        {order.invoice_number}
                      </td>
                      <td className="py-3 px-4 text-slate-700 dark:text-slate-300">
                        {order.games?.name || "-"}
                      </td>
                      <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white">
                        {formatRupiah(order.total_price)}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getStatusColor(
                            order.status
                          )}`}
                        >
                          {getStatusLabel(order.status)}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-500 dark:text-slate-400">
                        {new Date(order.created_at).toLocaleString("id-ID")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
