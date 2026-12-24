import {
  ACHIEVEMENT_BADGES,
  ALL_COLORING_PAGES,
  FREE_PAGES_LIMIT,
  UNLOCK_BATCH_SIZE,
} from '../data/coloringPages';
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
  quizzesCompleted: 0,
  categoriesExplored: [],
  freeDrawCount: 0,
  unlockedBadgeIds: [],
  unlockedPageIds: [],
  adsWatchedCount: 0,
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
    return { ...DEFAULT_PROGRESS, ...JSON.parse(raw) };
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

export function recordArtworkCompletion(
  current: UserProgress,
  pageId: string,
  category: CategoryId | 'freedraw',
  starsEarned = 5
): UserProgress {
  const completedSet = new Set(current.completedPageIds);
  completedSet.add(pageId);

  const catSet = new Set(current.categoriesExplored);
  if (category !== 'freedraw') {
    catSet.add(category);
  }

  const next: UserProgress = {
    ...current,
    stars: current.stars + starsEarned,
    completedPageIds: Array.from(completedSet),
    categoriesExplored: Array.from(catSet),
    freeDrawCount: category === 'freedraw' ? current.freeDrawCount + 1 : current.freeDrawCount,
  };
  return saveProgress(next);
}

/**
 * Unlocks exactly 5 locked bonus pages (indices >= FREE_PAGES_LIMIT) for a verified rewardToken.
 * - Deduplicates via redeemedRewardTokens so the exact same ad view can never grant rewards twice.
 * - Prioritizes the specific locked page the user clicked, then fills remaining slots sequentially.
 */
export function unlockPagesWithRewardToken(
  current: UserProgress,
  rewardToken: string,
  preferredPageId?: string
): { progress: UserProgress; newlyUnlockedIds: string[]; duplicate: boolean } {
  const existingTokens = current.redeemedRewardTokens || [];
  if (!rewardToken || existingTokens.includes(rewardToken)) {
    return { progress: current, newlyUnlockedIds: [], duplicate: true };
  }

  const unlockedSet = new Set(current.unlockedPageIds || []);
  const lockedPool = ALL_COLORING_PAGES.slice(FREE_PAGES_LIMIT).filter(
    (p) => !unlockedSet.has(p.id)
  );

  if (lockedPool.length === 0) {
    return { progress: current, newlyUnlockedIds: [], duplicate: false };
  }

  const newlyUnlockedIds: string[] = [];

  if (preferredPageId) {
    const preferred = lockedPool.find((p) => p.id === preferredPageId);
    if (preferred) {
      newlyUnlockedIds.push(preferred.id);
      unlockedSet.add(preferred.id);
    }
  }

  for (const page of lockedPool) {
    if (newlyUnlockedIds.length >= UNLOCK_BATCH_SIZE) break;
    if (!unlockedSet.has(page.id)) {
      newlyUnlockedIds.push(page.id);
      unlockedSet.add(page.id);
    }
  }

  const nextProgress = saveProgress({
    ...current,
    unlockedPageIds: Array.from(unlockedSet),
    adsWatchedCount: (current.adsWatchedCount || 0) + 1,
    redeemedRewardTokens: [...existingTokens, rewardToken].slice(-200),
  });

  return { progress: nextProgress, newlyUnlockedIds, duplicate: false };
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

export async function saveArtworkToGallery(artwork: SavedArtwork): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_ARTWORKS, 'readwrite');
    tx.objectStore(STORE_ARTWORKS).put(artwork);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function listGalleryArtworks(): Promise<SavedArtwork[]> {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_ARTWORKS, 'readonly');
      const req = tx.objectStore(STORE_ARTWORKS).getAll();
      req.onsuccess = () => resolve((req.result as SavedArtwork[]) || []);
      req.onerror = () => reject(req.error);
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

export async function saveAutoDraft(pageId: string, coloredDataUrl: string): Promise<void> {
  try {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_AUTOSAVE, 'readwrite');
      tx.objectStore(STORE_AUTOSAVE).put({ pageId, coloredDataUrl, updatedAt: Date.now() });
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // ignore
  }
}

export async function loadAutoDraft(pageId: string): Promise<string | null> {
  try {
    const db = await openDB();
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_AUTOSAVE, 'readonly');
      const req = tx.objectStore(STORE_AUTOSAVE).get(pageId);
      req.onsuccess = () => resolve(req.result?.coloredDataUrl || null);
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}
