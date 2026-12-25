/**
 * ============================================================
 *  ملف إعدادات الربح الوحيد — Kids Coloring World Pro
 *  THE ONE MONETIZATION CONFIG FILE
 * ============================================================
 *
 *  ⚠️ الأرقام الموجودة هنا الآن هي أرقام اختبار رسمية من Google
 *     (Test IDs). الإعلانات اللي غادي تبان بها مكتوب عليها "Test Ad"
 *     وما كتربح حتى سنتيم. هادشي مقصود لفترة الاختبار المغلق.
 *
 *  قبل النشر الرسمي (Production):
 *  1) أنشئ تطبيق Kids Coloring World Pro في AdMob.
 *  2) أنشئ وحدة Banner ووحدة Interstitial خاصين بهاد التطبيق.
 *  3) بدّل هاد الملف كاملاً بنسخة فيها الأرقام الحقيقية ديالك:
 *     - ADMOB_BANNER_UNIT_ID
 *     - ADMOB_INTERSTITIAL_UNIT_ID
 *     - ADMOB_IS_TESTING = false
 *  4) بدّل حتى رقم التطبيق (App ID) في:
 *     android/app/src/main/AndroidManifest.xml
 *     (السطر اللي فيه com.google.android.gms.ads.APPLICATION_ID)
 *
 *  ⛔ ما تستعملش أبداً أرقام AdMob ديال تطبيق آخر (مثلاً WiFi Hunter)
 *     في هاد التطبيق. كل تطبيق عندو الأرقام ديالو بوحدو.
 * ============================================================
 */

/** Google official TEST banner unit ID. Replace with the real Kids Coloring banner ID before production. */
export const ADMOB_BANNER_UNIT_ID = 'ca-app-pub-3940256099942544/6300978111';

/** Google official TEST interstitial unit ID. Replace with the real Kids Coloring interstitial ID before production. */
export const ADMOB_INTERSTITIAL_UNIT_ID = 'ca-app-pub-3940256099942544/1033173712';

/**
 * Google official TEST App ID (also written in AndroidManifest.xml).
 * Kept here only as documentation — the SDK reads it from the manifest.
 */
export const ADMOB_APP_ID_TEST = 'ca-app-pub-3940256099942544~3347511713';

/** true = test ads. Set to false ONLY together with the real unit IDs above. */
export const ADMOB_IS_TESTING = true;

/**
 * Interstitial frequency cap:
 * shown at most once every N completed-page returns to the library,
 * and never more often than the minimum interval below.
 * Never on app open, never during coloring.
 */
export const INTERSTITIAL_EVERY_N_COMPLETIONS = 3;
export const INTERSTITIAL_MIN_INTERVAL_MS = 3 * 60 * 1000; // 3 minutes

/** Star milestones: 1 star per completed drawing (or quiz). Every 20 stars unlocks +3 pages.
 * Deliberately slow: free star pages are a small encouragement, packs are the shortcut. */
export const STAR_FIRST_MILESTONE = 20; // 20 completed drawings/quizzes (1 star each)
export const STAR_MILESTONE_STEP = 20; // every 20 more stars
export const STAR_UNLOCK_BATCH_PAGES = 3;

export type ProductId = 'pack_25' | 'pack_50' | 'pack_150' | 'pack_175' | 'all_pages_no_ads';

export interface PackDefinition {
  id: ProductId;
  /** Pages this pack adds (0 for the all-pages pack, which unlocks everything). */
  pages: number;
  /** Removes banner + interstitial forever. */
  removesAds: boolean;
  /**
   * Fallback label ONLY, shown when Google Play has not returned a localized
   * price yet. The real price is the one configured in Play Console and
   * returned by Play at runtime — it is never charged from this value.
   */
  fallbackPriceLabel: string;
}

/**
 * Product IDs must match Play Console exactly.
 * 25 + 50 + 150 + 175 = 400 locked pages (500 total − 100 free).
 * Prices to configure in Play Console (USD base):
 * pack_25 $0.99 · pack_50 $1.49 · pack_150 $2.99 · pack_175 $3.99 ·
 * all_pages_no_ads $6.30
 */
export const PACKS: PackDefinition[] = [
  { id: 'pack_25', pages: 25, removesAds: false, fallbackPriceLabel: '$0.99' },
  { id: 'pack_50', pages: 50, removesAds: false, fallbackPriceLabel: '$1.49' },
  { id: 'pack_150', pages: 150, removesAds: false, fallbackPriceLabel: '$2.99' },
  { id: 'pack_175', pages: 175, removesAds: false, fallbackPriceLabel: '$3.99' },
  { id: 'all_pages_no_ads', pages: 0, removesAds: true, fallbackPriceLabel: '$6.30' },
];

export const ALL_PRODUCT_IDS: ProductId[] = PACKS.map((p) => p.id);

export function isKnownProductId(id: string): id is ProductId {
  return (ALL_PRODUCT_IDS as string[]).includes(id);
}
