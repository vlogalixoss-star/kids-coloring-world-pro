import {
  PACKS,
  STAR_FIRST_MILESTONE,
  STAR_MILESTONE_STEP,
  STAR_UNLOCK_BATCH_PAGES,
  isKnownProductId,
} from '../config/monetization';
import { ALL_COLORING_PAGES, FREE_PAGES_LIMIT, PAGE_INDEX_MAP } from '../data/coloringPages';
import { UserProgress } from '../types/app';

/**
 * Unlock model (count-based, sequential):
 *   total unlocked = 100 free + star-unlocked + purchased pack pages,
 *   capped at the total number of pages (500).
 * Pages open in order: buying pack_25 opens pages 101–125, and so on.
 * The all_pages_no_ads pack opens everything and removes ads.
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

/** Valid purchased product ids stored on the progress (unknown ids are ignored). */
export function ownedProductIds(progress: UserProgress): string[] {
  return Array.from(new Set((progress.purchasedProductIds || []).filter(isKnownProductId)));
}

export function hasAllPagesPack(progress: UserProgress): boolean {
  return ownedProductIds(progress).includes('all_pages_no_ads');
}

/** True when ads must never be shown (all-pages + no-ads pack owned). */
export function hasNoAds(progress: UserProgress): boolean {
  return hasAllPagesPack(progress);
}

/** Pages added by purchased packs (excluding the all-pages pack). */
export function purchasedPackPages(progress: UserProgress): number {
  const owned = new Set(ownedProductIds(progress));
  return PACKS.filter((p) => owned.has(p.id)).reduce((sum, p) => sum + p.pages, 0);
}

/** Total pages available to the child right now (100 free + stars + packs, cap 500). */
export function totalUnlockedCount(progress: UserProgress): number {
  if (hasAllPagesPack(progress)) return TOTAL_PAGES;
  const bonus = starUnlockedPages(progress.stars) + purchasedPackPages(progress);
  return Math.min(TOTAL_PAGES, FREE_PAGES_LIMIT + bonus);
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
  purchasedPages: number;
  totalAvailable: number;
  remainingLocked: number;
  allUnlocked: boolean;
  noAds: boolean;
}

export function getUnlockStats(progress: UserProgress): UnlockStats {
  const totalAvailable = totalUnlockedCount(progress);
  return {
    totalPages: TOTAL_PAGES,
    freeCount: FREE_PAGES_LIMIT,
    starUnlocked: starUnlockedPages(progress.stars),
    purchasedPages: hasAllPagesPack(progress)
      ? TOTAL_LOCKED_PAGES
      : purchasedPackPages(progress),
    totalAvailable,
    remainingLocked: Math.max(0, TOTAL_PAGES - totalAvailable),
    allUnlocked: totalAvailable >= TOTAL_PAGES,
    noAds: hasNoAds(progress),
  };
}
