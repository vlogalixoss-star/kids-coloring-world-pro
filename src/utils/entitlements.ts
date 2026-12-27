import {
  STAR_FIRST_MILESTONE,
  STAR_MILESTONE_STEP,
  STAR_UNLOCK_BATCH_PAGES,
} from '../config/monetization';
import { ALL_COLORING_PAGES, FREE_PAGES_LIMIT, PAGE_INDEX_MAP } from '../data/coloringPages';
import { UserProgress } from '../types/app';

/**
 * Unlock model (count-based, sequential):
 *   total unlocked = 100 free + star-unlocked + rewarded-unlocked,
 *   capped at the total number of pages (500).
 * Pages open in order as star milestones are reached (every 5 stars = +10),
 * or when a parent optionally watches a rewarded ad (+10, capped daily).
 * There are no purchases.
 * Pages a child had already opened with the old system (legacy
 * unlockedPageIds) stay open forever, even if they sit beyond the count.
 */

export const TOTAL_PAGES = ALL_COLORING_PAGES.length;
export const TOTAL_LOCKED_PAGES = Math.max(0, TOTAL_PAGES - FREE_PAGES_LIMIT);

/** How many star milestones have been reached with this many stars. */
export function starMilestonesReached(stars: number): number {
  if (stars < STAR_FIRST_MILESTONE) return 0;
  return 1 + Math.floor((stars - STAR_FIRST_MILESTONE) / STAR_MILESTONE_STEP);
}

/** Pages unlocked for free through star milestones (+10 per milestone). */
export function starUnlockedPages(stars: number): number {
  return Math.min(
    TOTAL_LOCKED_PAGES,
    starMilestonesReached(stars) * STAR_UNLOCK_BATCH_PAGES
  );
}

export interface NextStarMilestone {
  /** Stars needed in total to reach the next milestone. */
  targetStars: number;
  /** Stars still missing. */
  starsRemaining: number;
  /** Pages the next milestone will open. */
  pagesReward: number;
  /** Progress inside the current step, 0..1 (for the progress bar). */
  stepProgress: number;
}

/** Next milestone info, or null when stars alone have opened everything. */
export function nextStarMilestone(stars: number): NextStarMilestone | null {
  if (starUnlockedPages(stars) >= TOTAL_LOCKED_PAGES) return null;
  if (stars < STAR_FIRST_MILESTONE) {
    return {
      targetStars: STAR_FIRST_MILESTONE,
      starsRemaining: STAR_FIRST_MILESTONE - stars,
      pagesReward: STAR_UNLOCK_BATCH_PAGES,
      stepProgress: stars / STAR_FIRST_MILESTONE,
    };
  }
  const intoStep = (stars - STAR_FIRST_MILESTONE) % STAR_MILESTONE_STEP;
  const remaining = STAR_MILESTONE_STEP - intoStep;
  return {
    targetStars: stars + remaining,
    starsRemaining: remaining,
    pagesReward: STAR_UNLOCK_BATCH_PAGES,
    stepProgress: intoStep / STAR_MILESTONE_STEP,
  };
}

/** Pages opened through parent-gated rewarded ads. */
export function rewardedUnlockedPages(progress: UserProgress): number {
  return Math.min(TOTAL_LOCKED_PAGES, Math.max(0, progress.rewardedUnlockedPages || 0));
}

/** Total pages available now (100 free + stars + rewarded, cap 500). */
export function totalUnlockedCount(progress: UserProgress): number {
  return Math.min(
    TOTAL_PAGES,
    FREE_PAGES_LIMIT + starUnlockedPages(progress.stars) + rewardedUnlockedPages(progress)
  );
}

export function isPageUnlockedForProgress(pageId: string, progress: UserProgress): boolean {
  const idx = PAGE_INDEX_MAP[pageId];
  if (idx === undefined) return false;
  if (idx < totalUnlockedCount(progress)) return true;
  // Legacy pages opened before this update stay open.
  return (progress.unlockedPageIds || []).includes(pageId);
}

export interface UnlockStats {
  totalPages: number;
  freeCount: number;
  starUnlocked: number;
  rewardedUnlocked: number;
  totalAvailable: number;
  remainingLocked: number;
  allUnlocked: boolean;
}

export function getUnlockStats(progress: UserProgress): UnlockStats {
  const totalAvailable = totalUnlockedCount(progress);
  return {
    totalPages: TOTAL_PAGES,
    freeCount: FREE_PAGES_LIMIT,
    starUnlocked: starUnlockedPages(progress.stars),
    rewardedUnlocked: rewardedUnlockedPages(progress),
    totalAvailable,
    remainingLocked: Math.max(0, TOTAL_PAGES - totalAvailable),
    allUnlocked: totalAvailable >= TOTAL_PAGES,
  };
}
