export type Language = 'ar' | 'fr' | 'en';

export type Difficulty = 'easy' | 'medium' | 'advanced';

export type CategoryId =
  | 'wild_animals'
  | 'pets'
  | 'birds'
  | 'sea'
  | 'fruits'
  | 'vegetables'
  | 'transport'
  | 'letters_numbers'
  | 'shapes'
  | 'nature'
  | 'professions'
  | 'space'
  | 'dinosaurs'
  | 'fantasy'
  | 'daily_life';

export type LocalizedText = {
  ar: string;
  fr: string;
  en: string;
};

export interface NumberHint {
  x: number;
  y: number;
  colorIndex: number; // 1..8
}

export interface ColoringPage {
  id: string;
  category: CategoryId;
  difficulty: Difficulty;
  name: LocalizedText;
  fact: LocalizedText;
  svgInner: string; // Crisp black-line SVG elements on 400x400 viewBox
  numberHints: NumberHint[];
}

export type ToolType = 'brush' | 'crayon' | 'bucket' | 'gradient' | 'eraser' | 'pan';

export type StudioMode = 'normal' | 'numbers' | 'freedraw';

export interface SavedArtwork {
  id: string;
  pageId: string; // 'freedraw' for blank drawings
  title: LocalizedText;
  category: CategoryId | 'freedraw';
  coloredDataUrl: string; // Color layer PNG
  compositeDataUrl: string; // Final white + color + line art PNG
  originalSvg?: string;
  createdAt: number;
  updatedAt: number;
  mode: StudioMode;
}

export interface Badge {
  id: string;
  iconName: string;
  color: string;
  title: LocalizedText;
  description: LocalizedText;
  requirement: number;
  type: 'artworks' | 'stars' | 'quizzes' | 'categories' | 'freedraw';
}

export interface UserProgress {
  stars: number;
  completedPageIds: string[];
  lockedCompletedPageIds: string[]; // Fully colored pages, locked so the child moves on (parent can reset)
  quizzesCompleted: number;
  categoriesExplored: CategoryId[];
  freeDrawCount: number;
  unlockedBadgeIds: string[];
  unlockedPageIds: string[]; // Legacy pages opened before the stars update (stay open forever)
  rewardedQuizKeys: string[]; // Quiz/match rounds already rewarded with a star (anti-farm)
  lastFreeDrawStarDate: string; // YYYY-MM-DD of the last free-draw star (max 1/day)
  freeDrawStarsEarned: number; // Total free-draw stars ever earned (sanity clamp)
  adsWatchedCount: number; // Total rewarded ads watched (also legacy-compatible)
  rewardedUnlockedPages: number; // Pages opened via parent-gated rewarded ads
  rewardedAdDate: string; // YYYY-MM-DD of the rewarded daily-cap counter
  rewardedAdsToday: number; // Rewarded unlocks used on rewardedAdDate (max 3)
  lastRewardedAdAt: number; // Epoch ms of last rewarded grant (10-min cooldown)
  redeemedRewardTokens: string[]; // Legacy field from the old version, kept for stored-data compatibility
}

export interface ParentalSettings {
  language: Language;
  childAge: '3-5' | '6-8' | '9-12';
  defaultDifficulty: 'all' | Difficulty;
  soundEnabled: boolean;
  voiceEnabled: boolean;
  adFreePro: boolean;
}

export type AppTab = 'library' | 'freedraw' | 'learn' | 'gallery' | 'rewards';

