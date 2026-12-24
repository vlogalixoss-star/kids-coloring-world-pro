import { RewardedAdResult } from '../types/app';

/**
 * Native Google AdMob Rewarded Video Bridge interface.
 * When wrapped in Android (Kotlin/WebView/Capacitor), expose `window.AndroidAdMob`
 * implementing `showRewardedAd` backed by Google Mobile Ads SDK (`RewardedAd`)
 * with `tagForChildDirectedTreatment(TAG_FOR_CHILD_DIRECTED_TREATMENT_TRUE)`.
 */
export interface NativeAdMobBridge {
  isRewardedReady?: () => boolean;
  showRewardedAd?: (
    adUnitId: string,
    onResult: (result: { completed: boolean; rewardToken?: string; reason?: 'aborted' | 'unavailable' }) => void
  ) => void;
}

declare global {
  interface Window {
    AndroidAdMob?: NativeAdMobBridge;
  }
}

// Official Google AdMob test Rewarded Ad Unit ID for safe development integration
export const ADMOB_REWARDED_AD_UNIT_ID = 'ca-app-pub-3940256099942544/5224354917';

export function hasNativeAdMobBridge(): boolean {
  return typeof window !== 'undefined' && typeof window.AndroidAdMob?.showRewardedAd === 'function';
}

export function generateRewardToken(pageId?: string): string {
  const random =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
  return `admob_${pageId || 'batch'}_${random}`;
}

export function requestNativeRewardedAd(pageId?: string): Promise<RewardedAdResult> {
  return new Promise((resolve) => {
    const bridge = window.AndroidAdMob;
    if (!bridge?.showRewardedAd) {
      resolve({ completed: false, reason: 'unavailable' });
      return;
    }

    if (bridge.isRewardedReady && !bridge.isRewardedReady()) {
      resolve({ completed: false, reason: 'unavailable' });
      return;
    }

    let settled = false;
    const finish = (res: RewardedAdResult) => {
      if (settled) return;
      settled = true;
      resolve(res);
    };

    try {
      bridge.showRewardedAd(ADMOB_REWARDED_AD_UNIT_ID, (result) => {
        if (result?.completed) {
          finish({
            completed: true,
            rewardToken: result.rewardToken || generateRewardToken(pageId),
          });
        } else {
          finish({
            completed: false,
            reason: result?.reason === 'aborted' ? 'aborted' : 'unavailable',
          });
        }
      });
    } catch {
      finish({ completed: false, reason: 'unavailable' });
    }
  });
}
