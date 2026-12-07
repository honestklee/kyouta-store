"use client";

import React, { useEffect, useState, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/components/ui/toast";
import { Loader2, Save, Eye, EyeOff, Copy, Webhook, Plug, CreditCard } from "lucide-react";

interface ApiIntegration {
  id: string;
  provider_type: string;
  provider_name: string;
  api_key: string;
  secret_key: string;
  merchant_code: string;
  webhook_secret: string;
  is_active: boolean;
  is_sandbox: boolean;
}

export default function ApiConnectionsPage() {
  const { addToast } = useToast();
  const [integrations, setIntegrations] = useState<ApiIntegration[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [showSecrets, setShowSecrets] = useState<Record<string, boolean>>({});

  const siteUrl = typeof window !== "undefined" ? window.location.origin : "";
  const webhookUrl = `${siteUrl}/api/webhook/payment`;

  const fetchIntegrations = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/api-integrations");
      const data = await res.json();
      if (data.success) setIntegrations(data.data || []);
    } catch {
      addToast("Gagal memuat data API", "error");
    } finally {
      setLoading(false);
    }
  }, [addToast]);

  useEffect(() => {
    fetchIntegrations();
  }, [fetchIntegrations]);

  const handleSave = async (integration: ApiIntegration) => {
    setSavingId(integration.id);
    try {
      const res = await fetch("/api/admin/api-integrations", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(integration),
      });
      const data = await res.json();
      if (data.success) {
        addToast(`${integration.provider_name} berhasil disimpan!`, "success");
        fetchIntegrations();
      } else {
        addToast(data.error || "Gagal menyimpan", "error");
      }
    } catch {
      addToast("Terjadi kesalahan", "error");
    } finally {
      setSavingId(null);
    }
  };

  const updateIntegration = (id: string, field: string, value: string | boolean) => {
    setIntegrations((prev) =>
      prev.map((i) => (i.id === id ? { ...i, [field]: value } : i))
    );
  };

  const copyWebhook = () => {
    navigator.clipboard.writeText(webhookUrl);
    addToast("Webhook URL disalin!", "info");
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-brand-600 dark:text-brand-400" />
      </div>
    );
  }

  const suppliers = integrations.filter((i) => i.provider_type === "supplier");
  const payments = integrations.filter((i) => i.provider_type === "payment");

  const renderCard = (integration: ApiIntegration) => {
    const isShown = showSecrets[integration.id] || false;

    return (
      <Card
        key={integration.id}
        className={
          integration.is_active
            ? "border-emerald-300 dark:border-emerald-500/40 ring-1 ring-emerald-500/20"
            : ""
        }
      >
        <CardHeader className="pb-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <CardTitle className="uppercase">{integration.provider_name}</CardTitle>
              {integration.is_active && <Badge variant="mint">Aktif</Badge>}
              {integration.is_sandbox && <Badge variant="gold">Sandbox</Badge>}
            </div>

            <div className="flex items-center gap-5">
              <label className="flex items-center gap-2 cursor-pointer">
                <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  Mode Sandbox
                </span>
                <Switch
                  checked={integration.is_sandbox}
                  onCheckedChange={(v) => updateIntegration(integration.id, "is_sandbox", v)}
                />
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  Aktifkan
                </span>
                <Switch
                  checked={integration.is_active}
                  onCheckedChange={(v) => updateIntegration(integration.id, "is_active", v)}
                />
              </label>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {["api_key", "secret_key", "merchant_code", "webhook_secret"].map((field) => (
              <div key={field}>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5 capitalize">
                  {field.replace(/_/g, " ")}
                </label>
                <div className="flex gap-2">
                  <Input
                    type={isShown ? "text" : "password"}
                    placeholder={`Masukkan ${field.replace(/_/g, " ")}`}
                    value={(integration as unknown as Record<string, string>)[field] || ""}
                    onChange={(e) => updateIntegration(integration.id, field, e.target.value)}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() =>
                      setShowSecrets((p) => ({ ...p, [integration.id]: !isShown }))
                    }
                    aria-label="Toggle visibility"
                  >
                    {isShown ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-1">
            <Button
              size="sm"
              onClick={() => handleSave(integration)}
              disabled={savingId === integration.id}
            >
              {savingId === integration.id ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Save className="h-3.5 w-3.5" />
              )}
              Simpan Perubahan
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">
          Koneksi API (Plug & Play)
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Hubungkan API Supplier dan Payment Gateway atau gunakan mode Sandbox untuk simulasi.
        </p>
      </div>

      {/* Webhook URL */}
      <Card className="border-brand-200 dark:border-brand-500/30 bg-brand-50/40 dark:bg-brand-950/20">
        <CardContent className="p-5">
          <div className="flex items-center gap-2 text-brand-700 dark:text-brand-300 font-display text-sm font-bold mb-2">
            <Webhook className="h-4 w-4" />
            <span>Webhook Callback URL</span>
          </div>
          <div className="flex items-center gap-2">
            <code className="flex-1 px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl font-mono text-xs text-slate-800 dark:text-slate-200 break-all">
              {webhookUrl}
            </code>
            <Button variant="outline" size="icon" onClick={copyWebhook} aria-label="Copy Webhook URL">
              <Copy className="h-4 w-4" />
            </Button>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
            Tempelkan URL di atas ke pengaturan Callback/Webhook di dashboard Payment Gateway Anda.
          </p>
        </CardContent>
      </Card>

      {/* Suppliers */}
      <div className="space-y-3">
        <h2 className="font-display text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Plug className="h-4 w-4 text-brand-600 dark:text-brand-400" />
          Supplier (Penyedia Item Game)
        </h2>
        <div className="space-y-4">{suppliers.map(renderCard)}</div>
      </div>

      <Separator />

      {/* Payments */}
      <div className="space-y-3">
        <h2 className="font-display text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <CreditCard className="h-4 w-4 text-brand-600 dark:text-brand-400" />
          Payment Gateway (Gerbang Pembayaran)
        </h2>
        <div className="space-y-4">{payments.map(renderCard)}</div>
      </div>
    </div>
  );
}
