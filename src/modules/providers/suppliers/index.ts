import type { SupplierAdapter } from "./types";
import { SandboxSupplier } from "./sandbox";
import { DigiflazzSupplier } from "./digiflazz";
import { VipResellerSupplier } from "./vip-reseller";

export function getSupplierAdapter(providerName: string): SupplierAdapter {
  switch (providerName) {
    case "sandbox":
      return new SandboxSupplier();
    case "digiflazz":
      return new DigiflazzSupplier();
    case "vip_reseller":
      return new VipResellerSupplier();
    default:
      throw new Error(`Unknown supplier provider: ${providerName}`);
  }
}
