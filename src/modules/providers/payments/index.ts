import type { PaymentAdapter } from "./types";
import { SandboxPayment } from "./sandbox";
import { TripayPayment } from "./tripay";
import { DuitkuPayment } from "./duitku";
import { MidtransPayment } from "./midtrans";

export function getPaymentAdapter(providerName: string): PaymentAdapter {
  switch (providerName) {
    case "sandbox":
      return new SandboxPayment();
    case "tripay":
      return new TripayPayment();
    case "duitku":
      return new DuitkuPayment();
    case "midtrans":
      return new MidtransPayment();
    default:
      throw new Error(`Unknown payment provider: ${providerName}`);
  }
}
