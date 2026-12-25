import { Capacitor } from '@capacitor/core';
import { NativePurchases, PURCHASE_TYPE } from '@capgo/native-purchases';
import { ALL_PRODUCT_IDS, ProductId, isKnownProductId } from '../config/monetization';

/**
 * Real Google Play purchases via @capgo/native-purchases (Play Billing).
 * - Prices come from Google Play (localized priceString). Nothing is charged
 *   from values in the code.
 * - A product is granted ONLY when Play reports a completed purchase
 *   (Android purchaseState === "1"). Pending, cancelled and error results
 *   never unlock anything. There are no simulated/fake purchases: on web
 *   or when billing is unavailable, buying simply reports "unavailable".
 */

export type PurchaseOutcome =
  | { status: 'purchased'; productId: ProductId }
  | { status: 'pending'; productId: ProductId }
  | { status: 'cancelled'; productId: ProductId }
  | { status: 'unavailable'; productId: ProductId }
  | { status: 'error'; productId: ProductId; message?: string };

export function isBillingPlatform(): boolean {
  return Capacitor.isNativePlatform();
}

/** Localized prices from Google Play: { pack_25: "0,99 €", ... }. Empty when unavailable. */
export async function fetchLocalizedPrices(): Promise<Partial<Record<ProductId, string>>> {
  if (!isBillingPlatform()) return {};
  try {
    const { products } = await NativePurchases.getProducts({
      productIdentifiers: [...ALL_PRODUCT_IDS],
      productType: PURCHASE_TYPE.INAPP,
    });
    const prices: Partial<Record<ProductId, string>> = {};
    for (const product of products) {
      if (isKnownProductId(product.identifier) && product.priceString) {
        // Keep the first offer Play returns for each product.
        if (!prices[product.identifier]) prices[product.identifier] = product.priceString;
      }
    }
    return prices;
  } catch {
    return {};
  }
}

function errorCode(err: unknown): string {
  if (err && typeof err === 'object' && 'code' in err) {
    return String((err as { code?: unknown }).code || '');
  }
  return '';
}

export async function purchasePack(productId: ProductId): Promise<PurchaseOutcome> {
  if (!isBillingPlatform()) return { status: 'unavailable', productId };
  try {
    const supported = await NativePurchases.isBillingSupported();
    if (!supported.isBillingSupported) return { status: 'unavailable', productId };
  } catch {
    return { status: 'unavailable', productId };
  }

  try {
    const transaction = await NativePurchases.purchaseProduct({
      productIdentifier: productId,
      productType: PURCHASE_TYPE.INAPP,
      isConsumable: false, // permanent unlock, never consumed
    });

    // Android: "1" = purchased, "0" = payment pending. Only "1" grants.
    // (purchaseState is absent on iOS, where a resolved transaction is valid.)
    if (transaction.purchaseState === '0') {
      return { status: 'pending', productId };
    }
    if (transaction.purchaseState && transaction.purchaseState !== '1') {
      return { status: 'error', productId };
    }
    if (!isKnownProductId(transaction.productIdentifier)) {
      return { status: 'error', productId };
    }
    return { status: 'purchased', productId: transaction.productIdentifier };
  } catch (err) {
    const code = errorCode(err);
    if (code === 'USER_CANCELED') return { status: 'cancelled', productId };
    if (code === 'PURCHASE_PENDING') return { status: 'pending', productId };
    if (code === 'ITEM_ALREADY_OWNED') {
      // Already bought (e.g. reinstall): reconcile from Play instead of erroring.
      const owned = await fetchOwnedProductIds();
      if (owned && owned.includes(productId)) return { status: 'purchased', productId };
      return { status: 'error', productId };
    }
    return {
      status: 'error',
      productId,
      message: err instanceof Error ? err.message : undefined,
    };
  }
}

/**
 * Product ids Google Play says this account owns (completed purchases only).
 * Returns null when billing cannot be queried (web, offline, error) so the
 * caller keeps the locally stored entitlements instead of wiping them.
 */
export async function fetchOwnedProductIds(): Promise<ProductId[] | null> {
  if (!isBillingPlatform()) return null;
  try {
    const { purchases } = await NativePurchases.getPurchases({
      productType: PURCHASE_TYPE.INAPP,
    });
    const owned = new Set<ProductId>();
    for (const purchase of purchases) {
      const completed = !purchase.purchaseState || purchase.purchaseState === '1';
      if (completed && isKnownProductId(purchase.productIdentifier)) {
        owned.add(purchase.productIdentifier);
      }
    }
    return Array.from(owned);
  } catch {
    return null;
  }
}

/** Restore flow: ask the store to restore, then read back what is owned. */
export async function restoreOwnedProductIds(): Promise<ProductId[] | null> {
  if (!isBillingPlatform()) return null;
  try {
    await NativePurchases.restorePurchases();
  } catch {
    // Even if restore itself fails, try reading current entitlements.
  }
  return fetchOwnedProductIds();
}
