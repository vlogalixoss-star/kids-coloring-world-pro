import {
  REWARDED_COOLDOWN_MS,
  REWARDED_MAX_PER_DAY,
  REWARDED_UNLOCK_PAGES,
} from '../config/monetization';
import { UserProgress } from '../types/app';

/**
 * Optional parent-gated rewarded-ad unlock.
 * The free star path is unchanged; this is only an extra path a parent
 * can choose. Hard caps protect the child and the account:
 * - at most REWARDED_MAX_PER_DAY rewarded unlocks per day,
 * - at least REWARDED_COOLDOWN_MS between two rewarded ads,
 * - pages are granted ONLY from applyRewardedUnlock(), which App calls
 *   exclusively after the AdMob SDK reward callback.
 */

export type RewardedBlockReason = 'ok' | 'daily-cap' | 'cooldown';

export interface RewardedState {
  canWatch: boolean;
  reason: RewardedBlockReason;
  /** Rewarded unlocks still allowed today (0..REWARDED_MAX_PER_DAY). */
  remainingToday: number;
  /** Whole minutes left before the next rewarded ad is allowed. */
  cooldownMinutesLeft: number;
}

export function rewardedDateKey(now: number): string {
  const d = new Date(now);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`;
}

/**
 * Effective "today" for the daily cap. If the device clock was moved
 * backwards (stored date is in the future), the stored date wins, so
 * turning the clock back never resets the daily count.
 */
function effectiveDate(progress: UserProgress, now: number): string {
  const today = rewardedDateKey(now);
  const stored = progress.rewardedAdDate || '';
  return stored > today ? stored : today;
}

function usedToday(progress: UserProgress, now: number): number {
  if ((progress.rewardedAdDate || '') !== effectiveDate(progress, now)) return 0;
  const count = Math.floor(progress.rewardedAdsToday || 0);
  return Math.min(REWARDED_MAX_PER_DAY, Math.max(0, count));
}

export function getRewardedState(progress: UserProgress, now: number): RewardedState {
  const remainingToday = REWARDED_MAX_PER_DAY - usedToday(progress, now);

  let cooldownMinutesLeft = 0;
  const last = progress.lastRewardedAdAt || 0;
  if (last > 0) {
    const elapsed = now - last;
    // Clock moved backwards: treat the cooldown as fully remaining.
    const remainingMs = elapsed < 0 ? REWARDED_COOLDOWN_MS : REWARDED_COOLDOWN_MS - elapsed;
    if (remainingMs > 0) cooldownMinutesLeft = Math.ceil(remainingMs / 60000);
  }

  if (remainingToday <= 0) {
    return { canWatch: false, reason: 'daily-cap', remainingToday: 0, cooldownMinutesLeft };
  }
  if (cooldownMinutesLeft > 0) {
    return { canWatch: false, reason: 'cooldown', remainingToday, cooldownMinutesLeft };
  }
  return { canWatch: true, reason: 'ok', remainingToday, cooldownMinutesLeft: 0 };
}

export interface RewardedGrantResult {
  progress: UserProgress;
  /** Pages actually granted (0 when blocked or nothing left to open). */
  granted: number;
}

/**
 * Grant the rewarded pages. Call ONLY after the SDK reward callback.
 * A duplicate callback is harmless: the first grant starts the cooldown,
 * so a second call at (nearly) the same time is blocked and grants 0.
 * `remainingLocked` caps the grant so the total never exceeds 500.
 */
export function applyRewardedUnlock(
  progress: UserProgress,
  now: number,
  remainingLocked: number
): RewardedGrantResult {
  const state = getRewardedState(progress, now);
  if (!state.canWatch || remainingLocked <= 0) {
    return { progress, granted: 0 };
  }
  const granted = Math.min(REWARDED_UNLOCK_PAGES, remainingLocked);
  const next: UserProgress = {
    ...progress,
    rewardedUnlockedPages: Math.max(0, progress.rewardedUnlockedPages || 0) + granted,
    rewardedAdDate: effectiveDate(progress, now),
    rewardedAdsToday: usedToday(progress, now) + 1,
    lastRewardedAdAt: now,
    adsWatchedCount: (progress.adsWatchedCount || 0) + 1,
  };
  return { progress: next, granted };
}
