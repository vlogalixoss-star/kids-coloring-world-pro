import { Badge, ColoringPage } from '../types/app';
import { PAGES_PART_1 } from './pagesPart1';
import { PAGES_PART_2 } from './pagesPart2';
import { PAGES_PART_3 } from './pagesPart3';
import { PAGES_PART_4 } from './pagesPart4';

export const FREE_PAGES_LIMIT = 100;
export const UNLOCK_BATCH_SIZE = 5;

export const ALL_COLORING_PAGES: ColoringPage[] = [
  ...PAGES_PART_1, // 1..50 (FREE)
  ...PAGES_PART_2, // 51..100 (FREE)
  ...PAGES_PART_3, // 101..150 (LOCKED — AdMob Rewarded Unlock)
  ...PAGES_PART_4, // 151..500 (LOCKED — AdMob Rewarded Unlock)
];

export const TOTAL_LOCKED_POOL = Math.max(0, ALL_COLORING_PAGES.length - FREE_PAGES_LIMIT);
export const TOTAL_ADS_NEEDED = Math.ceil(TOTAL_LOCKED_POOL / UNLOCK_BATCH_SIZE);

export const PAGE_INDEX_MAP: Record<string, number> = ALL_COLORING_PAGES.reduce(
  (acc, page, idx) => {
    acc[page.id] = idx;
    return acc;
  },
  {} as Record<string, number>
);

export function isFreePage(pageId: string): boolean {
  const idx = PAGE_INDEX_MAP[pageId];
  return idx !== undefined && idx < FREE_PAGES_LIMIT;
}

export function isPageUnlocked(pageId: string, unlockedPageIds: string[]): boolean {
  if (isFreePage(pageId)) return true;
  return unlockedPageIds.includes(pageId);
}

export function getUnlockStats(unlockedPageIds: string[]) {
  const validBonusUnlocked = unlockedPageIds.filter((id) => {
    const idx = PAGE_INDEX_MAP[id];
    return idx !== undefined && idx >= FREE_PAGES_LIMIT;
  });
  const uniqueBonusUnlocked = Array.from(new Set(validBonusUnlocked));
  const unlockedViaAds = uniqueBonusUnlocked.length;
  const totalAvailable = FREE_PAGES_LIMIT + unlockedViaAds;
  const remainingLocked = Math.max(0, ALL_COLORING_PAGES.length - totalAvailable);
  return {
    totalPages: ALL_COLORING_PAGES.length,
    freeCount: FREE_PAGES_LIMIT,
    unlockedViaAds,
    totalAvailable,
    remainingLocked,
    adsNeededForAll: TOTAL_ADS_NEEDED,
  };
}

export function buildFullSvg(svgInner: string, bgWhite = true): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="800" height="800">
    ${bgWhite ? '<rect width="400" height="400" fill="#FFFFFF"/>' : ''}
    ${svgInner}
  </svg>`;
}

export const ACHIEVEMENT_BADGES: Badge[] = [
  {
    id: 'badge_first_art',
    iconName: 'Sparkles',
    color: '#FF6B4A',
    title: { ar: 'أول لوحة فنية', fr: 'Première Œuvre', en: 'First Masterpiece' },
    description: {
      ar: 'احفظ أول رسمة ملونة في معرضك',
      fr: 'Enregistre ton premier coloriage dans ta galerie',
      en: 'Save your very first colored artwork',
    },
    requirement: 1,
    type: 'artworks',
  },
  {
    id: 'badge_five_art',
    iconName: 'Palette',
    color: '#2B7A78',
    title: { ar: 'رسام نشيط', fr: 'Jeune Artiste', en: 'Creative Artist' },
    description: {
      ar: 'أكمل 5 رسومات ملونة جميلة',
      fr: 'Termine 5 magnifiques dessins',
      en: 'Complete 5 colorful artworks',
    },
    requirement: 5,
    type: 'artworks',
  },
  {
    id: 'badge_ten_art',
    iconName: 'Crown',
    color: '#F59E0B',
    title: { ar: 'بطل الإبداع', fr: 'Maître des Couleurs', en: 'Color Champion' },
    description: {
      ar: 'أكمل 10 رسومات في معرض أعمالك',
      fr: 'Termine 10 œuvres dans ta galerie',
      en: 'Complete 10 artworks in your gallery',
    },
    requirement: 10,
    type: 'artworks',
  },
  {
    id: 'badge_star_collector',
    iconName: 'Star',
    color: '#EAB308',
    title: { ar: 'جامع النجوم', fr: 'Chasseur d’Étoiles', en: 'Star Collector' },
    description: {
      ar: 'اجمع 25 نجمة من التلوين والتعلّم',
      fr: 'Récolte 25 étoiles en jouant',
      en: 'Collect 25 joyful stars',
    },
    requirement: 25,
    type: 'stars',
  },
  {
    id: 'badge_explorer',
    iconName: 'Compass',
    color: '#3B82F6',
    title: { ar: 'مستكشف العالم', fr: 'Explorateur Curieux', en: 'World Explorer' },
    description: {
      ar: 'لوّن رسومات من 4 فئات مختلفة',
      fr: 'Colorie dans 4 catégories différentes',
      en: 'Color pages from 4 different categories',
    },
    requirement: 4,
    type: 'categories',
  },
  {
    id: 'badge_smart_learner',
    iconName: 'GraduationCap',
    color: '#8B5CF6',
    title: { ar: 'متعلم ذكي', fr: 'Élève Malin', en: 'Smart Learner' },
    description: {
      ar: 'أجب بشكل صحيح في 5 اختبارات',
      fr: 'Réussis 5 quiz d’apprentissage',
      en: 'Complete 5 smart learning quizzes',
    },
    requirement: 5,
    type: 'quizzes',
  },
  {
    id: 'badge_free_artist',
    iconName: 'Brush',
    color: '#EC4899',
    title: { ar: 'خيال حر', fr: 'Imagination Libre', en: 'Free Imagination' },
    description: {
      ar: 'ارسم لوحة بنفسك في قسم ارسم بنفسك',
      fr: 'Crée un dessin dans le mode Dessin Libre',
      en: 'Create an artwork in Free Draw mode',
    },
    requirement: 1,
    type: 'freedraw',
  },
  {
    id: 'badge_super_stars',
    iconName: 'Award',
    color: '#10B981',
    title: { ar: 'نجم متألق', fr: 'Super Étoile', en: 'Superstar' },
    description: {
      ar: 'اجمع 60 نجمة مبهجة!',
      fr: 'Atteins 60 étoiles dorées !',
      en: 'Reach 60 shining stars!',
    },
    requirement: 60,
    type: 'stars',
  },
];
