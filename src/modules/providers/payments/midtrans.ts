import type { PaymentAdapter, InvoiceRequest, InvoiceResult, WebhookVerifyResult } from "./types";
import { createHash } from "crypto";

export class MidtransPayment implements PaymentAdapter {
  name = "midtrans";
  private serverKey: string;
  private clientKey: string;
  private isProduction: boolean;

  constructor() {
    this.serverKey = process.env.MIDTRANS_SERVER_KEY || "";
    this.clientKey = process.env.MIDTRANS_CLIENT_KEY || "";
    this.isProduction = process.env.MIDTRANS_IS_PRODUCTION === "true";
  }

  private getBaseUrl(): string {
    return this.isProduction
      ? "https://app.midtrans.com/snap/v1/transactions"
      : "https://app.sandbox.midtrans.com/snap/v1/transactions";
  }

  private getAuthHeader(): string {
    return `Basic ${Buffer.from(this.serverKey + ":").toString("base64")}`;
  }

  async createInvoice(req: InvoiceRequest): Promise<InvoiceResult> {
    const payload = {
      transaction_details: {
        order_id: req.invoice_number,
        gross_amount: req.amount,
      },
      item_details: [
        {
          id: req.invoice_number,
          name: req.item_name,
          price: req.amount,
          quantity: 1,
        },
      ],
      customer_details: {
        email: req.customer_email || "customer@email.com",
        first_name: req.customer_name || "Customer",
      },
      callbacks: {
        finish: req.return_url,
      },
    };

    const res = await fetch(this.getBaseUrl(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: this.getAuthHeader(),
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Midtrans error ${res.status}: ${errText}`);
    }

    const data = await res.json();

    return {
      success: !!data.redirect_url || !!data.token,
      invoice_url: data.redirect_url || undefined,
      pay_code: data.token || undefined,
      qr_url: undefined,
      expired_at: new Date(Date.now() + (req.expired_time || 86400) * 1000).toISOString(),
      ref_id: req.invoice_number,
    };
  }

  async verifyWebhookSignature(_headers: Record<string, string>, body: string): Promise<WebhookVerifyResult> {
    try {
      const data = JSON.parse(body);
      const orderId = data.order_id || "";
      const statusCode = data.status_code || "";
      const grossAmount = data.gross_amount || "";
      const signatureKey = data.signature_key || "";

      const expectedSignature = createHash("sha512")
        .update(orderId + statusCode + grossAmount + this.serverKey)
        .digest("hex");

      const transactionStatus = data.transaction_status || "";
      let status: "paid" | "expired" | "failed" = "failed";
      if (["capture", "settlement"].includes(transactionStatus)) {
        status = "paid";
      } else if (transactionStatus === "expire") {
        status = "expired";
      }

      return {
        valid: signatureKey === expectedSignature,
        invoice_number: orderId,
        status,
        amount: Number(grossAmount) || 0,
      };
    } catch {
      return { valid: false, invoice_number: "", status: "failed", amount: 0 };
    }
  }
}
