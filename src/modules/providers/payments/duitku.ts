import type { PaymentAdapter, InvoiceRequest, InvoiceResult, WebhookVerifyResult } from "./types";
import { createHash } from "crypto";

export class DuitkuPayment implements PaymentAdapter {
  name = "duitku";
  private merchantCode: string;
  private apiKey: string;

  constructor() {
    this.merchantCode = process.env.DUITKU_MERCHANT_CODE || "";
    this.apiKey = process.env.DUITKU_API_KEY || "";
  }

  private getBaseUrl(): string {
    return "https://sandbox.duitku.com/webapi/api/merchant/v2/inquiry";
  }

  async createInvoice(req: InvoiceRequest): Promise<InvoiceResult> {
    const timestamp = Date.now();
    const signature = createHash("md5")
      .update(this.merchantCode + req.invoice_number + String(req.amount) + this.apiKey)
      .digest("hex");

    const payload = {
      merchantCode: this.merchantCode,
      paymentAmount: req.amount,
      merchantOrderId: req.invoice_number,
      productDetails: req.item_name,
      email: req.customer_email || "customer@email.com",
      paymentMethod: req.payment_method,
      customerVaName: req.customer_name || "Customer",
      callbackUrl: req.callback_url,
      returnUrl: req.return_url,
      signature,
      expiryPeriod: Math.floor((req.expired_time || 86400) / 60),
    };

    const res = await fetch(this.getBaseUrl(), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Duitku error ${res.status}: ${errText}`);
    }

    const data = await res.json();

    return {
      success: data.statusCode === "00",
      invoice_url: data.paymentUrl || undefined,
      pay_code: data.vaNumber || undefined,
      qr_url: data.qrString || undefined,
      expired_at: new Date(Date.now() + (req.expired_time || 86400) * 1000).toISOString(),
      ref_id: data.reference || req.invoice_number,
    };
  }

  async verifyWebhookSignature(_headers: Record<string, string>, body: string): Promise<WebhookVerifyResult> {
    try {
      const data = JSON.parse(body);
      const expectedSignature = createHash("md5")
        .update(this.merchantCode + String(data.amount) + data.merchantOrderId + this.apiKey)
        .digest("hex");

      return {
        valid: data.signature === expectedSignature,
        invoice_number: data.merchantOrderId || "",
        status: data.resultCode === "00" ? "paid" : "failed",
        amount: Number(data.amount) || 0,
      };
    } catch {
      return { valid: false, invoice_number: "", status: "failed", amount: 0 };
    }
  }
}
