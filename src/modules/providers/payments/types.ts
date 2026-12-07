// ============================================================
// KyoutaStore — Payment Adapter Types
// Abstraction layer for payment gateway providers
// ============================================================

/**
 * Request payload for creating a payment invoice.
 */
export interface InvoiceRequest {
  /** Unique invoice number from our system */
  invoice_number: string;
  /** Total amount to charge in IDR */
  amount: number;
  /** Selected payment method code (e.g. 'QRIS', 'OVO', 'BCA') */
  payment_method: string;
  /** Customer email for receipt / notification */
  customer_email?: string;
  /** Customer display name */
  customer_name?: string;
  /** Description of the item being purchased */
  item_name: string;
  /** URL for server-to-server webhook callback */
  callback_url: string;
  /** URL to redirect the customer after payment */
  return_url: string;
  /** Invoice expiry time in seconds (default varies by provider) */
  expired_time?: number;
}

/**
 * Result returned after successfully creating a payment invoice.
 */
export interface InvoiceResult {
  /** Whether the invoice was created successfully */
  success: boolean;
  /** Hosted payment page URL (for redirect-based flows) */
  invoice_url?: string;
  /** Virtual account / pay code (for bank transfer flows) */
  pay_code?: string;
  /** QR code image URL (for QRIS payments) */
  qr_url?: string;
  /** ISO 8601 expiration timestamp */
  expired_at: string;
  /** Payment provider reference ID */
  ref_id: string;
}

/**
 * Result of verifying an incoming webhook from the payment provider.
 */
export interface WebhookVerifyResult {
  /** Whether the webhook signature is valid */
  valid: boolean;
  /** Our invoice number extracted from the webhook payload */
  invoice_number: string;
  /** Payment status reported by the provider */
  status: 'paid' | 'expired' | 'failed';
  /** Confirmed paid amount in IDR */
  amount: number;
}

/**
 * Unified adapter interface that every payment provider must implement.
 *
 * Each concrete adapter (Tripay, Duitku, Midtrans, Sandbox, etc.)
 * wraps the provider-specific API behind this common contract so the
 * core order engine stays provider-agnostic.
 */
export interface PaymentAdapter {
  /** Unique identifier for this payment provider */
  name: string;

  /**
   * Create a payment invoice / transaction with the provider.
   * @param req - Invoice creation parameters
   */
  createInvoice(req: InvoiceRequest): Promise<InvoiceResult>;

  /**
   * Verify the authenticity of an incoming webhook and extract
   * the payment status.
   * @param headers - Raw HTTP headers from the webhook request
   * @param body    - Raw request body string for signature verification
   */
  verifyWebhookSignature(
    headers: Record<string, string>,
    body: string,
  ): Promise<WebhookVerifyResult>;
}
