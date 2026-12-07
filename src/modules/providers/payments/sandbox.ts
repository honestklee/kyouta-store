import type { PaymentAdapter, InvoiceRequest, InvoiceResult, WebhookVerifyResult } from "./types";

export class SandboxPayment implements PaymentAdapter {
  name = "sandbox";

  async createInvoice(req: InvoiceRequest): Promise<InvoiceResult> {
    const expiredAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
    return {
      success: true,
      invoice_url: `${req.return_url}`,
      pay_code: `SBX-${req.invoice_number}`,
      qr_url: undefined,
      expired_at: expiredAt,
      ref_id: `SANDBOX-${req.invoice_number}`,
    };
  }

  async verifyWebhookSignature(_headers: Record<string, string>, body: string): Promise<WebhookVerifyResult> {
    try {
      const data = JSON.parse(body);
      return {
        valid: true,
        invoice_number: data.invoice_number || data.merchant_ref || "",
        status: "paid",
        amount: data.amount || data.total_amount || 0,
      };
    } catch {
      return { valid: false, invoice_number: "", status: "failed", amount: 0 };
    }
  }
}
