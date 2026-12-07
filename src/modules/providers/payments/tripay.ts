import type { PaymentAdapter, InvoiceRequest, InvoiceResult, WebhookVerifyResult } from "./types";
import { createHmac } from "crypto";

export class TripayPayment implements PaymentAdapter {
  name = "tripay";
  private apiKey: string;
  private privateKey: string;
  private merchantCode: string;

  constructor() {
    this.apiKey = process.env.TRIPAY_API_KEY || "";
    this.privateKey = process.env.TRIPAY_PRIVATE_KEY || "";
    this.merchantCode = process.env.TRIPAY_MERCHANT_CODE || "";
  }

  private generateSignature(merchantRef: string, amount: number): string {
    return createHmac("sha256", this.privateKey)
      .update(this.merchantCode + merchantRef + String(amount))
      .digest("hex");
  }

  async createInvoice(req: InvoiceRequest): Promise<InvoiceResult> {
    const signature = this.generateSignature(req.invoice_number, req.amount);
    const expiry = Math.floor(Date.now() / 1000) + (req.expired_time || 86400);

    const payload = {
      method: req.payment_method,
      merchant_ref: req.invoice_number,
      amount: req.amount,
      customer_name: req.customer_name || "Customer",
      customer_email: req.customer_email || "customer@email.com",
      order_items: [
        {
          sku: req.invoice_number,
          name: req.item_name,
          price: req.amount,
          quantity: 1,
        },
      ],
      callback_url: req.callback_url,
      return_url: req.return_url,
      expired_time: expiry,
      signature,
    };

    const res = await fetch("https://tripay.co.id/api/transaction/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Tripay error ${res.status}: ${errText}`);
    }

    const data = await res.json();
    const trx = data.data || {};

    return {
      success: data.success === true,
      invoice_url: trx.checkout_url || undefined,
      pay_code: trx.pay_code || undefined,
      qr_url: trx.qr_url || undefined,
      expired_at: new Date(trx.expired_time * 1000).toISOString(),
      ref_id: trx.reference || "",
    };
  }

  async verifyWebhookSignature(headers: Record<string, string>, body: string): Promise<WebhookVerifyResult> {
    try {
      const callbackSignature = headers["x-callback-signature"] || "";
      const computedSignature = createHmac("sha256", this.privateKey)
        .update(body)
        .digest("hex");

      const data = JSON.parse(body);

      return {
        valid: callbackSignature === computedSignature,
        invoice_number: data.merchant_ref || "",
        status: data.status === "PAID" ? "paid" : data.status === "EXPIRED" ? "expired" : "failed",
        amount: data.total_amount || 0,
      };
    } catch {
      return { valid: false, invoice_number: "", status: "failed", amount: 0 };
    }
  }
}
