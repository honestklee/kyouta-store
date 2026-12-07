// ============================================================
// KyoutaStore — Supplier Adapter Types
// Abstraction layer for game top-up supplier providers
// ============================================================

/**
 * Represents a product available from the supplier's catalog.
 */
export interface SupplierProduct {
  /** Unique SKU identifier from the supplier */
  sku: string;
  /** Display name of the product */
  name: string;
  /** Product category (e.g. 'diamond', 'uc', 'pass') */
  category: string;
  /** Brand / game name the product belongs to */
  brand: string;
  /** Base price from the supplier in IDR */
  price: number;
  /** Product description */
  description: string;
}

/**
 * Result of a nickname / account validation check.
 */
export interface NicknameResult {
  /** Whether the lookup was successful */
  success: boolean;
  /** The in-game nickname returned by the game server */
  nickname: string;
  /** The user ID that was validated */
  userId: string;
  /** Optional zone / server ID (e.g. Mobile Legends zone) */
  zoneId?: string;
}

/**
 * Result of a top-up order placed with the supplier.
 */
export interface TopupOrderResult {
  /** Whether the order request was accepted */
  success: boolean;
  /** Supplier-side reference / transaction ID */
  ref_id: string;
  /** Serial number for the transaction (available on completion) */
  sn?: string;
  /** Current processing status */
  status: 'pending' | 'processing' | 'success' | 'failed';
  /** Human-readable status message from the supplier */
  message: string;
}

/**
 * Unified adapter interface that every supplier provider must implement.
 *
 * Each concrete adapter (Digiflazz, VIP Reseller, Sandbox, etc.)
 * wraps the provider-specific API behind this common contract so the
 * core order engine stays provider-agnostic.
 */
export interface SupplierAdapter {
  /** Unique identifier for this supplier provider */
  name: string;

  /**
   * Fetch the full product catalog from the supplier.
   * Used for syncing local products table with upstream pricing.
   */
  getProducts(): Promise<SupplierProduct[]>;

  /**
   * Validate a game account by checking the in-game nickname.
   * @param gameCode - Internal game code / slug
   * @param userId   - Player's user ID
   * @param zoneId   - Optional zone / server ID
   */
  checkNickname(
    gameCode: string,
    userId: string,
    zoneId?: string,
  ): Promise<NicknameResult>;

  /**
   * Place a top-up order with the supplier.
   * @param refId  - Our invoice / reference number
   * @param sku    - Supplier product code
   * @param userId - Target player's user ID
   * @param zoneId - Optional zone / server ID
   */
  createTopupOrder(
    refId: string,
    sku: string,
    userId: string,
    zoneId?: string,
  ): Promise<TopupOrderResult>;
}
