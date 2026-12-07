"use client";

import React, { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { Loader2, Save, Store, Eye } from "lucide-react";

interface StoreSettings {
  store_name: string;
  tagline: string;
  logo_url: string;
  banner_url: string;
  whatsapp_cs: string;
  default_margin_percent: number;
  meta_description: string;
}

export default function SettingsPage() {
  const { addToast } = useToast();
  const [settings, setSettings] = useState<StoreSettings>({
    store_name: "",
    tagline: "",
    logo_url: "",
    banner_url: "",
    whatsapp_cs: "",
    default_margin_percent: 10,
    meta_description: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function fetchSettings() {
      try {
        const res = await fetch("/api/admin/store-settings");
        const data = await res.json();
        if (data.success && data.data) {
          setSettings(data.data);
        }
      } catch {
        addToast("Gagal memuat pengaturan", "error");
      } finally {
        setLoading(false);
      }
    }
    fetchSettings();
  }, [addToast]);

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/store-settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      const data = await res.json();
      if (data.success) {
        addToast("Pengaturan toko berhasil disimpan!", "success");
      } else {
        addToast(data.error || "Gagal menyimpan", "error");
      }
    } catch {
      addToast("Terjadi kesalahan", "error");
    } finally {
      setSaving(false);
    }
  };

  const updateField = (field: keyof StoreSettings, value: string | number) => {
    setSettings((prev) => ({ ...prev, [field]: value }));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-brand-600 dark:text-brand-400" />
      </div>
    );
  }

  const fields: {
    key: keyof StoreSettings;
    label: string;
    placeholder: string;
    helper?: string;
    type?: string;
  }[] = [
    { key: "store_name", label: "Nama Toko", placeholder: "KyoutaStore" },
    { key: "tagline", label: "Tagline / Promo Banner", placeholder: "Top-up game instan..." },
    { key: "logo_url", label: "Logo URL", placeholder: "https://..." },
    { key: "banner_url", label: "Banner Promo URL", placeholder: "https://..." },
    {
      key: "whatsapp_cs",
      label: "Nomor WhatsApp CS",
      placeholder: "6281234567890",
      helper: "Gunakan kode negara tanpa tanda + (contoh: 6281234567890)",
    },
    {
      key: "default_margin_percent",
      label: "Margin Keuntungan Default (%)",
      placeholder: "10",
      helper: "Otomatis diterapkan saat melakukan Sync Produk dari supplier",
      type: "number",
    },
    {
      key: "meta_description",
      label: "Deskripsi SEO",
      placeholder: "Top up game online murah, cepat, dan terpercaya...",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">
          Pengaturan Toko
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Sesuaikan identitas merek, kontak layanan pelanggan, dan margin profit toko Anda.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Store className="h-5 w-5 text-brand-600 dark:text-brand-400" />
              Identitas White-Label
            </CardTitle>
            <CardDescription>
              Perubahan akan langsung diterapkan pada tampilan publik toko Anda.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {fields.map((field) => (
              <div key={field.key}>
                <label className="block font-body text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  {field.label}
                </label>
                <Input
                  type={field.type || "text"}
                  placeholder={field.placeholder}
                  value={String(settings[field.key] ?? "")}
                  onChange={(e) =>
                    updateField(
                      field.key,
                      field.type === "number"
                        ? Number(e.target.value)
                        : e.target.value
                    )
                  }
                />
                {field.helper && (
                  <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
                    {field.helper}
                  </p>
                )}
              </div>
            ))}

            <div className="pt-2">
              <Button
                size="lg"
                className="w-full sm:w-auto"
                onClick={handleSave}
                disabled={saving}
              >
                {saving ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Save className="h-4 w-4" />
                )}
                {saving ? "Menyimpan..." : "Simpan Pengaturan"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Live Preview */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sm">
                <Eye className="h-4 w-4 text-brand-600 dark:text-brand-400" />
                Pratinjau Toko
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-gradient-to-b from-brand-50/70 to-white dark:from-slate-800 dark:to-slate-900 p-6 text-center space-y-2">
                <p className="font-display text-lg font-extrabold text-slate-900 dark:text-white">
                  {settings.store_name || "Nama Toko Anda"}
                </p>
                <p className="text-xs font-medium text-brand-600 dark:text-brand-300 bg-brand-50 dark:bg-brand-500/15 inline-block px-3 py-1 rounded-full">
                  {settings.tagline || "Tagline toko Anda"}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 pt-2">
                  {settings.meta_description || "Deskripsi singkat toko"}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
