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
 *     - ADMOB_REWARDED_UNIT_ID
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

/** Google official TEST rewarded unit ID. Replace with the real Kids Coloring rewarded ID before production. */
export const ADMOB_REWARDED_UNIT_ID = 'ca-app-pub-3940256099942544/5224354917';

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

/** Star milestones: 1 star per completed drawing (or quiz). Every 5 stars unlocks +10 pages.
 * Stars are the only unlock path (no purchases): 200 stars open all 400 locked pages. */
export const STAR_FIRST_MILESTONE = 5; // 5 completed drawings/quizzes (1 star each)
export const STAR_MILESTONE_STEP = 5; // every 5 more stars
export const STAR_UNLOCK_BATCH_PAGES = 10;

/**
 * Optional parent-gated rewarded-ad unlock (extra path; stars unchanged):
 * a parent passes the math gate, watches one rewarded ad, and +10 pages
 * open. Hard caps: max 3 rewarded unlocks per day, at least 10 minutes
 * between rewarded ads. Pages are granted only on the SDK reward callback.
 */
export const REWARDED_UNLOCK_PAGES = 10;
export const REWARDED_MAX_PER_DAY = 3;
export const REWARDED_COOLDOWN_MS = 10 * 60 * 1000; // 10 minutes

