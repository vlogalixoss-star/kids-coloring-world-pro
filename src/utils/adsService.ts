import { Capacitor } from '@capacitor/core';
import {
  AdMob,
  BannerAdPosition,
  BannerAdSize,
  MaxAdContentRating,
  RewardAdPluginEvents,
} from '@capacitor-community/admob';
import {
  ADMOB_BANNER_UNIT_ID,
  ADMOB_INTERSTITIAL_UNIT_ID,
  ADMOB_REWARDED_UNIT_ID,
  ADMOB_IS_TESTING,
  INTERSTITIAL_EVERY_N_COMPLETIONS,
  INTERSTITIAL_MIN_INTERVAL_MS,
} from '../config/monetization';

/**
 * Real AdMob ads, child-safe configuration:
 * - tagForChildDirectedTreatment + tagForUnderAgeOfConsent (COPPA / TFUA)
 * - max ad content rating "General" (suitable for families/children)
 * - non-personalized ads only (npa: true) on every request
 * - Banner: small, bottom of the library/home screen only.
 * - Interstitial: only at a natural break (finished a page, back to the
 *   library), frequency-capped, never on app open, never while coloring.
 * - Rewarded: optional, parent-gated only, daily/cooldown capped in
 *   rewardedUnlock.ts; grant only on the SDK reward callback.
 * On web (browser preview) every function is a silent no-op: no fake ads.
 */

const LAST_INTERSTITIAL_KEY = 'kcw_last_interstitial_at';
const COMPLETION_RETURNS_KEY = 'kcw_completion_returns';

let initialized = false;
let bannerVisible = false;
let interstitialReady = false;
let interstitialPreparing = false;

function isNative(): boolean {
  return Capacitor.isNativePlatform();
}

export async function initializeAds(): Promise<void> {
  if (!isNative() || initialized) return;
  try {
    await AdMob.initialize({
      tagForChildDirectedTreatment: true,
      tagForUnderAgeOfConsent: true,
      maxAdContentRating: MaxAdContentRating.General,
      initializeForTesting: ADMOB_IS_TESTING,
    });
    initialized = true;
    void prepareInterstitial();
  } catch {
    // Ads must never break the app for the child.
    initialized = false;
  }
}

/**
 * Show the small bottom banner. `bottomMarginPx` keeps it above the mobile
 * bottom navigation bar so it never covers buttons.
 */
export async function showLibraryBanner(bottomMarginPx: number): Promise<void> {
  if (!isNative()) return;
  await initializeAds();
  if (!initialized) return;
  try {
    await AdMob.showBanner({
      adId: ADMOB_BANNER_UNIT_ID,
      adSize: BannerAdSize.ADAPTIVE_BANNER,
      position: BannerAdPosition.BOTTOM_CENTER,
      margin: bottomMarginPx,
      isTesting: ADMOB_IS_TESTING,
      npa: true, // non-personalized ads only (children)
    });
    bannerVisible = true;
  } catch {
    bannerVisible = false;
  }
}

export async function hideBanner(): Promise<void> {
  if (!isNative() || !bannerVisible) return;
  bannerVisible = false;
  try {
    await AdMob.removeBanner();
  } catch {
    // ignore
  }
}

async function prepareInterstitial(): Promise<void> {
  if (!isNative() || !initialized || interstitialReady || interstitialPreparing) return;
  interstitialPreparing = true;
  try {
    await AdMob.prepareInterstitial({
      adId: ADMOB_INTERSTITIAL_UNIT_ID,
      isTesting: ADMOB_IS_TESTING,
      npa: true, // non-personalized ads only (children)
    });
    interstitialReady = true;
  } catch {
    interstitialReady = false;
  } finally {
    interstitialPreparing = false;
  }
}

function readNumber(key: string): number {
  try {
    return Number(localStorage.getItem(key)) || 0;
  } catch {
    return 0;
  }
}

function writeNumber(key: string, value: number): void {
  try {
    localStorage.setItem(key, String(value));
  } catch {
    // ignore
  }
}

/**
 * Call ONLY when the child finished/saved a page and returns to the library.
 * Shows an interstitial at most once every
 * INTERSTITIAL_EVERY_N_COMPLETIONS such returns and never more often than
 * INTERSTITIAL_MIN_INTERVAL_MS. Returns true if an ad was shown.
 */
export async function maybeShowInterstitialAfterCompletion(): Promise<boolean> {
  if (!isNative()) return false;
  await initializeAds();
  if (!initialized) return false;

  const returns = readNumber(COMPLETION_RETURNS_KEY) + 1;
  writeNumber(COMPLETION_RETURNS_KEY, returns);
  if (returns % INTERSTITIAL_EVERY_N_COMPLETIONS !== 0) return false;

  const now = Date.now();
  const last = readNumber(LAST_INTERSTITIAL_KEY);
  if (last > 0 && now - last < INTERSTITIAL_MIN_INTERVAL_MS) return false;

  if (!interstitialReady) {
    void prepareInterstitial();
    return false;
  }

  try {
    await AdMob.showInterstitial();
    interstitialReady = false;
    writeNumber(LAST_INTERSTITIAL_KEY, now);
    void prepareInterstitial(); // preload the next one for a later break
    return true;
  } catch {
    interstitialReady = false;
    void prepareInterstitial();
    return false;
  }
}

/**
 * Optional parent-gated rewarded ad.
 * The caller (App) must pass the parental math gate BEFORE calling
 * showRewardedAdForUnlock(). Pages are granted by the caller only when
 * this resolves 'rewarded', which happens exclusively on the SDK
 * Rewarded event (or the show promise resolving with a reward item).
 * Closing early, load failure, or show failure grants nothing.
 */
let rewardedReady = false;
let rewardedPreparing = false;
let rewardedShowing = false;

export async function prepareRewardedAd(): Promise<boolean> {
  if (!isNative()) return false;
  await initializeAds();
  if (!initialized) return false;
  if (rewardedReady) return true;
  if (rewardedPreparing) return false;
  rewardedPreparing = true;
  try {
    await AdMob.prepareRewardVideoAd({
      adId: ADMOB_REWARDED_UNIT_ID,
      isTesting: ADMOB_IS_TESTING,
      npa: true, // non-personalized ads only (children)
    });
    rewardedReady = true;
    return true;
  } catch {
    rewardedReady = false;
    return false;
  } finally {
    rewardedPreparing = false;
  }
}

export type RewardedShowResult = 'rewarded' | 'dismissed' | 'unavailable';

export async function showRewardedAdForUnlock(): Promise<RewardedShowResult> {
  if (!isNative() || rewardedShowing) return 'unavailable';
  const ready = rewardedReady || (await prepareRewardedAd());
  if (!ready) return 'unavailable';

  rewardedShowing = true;
  rewardedReady = false;

  return new Promise<RewardedShowResult>((resolve) => {
    let settled = false;
    let rewardEarned = false;
    const handles: Array<{ remove: () => Promise<void> }> = [];

    const finish = (result: RewardedShowResult) => {
      if (settled) return; // duplicate callbacks can never double-grant
      settled = true;
      window.clearTimeout(timeout);
      for (const h of handles) void h.remove().catch(() => undefined);
      rewardedShowing = false;
      void prepareRewardedAd(); // preload the next one, caps permitting
      resolve(result);
    };

    // Safety net: never leave the parent stuck if no event arrives.
    const timeout = window.setTimeout(
      () => finish(rewardEarned ? 'rewarded' : 'dismissed'),
      180000
    );

    void (async () => {
      try {
        handles.push(
          await AdMob.addListener(RewardAdPluginEvents.Rewarded, () => {
            rewardEarned = true;
            finish('rewarded');
          })
        );
        handles.push(
          await AdMob.addListener(RewardAdPluginEvents.Dismissed, () => {
            finish(rewardEarned ? 'rewarded' : 'dismissed');
          })
        );
        handles.push(
          await AdMob.addListener(RewardAdPluginEvents.FailedToShow, () => {
            finish(rewardEarned ? 'rewarded' : 'unavailable');
          })
        );
        if (settled) {
          for (const h of handles) void h.remove().catch(() => undefined);
          return;
        }
        // Resolves with the reward item when earned on supported platforms.
        const item = await AdMob.showRewardVideoAd();
        if (item && typeof item.amount === 'number') {
          rewardEarned = true;
          finish('rewarded');
        }
      } catch {
        finish(rewardEarned ? 'rewarded' : 'unavailable');
      }
    })();
  });
}
