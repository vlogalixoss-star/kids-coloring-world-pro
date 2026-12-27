import { ACHIEVEMENT_BADGES } from '../data/coloringPages';
import { CategoryId, ParentalSettings, SavedArtwork, UserProgress } from '../types/app';

const PROGRESS_KEY = 'kcw_pro_progress_v1';
const SETTINGS_KEY = 'kcw_pro_settings_v1';
const ONBOARDING_KEY = 'kcw_pro_onboarding_seen_v1';
const DB_NAME = 'kcw_pro_offline_db';
const DB_VERSION = 1;
const STORE_ARTWORKS = 'artworks';
const STORE_AUTOSAVE = 'autosaves';

const DEFAULT_PROGRESS: UserProgress = {
  stars: 0,
  completedPageIds: [],
  lockedCompletedPageIds: [],
  quizzesCompleted: 0,
  categoriesExplored: [],
  freeDrawCount: 0,
  unlockedBadgeIds: [],
  unlockedPageIds: [],
  rewardedQuizKeys: [],
  lastFreeDrawStarDate: '',
  freeDrawStarsEarned: 0,
  adsWatchedCount: 0,
  rewardedUnlockedPages: 0,
  rewardedAdDate: '',
  rewardedAdsToday: 0,
  lastRewardedAdAt: 0,
  redeemedRewardTokens: [],
};

const DEFAULT_SETTINGS: ParentalSettings = {
  language: 'ar',
  childAge: '6-8',
  defaultDifficulty: 'all',
  soundEnabled: true,
  voiceEnabled: true,
  adFreePro: false,
};

export function loadSettings(): ParentalSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: ParentalSettings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // ignore
  }
}

export function hasSeenOnboarding(): boolean {
  try {
    return localStorage.getItem(ONBOARDING_KEY) === '1';
  } catch {
    return false;
  }
}

export function markOnboardingSeen(): void {
  try {
    localStorage.setItem(ONBOARDING_KEY, '1');
  } catch {
    // ignore
  }
}

export function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = { ...DEFAULT_PROGRESS, ...JSON.parse(raw) };
    // Normalize fields added across versions so old saves keep working.
    if (!Array.isArray(parsed.unlockedPageIds)) parsed.unlockedPageIds = [];
    if (!Array.isArray(parsed.completedPageIds)) parsed.completedPageIds = [];
    // Pages fully colored after the completion-lock update. Legacy saves
    // have no such field: previously saved pages stay open (not locked),
    // because old saves cannot prove the picture was fully colored.
    if (!Array.isArray(parsed.lockedCompletedPageIds)) parsed.lockedCompletedPageIds = [];
    parsed.lockedCompletedPageIds = Array.from(
      new Set(parsed.lockedCompletedPageIds.filter((id: string) => id !== 'freedraw'))
    );
    // Free draw is not a coloring page; older saves stored it as completed.
    parsed.completedPageIds = Array.from(
      new Set(parsed.completedPageIds.filter((id: string) => id !== 'freedraw'))
    );
    const hasAntiFarmFields = Array.isArray(parsed.rewardedQuizKeys);
    if (!hasAntiFarmFields) parsed.rewardedQuizKeys = [];
    if (typeof parsed.lastFreeDrawStarDate !== 'string') parsed.lastFreeDrawStarDate = '';
    if (typeof parsed.freeDrawStarsEarned !== 'number') parsed.freeDrawStarsEarned = 0;
    // Rewarded-unlock fields: clamp to sane ranges (daily cap is 3).
    parsed.rewardedUnlockedPages =
      typeof parsed.rewardedUnlockedPages === 'number'
        ? Math.min(400, Math.max(0, Math.floor(parsed.rewardedUnlockedPages)))
        : 0;
    if (typeof parsed.rewardedAdDate !== 'string') parsed.rewardedAdDate = '';
    parsed.rewardedAdsToday =
      typeof parsed.rewardedAdsToday === 'number'
        ? Math.min(3, Math.max(0, Math.floor(parsed.rewardedAdsToday)))
        : 0;
    parsed.lastRewardedAdAt =
      typeof parsed.lastRewardedAdAt === 'number' && parsed.lastRewardedAdAt > 0
        ? parsed.lastRewardedAdAt
        : 0;
    if (hasAntiFarmFields) {
      // Sanity clamp: stars can never exceed what unique actions can earn
      // (1 per unique page + 1 per unique quiz + free-draw daily stars).
      // This repairs farmed/edited star counts on load.
      const maxLegitStars =
        parsed.completedPageIds.length +
        parsed.rewardedQuizKeys.length +
        parsed.freeDrawStarsEarned;
      if (typeof parsed.stars !== 'number' || parsed.stars > maxLegitStars) {
        parsed.stars = Math.max(0, maxLegitStars);
      }
    }
    return parsed;
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function evaluateBadges(progress: UserProgress): UserProgress {
  const unlocked = new Set(progress.unlockedBadgeIds);
  for (const badge of ACHIEVEMENT_BADGES) {
    if (badge.type === 'artworks' && progress.completedPageIds.length >= badge.requirement) {
      unlocked.add(badge.id);
    } else if (badge.type === 'stars' && progress.stars >= badge.requirement) {
      unlocked.add(badge.id);
    } else if (badge.type === 'quizzes' && progress.quizzesCompleted >= badge.requirement) {
      unlocked.add(badge.id);
    } else if (badge.type === 'categories' && progress.categoriesExplored.length >= badge.requirement) {
      unlocked.add(badge.id);
    } else if (badge.type === 'freedraw' && progress.freeDrawCount >= badge.requirement) {
      unlocked.add(badge.id);
    }
  }
  return { ...progress, unlockedBadgeIds: Array.from(unlocked) };
}

export function saveProgress(progress: UserProgress): UserProgress {
  const evaluated = evaluateBadges(progress);
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(evaluated));
  } catch {
    // ignore
  }
  return evaluated;
}

function todayKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`;
}

/**
 * Anti-farm star rules:
 * - A coloring page earns its 1 star only the FIRST time it is saved
 *   with real coloring on it. Re-saving the same page earns nothing.
 * - Free draw earns at most 1 star per day.
 * - A blank/almost-blank save (eligible=false) earns nothing and does
 *   not mark the page completed, so real coloring later still counts.
 */
export function willEarnStar(
  current: UserProgress,
  pageId: string,
  category: CategoryId | 'freedraw',
  eligible: boolean
): boolean {
  if (!eligible) return false;
  if (category === 'freedraw') return current.lastFreeDrawStarDate !== todayKey();
  return !current.completedPageIds.includes(pageId);
}

export function recordArtworkCompletion(
  current: UserProgress,
  pageId: string,
  category: CategoryId | 'freedraw',
  eligible = true
): UserProgress {
  const starEarned = willEarnStar(current, pageId, category, eligible);

  const completedSet = new Set(current.completedPageIds);
  if (category !== 'freedraw' && eligible) {
    completedSet.add(pageId);
  }

  const catSet = new Set(current.categoriesExplored);
  if (category !== 'freedraw' && eligible) {
    catSet.add(category);
  }

  const next: UserProgress = {
    ...current,
    stars: current.stars + (starEarned ? 1 : 0),
    completedPageIds: Array.from(completedSet),
    categoriesExplored: Array.from(catSet),
    freeDrawCount:
      category === 'freedraw' && starEarned
        ? current.freeDrawCount + 1
        : current.freeDrawCount,
    lastFreeDrawStarDate:
      category === 'freedraw' && starEarned ? todayKey() : current.lastFreeDrawStarDate,
    freeDrawStarsEarned:
      category === 'freedraw' && starEarned
        ? current.freeDrawStarsEarned + 1
        : current.freeDrawStarsEarned,
  };
  return saveProgress(next);
}

export function isPageLockedCompleted(progress: UserProgress, pageId: string): boolean {
  return (progress.lockedCompletedPageIds || []).includes(pageId);
}

export interface FullCompletionResult {
  progress: UserProgress;
  starEarned: boolean;
  newlyLocked: boolean;
}

/**
 * A picture was fully colored: award its single star if it has not been
 * earned yet (same anti-farm rule as first save), mark it completed and
 * lock it so the child moves to another picture. Calling this again for
 * the same page changes nothing and earns no extra star.
 */
export function recordPageFullyCompleted(
  current: UserProgress,
  pageId: string,
  category: CategoryId
): FullCompletionResult {
  if (isPageLockedCompleted(current, pageId)) {
    return { progress: current, starEarned: false, newlyLocked: false };
  }
  const starEarned = willEarnStar(current, pageId, category, true);
  const completedSet = new Set(current.completedPageIds);
  completedSet.add(pageId);
  const catSet = new Set(current.categoriesExplored);
  catSet.add(category);
  const next: UserProgress = {
    ...current,
    stars: current.stars + (starEarned ? 1 : 0),
    completedPageIds: Array.from(completedSet),
    lockedCompletedPageIds: [...(current.lockedCompletedPageIds || []), pageId],
    categoriesExplored: Array.from(catSet),
  };
  return { progress: saveProgress(next), starEarned, newlyLocked: true };
}

/**
 * Parent-only reset (behind the parental gate): unlock every
 * completed-locked picture so it can be colored again. Stars and saved
 * gallery artwork are kept; recoloring earns no second star because
 * completedPageIds is intentionally left unchanged.
 */
export function resetLockedCompletedPages(current: UserProgress): UserProgress {
  if (!current.lockedCompletedPageIds?.length) return current;
  return saveProgress({ ...current, lockedCompletedPageIds: [] });
}

/**
 * One star per unique quiz/match round. Repeating the same round, or
 * tapping the correct answer again and again, earns nothing more.
 */
export function recordQuizSuccess(current: UserProgress, quizKey: string): UserProgress {
  if (current.rewardedQuizKeys.includes(quizKey)) return current;
  return saveProgress({
    ...current,
    stars: current.stars + 1,
    quizzesCompleted: current.quizzesCompleted + 1,
    rewardedQuizKeys: [...current.rewardedQuizKeys, quizKey],
  });
}

// IndexedDB for heavy PNG artworks and auto-saves
function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = window.indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_ARTWORKS)) {
        db.createObjectStore(STORE_ARTWORKS, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_AUTOSAVE)) {
        db.createObjectStore(STORE_AUTOSAVE, { keyPath: 'pageId' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

/**
 * One gallery entry per coloring page: saving the same page again
 * (manual save or completion auto-save) updates the existing entry's
 * image and date instead of creating a duplicate. Free-draw artworks
 * (pageId 'freedraw') are each a distinct drawing, so they are never
 * merged with one another; re-saving a reopened free draw still
 * updates its own entry because it keeps the same id.
 */
function isColoringPageArtwork(artwork: SavedArtwork): boolean {
  return !!artwork.pageId && artwork.pageId !== 'freedraw' && artwork.category !== 'freedraw';
}

function artworkTime(artwork: SavedArtwork): number {
  return artwork.updatedAt || artwork.createdAt || 0;
}

export interface GalleryDedupeResult {
  kept: SavedArtwork[];
  removedIds: string[];
}

/**
 * Collapse legacy duplicates: for each coloring page keep only the
 * most recently updated entry. Free-draw entries are all kept.
 */
export function dedupeGalleryArtworks(artworks: SavedArtwork[]): GalleryDedupeResult {
  const latestByPage = new Map<string, SavedArtwork>();
  for (const artwork of artworks) {
    if (!isColoringPageArtwork(artwork)) continue;
    const current = latestByPage.get(artwork.pageId);
    if (!current || artworkTime(artwork) >= artworkTime(current)) {
      latestByPage.set(artwork.pageId, artwork);
    }
  }
  const kept: SavedArtwork[] = [];
  const removedIds: string[] = [];
  for (const artwork of artworks) {
    if (isColoringPageArtwork(artwork) && latestByPage.get(artwork.pageId) !== artwork) {
      removedIds.push(artwork.id);
    } else {
      kept.push(artwork);
    }
  }
  return { kept, removedIds };
}

export interface GallerySavePlan {
  artwork: SavedArtwork;
  deleteIds: string[];
}

/**
 * Decide what a save writes: if the page already has gallery entries,
 * the new image/date replace the most recent entry (same id, original
 * createdAt) and any older duplicates are deleted. Otherwise the
 * artwork is stored as-is.
 */
export function planGallerySave(
  existing: SavedArtwork[],
  incoming: SavedArtwork
): GallerySavePlan {
  if (!isColoringPageArtwork(incoming)) {
    return { artwork: incoming, deleteIds: [] };
  }
  const samePage = existing.filter(
    (a) => isColoringPageArtwork(a) && a.pageId === incoming.pageId
  );
  if (samePage.length === 0) {
    return { artwork: incoming, deleteIds: [] };
  }
  const latest = samePage.reduce((a, b) => (artworkTime(b) >= artworkTime(a) ? b : a));
  const earliestCreated = Math.min(
    ...samePage.map((a) => a.createdAt || artworkTime(a)),
    incoming.createdAt || artworkTime(incoming)
  );
  return {
    artwork: {
      ...incoming,
      id: latest.id,
      createdAt: earliestCreated,
      updatedAt: Math.max(artworkTime(incoming), Date.now()),
    },
    deleteIds: samePage.filter((a) => a.id !== latest.id).map((a) => a.id),
  };
}

export async function saveArtworkToGallery(artwork: SavedArtwork): Promise<SavedArtwork> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_ARTWORKS, 'readwrite');
    const store = tx.objectStore(STORE_ARTWORKS);
    const req = store.getAll();
    let stored = artwork;
    req.onsuccess = () => {
      const plan = planGallerySave((req.result as SavedArtwork[]) || [], artwork);
      stored = plan.artwork;
      for (const id of plan.deleteIds) store.delete(id);
      store.put(stored);
    };
    tx.oncomplete = () => resolve(stored);
    tx.onerror = () => reject(tx.error);
  });
}

export async function listGalleryArtworks(): Promise<SavedArtwork[]> {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      // Readwrite so legacy duplicates of the same page are cleaned
      // from storage the first time the gallery loads after updating.
      const tx = db.transaction(STORE_ARTWORKS, 'readwrite');
      const store = tx.objectStore(STORE_ARTWORKS);
      const req = store.getAll();
      let kept: SavedArtwork[] = [];
      req.onsuccess = () => {
        const result = dedupeGalleryArtworks((req.result as SavedArtwork[]) || []);
        kept = result.kept;
        for (const id of result.removedIds) store.delete(id);
      };
      tx.oncomplete = () => resolve(kept);
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    return [];
  }
}

export async function deleteGalleryArtwork(id: string): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_ARTWORKS, 'readwrite');
    tx.objectStore(STORE_ARTWORKS).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

/**
 * In-progress drafts: one per page, so a picture being colored is
 * restored exactly when the child leaves the app and comes back.
 * Drafts are stored as compressed WebP (PNG fallback) data URLs.
 * Storage stays sane across 500 pages by capping the draft store:
 * at most MAX_DRAFTS drafts and roughly MAX_DRAFT_CHARS characters
 * total; the oldest drafts are pruned first (never the one just
 * saved). In practice a flat-color draft is tens of KB, so the cap
 * is only reached with very many half-colored pages.
 */
export interface AutoDraft {
  pageId: string;
  coloredDataUrl: string;
  updatedAt: number;
}

export const MAX_DRAFTS = 150;
export const MAX_DRAFT_CHARS = 48 * 1024 * 1024; // ~48M chars of data URLs

/** Pure prune decision: which draft pageIds to delete, oldest first. */
export function planDraftPrune(
  drafts: AutoDraft[],
  keepPageId: string,
  maxDrafts: number = MAX_DRAFTS,
  maxChars: number = MAX_DRAFT_CHARS
): string[] {
  const sorted = [...drafts].sort((a, b) => (a.updatedAt || 0) - (b.updatedAt || 0));
  let count = sorted.length;
  let chars = sorted.reduce((sum, d) => sum + (d.coloredDataUrl?.length || 0), 0);
  const deleteIds: string[] = [];
  for (const draft of sorted) {
    if (count <= maxDrafts && chars <= maxChars) break;
    if (draft.pageId === keepPageId) continue;
    deleteIds.push(draft.pageId);
    count -= 1;
    chars -= draft.coloredDataUrl?.length || 0;
  }
  return deleteIds;
}

export async function saveAutoDraft(pageId: string, coloredDataUrl: string): Promise<void> {
  try {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_AUTOSAVE, 'readwrite');
      const store = tx.objectStore(STORE_AUTOSAVE);
      store.put({ pageId, coloredDataUrl, updatedAt: Date.now() });
      const req = store.getAll();
      req.onsuccess = () => {
        for (const id of planDraftPrune((req.result as AutoDraft[]) || [], pageId)) {
          store.delete(id);
        }
      };
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // ignore
  }
}

export async function loadAutoDraftRecord(pageId: string): Promise<AutoDraft | null> {
  try {
    const db = await openDB();
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_AUTOSAVE, 'readonly');
      const req = tx.objectStore(STORE_AUTOSAVE).get(pageId);
      req.onsuccess = () =>
        resolve(
          req.result?.coloredDataUrl
            ? {
                pageId,
                coloredDataUrl: req.result.coloredDataUrl,
                updatedAt: req.result.updatedAt || 0,
              }
            : null
        );
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

export async function loadAutoDraft(pageId: string): Promise<string | null> {
  const record = await loadAutoDraftRecord(pageId);
  return record?.coloredDataUrl || null;
}

export async function deleteAutoDrafts(pageIds: string[]): Promise<void> {
  if (pageIds.length === 0) return;
  try {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_AUTOSAVE, 'readwrite');
      const store = tx.objectStore(STORE_AUTOSAVE);
      for (const id of pageIds) store.delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // ignore
  }
}
