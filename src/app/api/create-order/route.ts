import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { getPaymentAdapter } from "@/modules/providers/payments";
import { generateInvoiceNumber } from "@/lib/utils";
import { PAYMENT_METHODS } from "@/lib/constants";
import {
  DEMO_GAMES,
  demoOrdersStore,
  getDemoProducts,
  isSupabaseConfigured,
} from "@/lib/demo-data";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { game_id, product_id, user_identifier, nickname, payment_method } = body;

    if (!game_id || !product_id || !user_identifier || !payment_method) {
      return NextResponse.json(
        { success: false, error: "Semua field wajib diisi" },
        { status: 400 }
      );
    }

    const calcAdminFee = (sellingPrice: number) => {
      for (const group of PAYMENT_METHODS) {
        const method = group.methods.find((m) => m.code === payment_method);
        if (method) {
          return Math.ceil(method.fee_flat + (sellingPrice * method.fee_percent) / 100);
        }
      }
      return 0;
    };

    // Demo fallback mode when Supabase is not configured
    if (!isSupabaseConfigured()) {
      const game = DEMO_GAMES.find((g) => g.id === game_id);
      const products = await getDemoProducts(game_id);
      const product = products.find((p) => p.id === product_id);

      if (!game || !product) {
        return NextResponse.json(
          { success: false, error: "Produk atau game tidak ditemukan" },
          { status: 404 }
        );
      }

      const sellingPrice = Number(product.selling_price);
      const adminFee = calcAdminFee(sellingPrice);
      const totalPrice = sellingPrice + adminFee;
      const invoiceNumber = generateInvoiceNumber();

      const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
      const paymentAdapter = getPaymentAdapter("sandbox");
      const invoiceResult = await paymentAdapter.createInvoice({
        invoice_number: invoiceNumber,
        amount: totalPrice,
        payment_method,
        item_name: `${game.name} - ${product.name}`,
        callback_url: `${siteUrl}/api/webhook/payment`,
        return_url: `${siteUrl}/invoice/${invoiceNumber}`,
        expired_time: 86400,
      });

      demoOrdersStore.set(invoiceNumber, {
        id: `demo-order-${invoiceNumber}`,
        invoice_number: invoiceNumber,
        game_id,
        product_id,
        user_identifier,
        nickname: nickname || "",
        payment_method,
        payment_provider: "sandbox",
        supplier_provider: "sandbox",
        base_price: Number(product.base_price),
        selling_price: sellingPrice,
        admin_fee: adminFee,
        total_price: totalPrice,
        status: "pending",
        payment_ref: invoiceResult.ref_id,
        supplier_ref: "",
        supplier_sn: "",
        paid_at: null,
        completed_at: null,
        expired_at: invoiceResult.expired_at,
        created_at: new Date().toISOString(),
        games: { name: game.name, slug: game.slug, image_url: game.image_url },
        products: {
          name: product.name,
          description: product.description,
          supplier_product_code: product.supplier_product_code,
        },
      });

      return NextResponse.json({
        success: true,
        demo: true,
        data: {
          invoice_number: invoiceNumber,
          total_price: totalPrice,
          selling_price: sellingPrice,
          admin_fee: adminFee,
          payment: {
            provider: "sandbox",
            invoice_url: invoiceResult.invoice_url,
            pay_code: invoiceResult.pay_code,
            qr_url: invoiceResult.qr_url,
            expired_at: invoiceResult.expired_at,
            ref_id: invoiceResult.ref_id,
          },
        },
      });
    }

    const supabase = createAdminClient();

    const { data: product, error: prodErr } = await supabase
      .from("products")
      .select("*, games(*)")
      .eq("id", product_id)
      .eq("is_active", true)
      .single();

    if (prodErr || !product) {
      return NextResponse.json(
        { success: false, error: "Produk tidak ditemukan atau tidak aktif" },
        { status: 404 }
      );
    }

    const sellingPrice = Number(product.selling_price);
    const adminFee = calcAdminFee(sellingPrice);
    const totalPrice = sellingPrice + adminFee;
    const invoiceNumber = generateInvoiceNumber();

    const { data: paymentIntegration } = await supabase
      .from("api_integrations")
      .select("*")
      .eq("provider_type", "payment")
      .eq("is_active", true)
      .single();

    if (!paymentIntegration) {
      return NextResponse.json(
        { success: false, error: "Tidak ada payment gateway aktif" },
        { status: 500 }
      );
    }

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
    const paymentAdapter = getPaymentAdapter(paymentIntegration.provider_name);

    const invoiceResult = await paymentAdapter.createInvoice({
      invoice_number: invoiceNumber,
      amount: totalPrice,
      payment_method,
      item_name: `${product.games?.name} - ${product.name}`,
      callback_url: `${siteUrl}/api/webhook/payment`,
      return_url: `${siteUrl}/invoice/${invoiceNumber}`,
      expired_time: 86400,
    });

    const { data: supplierIntegration } = await supabase
      .from("api_integrations")
      .select("provider_name")
      .eq("provider_type", "supplier")
      .eq("is_active", true)
      .single();

    const { error: orderErr } = await supabase.from("orders").insert({
      invoice_number: invoiceNumber,
      game_id,
      product_id,
      user_identifier,
      nickname: nickname || "",
      payment_method,
      payment_provider: paymentIntegration.provider_name,
      supplier_provider: supplierIntegration?.provider_name || "sandbox",
      base_price: Number(product.base_price),
      selling_price: sellingPrice,
      admin_fee: adminFee,
      total_price: totalPrice,
      status: "pending",
      payment_ref: invoiceResult.ref_id,
      expired_at: invoiceResult.expired_at,
    });

    if (orderErr) {
      throw new Error(`Failed to create order: ${orderErr.message}`);
    }

    return NextResponse.json({
      success: true,
      data: {
        invoice_number: invoiceNumber,
        total_price: totalPrice,
        selling_price: sellingPrice,
        admin_fee: adminFee,
        payment: {
          provider: paymentIntegration.provider_name,
          invoice_url: invoiceResult.invoice_url,
          pay_code: invoiceResult.pay_code,
          qr_url: invoiceResult.qr_url,
          expired_at: invoiceResult.expired_at,
          ref_id: invoiceResult.ref_id,
        },
      },
    });
  } catch (err) {
    console.error("Create order error:", err);
    return NextResponse.json(
      { success: false, error: String(err) },
      { status: 500 }
    );
  }
}
