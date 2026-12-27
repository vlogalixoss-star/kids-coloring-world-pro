import React, { useEffect, useMemo, useState } from 'react';
import {
  Brush,
  CheckCircle2,
  Hash,
  HelpCircle,
  Lock,
  Search,
  ShieldCheck,
  Star,
  Volume2,
} from 'lucide-react';
import { ALL_COLORING_PAGES, PAGE_INDEX_MAP } from '../data/coloringPages';
import {
  getUnlockStats,
  isPageUnlockedForProgress,
  nextStarMilestone,
} from '../utils/entitlements';
import { CATEGORY_LABELS, DIFFICULTY_LABELS, UI_TEXT, t } from '../i18n/translations';
import {
  CategoryId,
  ColoringPage,
  Difficulty,
  Language,
  ParentalSettings,
  StudioMode,
  UserProgress,
} from '../types/app';
import { speakWord } from '../utils/audio';
import { getRewardedState } from '../utils/rewardedUnlock';

interface LibraryViewProps {
  settings: ParentalSettings;
  progress: UserProgress;
  onSelectPage: (page: ColoringPage, mode: StudioMode) => void;
  onOpenGuide?: () => void;
  /** Opens the parental gate for the optional rewarded-ad unlock. */
  onOpenRewardedUnlock?: () => void;
}

const ALL_CATEGORY_IDS = Object.keys(CATEGORY_LABELS) as CategoryId[];
const PAGE_BATCH_SIZE = 24;

export const LibraryView: React.FC<LibraryViewProps> = ({
  settings,
  progress,
  onSelectPage,
  onOpenGuide,
  onOpenRewardedUnlock,
}) => {
  const lang: Language = settings.language;
  const [selectedCategory, setSelectedCategory] = useState<'all' | CategoryId>('all');
  const [difficulty, setDifficulty] = useState<'all' | Difficulty>(settings.defaultDifficulty);
  const [accessFilter, setAccessFilter] = useState<'all' | 'unlocked' | 'locked'>('all');
  const [search, setSearch] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_BATCH_SIZE);
  const [completedNotice, setCompletedNotice] = useState<string | null>(null);

  const stats = useMemo(() => getUnlockStats(progress), [progress]);
  const nextMilestone = useMemo(() => nextStarMilestone(progress.stars), [progress.stars]);
  const unlockedPct = Math.round((stats.totalAvailable / stats.totalPages) * 100);
  const rewarded = getRewardedState(progress, Date.now());

  // Reset pagination whenever filters change
  useEffect(() => {
    setVisibleCount(PAGE_BATCH_SIZE);
  }, [selectedCategory, difficulty, accessFilter, search]);

  const filteredPages = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ALL_COLORING_PAGES.filter((p) => {
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
      if (difficulty !== 'all' && p.difficulty !== difficulty) return false;
      if (accessFilter !== 'all') {
        const unlocked = isPageUnlockedForProgress(p.id, progress);
        if (accessFilter === 'unlocked' && !unlocked) return false;
        if (accessFilter === 'locked' && unlocked) return false;
      }
      if (q) {
        const match =
          p.name.ar.toLowerCase().includes(q) ||
          p.name.fr.toLowerCase().includes(q) ||
          p.name.en.toLowerCase().includes(q) ||
          CATEGORY_LABELS[p.category][lang].toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });
  }, [selectedCategory, difficulty, accessFilter, search, lang, progress]);

  const visiblePages = useMemo(
    () => filteredPages.slice(0, visibleCount),
    [filteredPages, visibleCount]
  );

  return (
    <div className="flex flex-col gap-6 pb-8">
      {/* Hero Banner */}
      <section className="rounded-3xl bg-white border border-slate-200 p-6 md:p-8 flex flex-col gap-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h1 className="text-2xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-2 [text-wrap:balance]">
              {t(UI_TEXT.library.heroTitle, lang)}
            </h1>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed">
              {t(UI_TEXT.library.heroSub, lang)}
            </p>
            <div className="mt-3 text-xs font-medium text-slate-500 flex flex-wrap items-center gap-2">
              <span className="tabular-nums font-semibold text-slate-800">
                {stats.totalPages} {t(UI_TEXT.library.pagesCount, lang)}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {ALL_CATEGORY_IDS.length}{' '}
                {lang === 'ar' ? 'فئات تعليمية' : lang === 'fr' ? 'catégories' : 'categories'}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {lang === 'ar'
                  ? 'أول 100 رسمة مجانية'
                  : lang === 'fr'
                    ? '100 gratuites'
                    : 'First 100 free'}
              </span>
              {onOpenGuide && (
                <>
                  <span aria-hidden="true">·</span>
                  <button
                    onClick={onOpenGuide}
                    className="inline-flex items-center gap-1 font-bold text-[#2B7A78] hover:text-[#1f5d5b] underline underline-offset-4 transition-colors"
                  >
                    <HelpCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{t(UI_TEXT.onboarding.guideLink, lang)}</span>
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Search + Difficulty Filter */}
          <div className="flex flex-col gap-3 w-full lg:w-96 shrink-0">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t(UI_TEXT.library.searchPlaceholder, lang)}
                className="w-full min-h-[46px] ps-10 pe-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#FF6B4A]"
              />
            </div>

            <div className="grid grid-cols-4 gap-1 p-1 bg-slate-100 rounded-xl">
              {(['all', 'easy', 'medium', 'advanced'] as const).map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => setDifficulty(lvl)}
                  className={`min-h-[38px] px-2 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap truncate ${
                    difficulty === lvl
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t(DIFFICULTY_LABELS[lvl], lang)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 500-Page Unlock Progress Counter Strip */}
        <div className="pt-5 border-t border-slate-100 flex flex-col gap-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="rounded-2xl bg-slate-50 border border-slate-200/80 px-4 py-3">
              <div className="text-[11px] font-semibold text-slate-500">
                {t(UI_TEXT.library.freeLabel, lang)}
              </div>
              <div className="text-xl font-extrabold text-slate-900 tabular-nums mt-0.5">
                {stats.freeCount}
              </div>
            </div>

            <div className="rounded-2xl bg-orange-50/70 border border-orange-200/80 px-4 py-3">
              <div className="text-[11px] font-semibold text-orange-800">
                {t(UI_TEXT.library.starUnlockedLabel, lang)}
              </div>
              <div className="text-xl font-extrabold text-[#FF6B4A] tabular-nums mt-0.5">
                {stats.starUnlocked}
              </div>
            </div>

            <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200/80 px-4 py-3">
              <div className="text-[11px] font-semibold text-emerald-800">
                {t(UI_TEXT.library.availableLabel, lang)}
              </div>
              <div className="text-xl font-extrabold text-emerald-700 tabular-nums mt-0.5">
                {stats.totalAvailable} / {stats.totalPages}
              </div>
            </div>

            <div className="rounded-2xl bg-indigo-50/70 border border-indigo-200/80 px-4 py-3 text-start">
              <div className="text-[11px] font-semibold text-indigo-800">
                {t(UI_TEXT.library.lockedRemainingLabel, lang)}
              </div>
              <div className="text-xl font-extrabold text-indigo-700 tabular-nums mt-0.5 flex items-center gap-1.5">
                <Lock className="w-4 h-4 shrink-0" />
                <span>{stats.remainingLocked}</span>
              </div>
            </div>

          </div>

          {/* Star milestone progress: next +10 free pages */}
          <div className="rounded-2xl bg-amber-50 border border-amber-200 px-4 py-3 flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="flex items-center gap-2 shrink-0">
              <Star className="w-6 h-6 text-amber-500 fill-amber-400" />
              <div>
                <div className="text-[11px] font-semibold text-amber-800">
                  {t(UI_TEXT.library.starsLabel, lang)}
                </div>
                <div className="text-lg font-extrabold text-amber-900 tabular-nums leading-none">
                  {progress.stars}
                </div>
              </div>
            </div>
            {nextMilestone && !stats.allUnlocked ? (
              <div className="flex-1">
                <div className="h-3 rounded-full bg-white border border-amber-200 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-amber-400 to-orange-400 transition-all duration-300"
                    style={{ width: `${Math.round(nextMilestone.stepProgress * 100)}%` }}
                  />
                </div>
                <p className="mt-1.5 text-xs font-semibold text-amber-900 tabular-nums">
                  {t(UI_TEXT.library.nextStarUnlock, lang)}: +{nextMilestone.pagesReward}{' '}
                  {t(UI_TEXT.library.pagesCount, lang)} ·{' '}
                  {lang === 'ar'
                    ? `باقي ${nextMilestone.starsRemaining} نجمة`
                    : lang === 'fr'
                      ? `plus que ${nextMilestone.starsRemaining} étoiles`
                      : `${nextMilestone.starsRemaining} stars to go`}
                </p>
              </div>
            ) : (
              <p className="flex-1 text-xs font-bold text-amber-900">
                {lang === 'ar'
                  ? 'رائع! كل الرسومات مفتوحة.'
                  : lang === 'fr'
                    ? 'Bravo ! Tous les dessins sont ouverts.'
                    : 'Amazing! Every drawing is open.'}
              </p>
            )}
          </div>

          {onOpenRewardedUnlock && !stats.allUnlocked && (
            <div className="rounded-2xl bg-slate-50 border border-slate-200 px-4 py-3 flex flex-col sm:flex-row sm:items-center gap-3">
              <button
                onClick={onOpenRewardedUnlock}
                disabled={!rewarded.canWatch}
                className="min-h-[48px] rounded-xl bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 disabled:text-slate-500 text-white font-bold text-sm transition-colors flex items-center justify-center gap-2 px-4 shrink-0"
              >
                <ShieldCheck className="w-5 h-5 shrink-0" />
                <span>
                  {lang === 'ar'
                    ? 'للوالدين: افتح 10 رسومات بمشاهدة إعلان'
                    : lang === 'fr'
                      ? 'Parents : ouvrir 10 dessins en regardant une publicité'
                      : 'For parents: open 10 drawings by watching an ad'}
                </span>
              </button>
              <p className="text-[11px] font-semibold text-slate-500 tabular-nums">
                {rewarded.reason === 'daily-cap'
                  ? lang === 'ar'
                    ? 'وصلتم لحد اليوم (3). النجوم تبقى متاحة دائماً.'
                    : lang === 'fr'
                      ? "Limite du jour atteinte (3). Les étoiles restent toujours disponibles."
                      : "Today's limit is reached (3). Stars always remain available."
                  : rewarded.reason === 'cooldown'
                    ? lang === 'ar'
                      ? `يمكن المحاولة بعد ${rewarded.cooldownMinutesLeft} دقيقة. باقي اليوم: ${rewarded.remainingToday} من 3`
                      : lang === 'fr'
                        ? `Réessayez dans ${rewarded.cooldownMinutesLeft} min. Restant aujourd'hui : ${rewarded.remainingToday} sur 3`
                        : `Try again in ${rewarded.cooldownMinutesLeft} min. Left today: ${rewarded.remainingToday} of 3`
                    : lang === 'ar'
                      ? `اختياري للوالدين فقط، بعد بوابة الأهل. باقي اليوم: ${rewarded.remainingToday} من 3`
                      : lang === 'fr'
                        ? `Optionnel, réservé aux parents après le contrôle parental. Restant aujourd'hui : ${rewarded.remainingToday} sur 3`
                        : `Optional, for parents only, after the parental gate. Left today: ${rewarded.remainingToday} of 3`}
              </p>
            </div>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex-1 flex items-center gap-3">
              <div className="flex-1 h-2.5 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full bg-[#FF6B4A] transition-all duration-300"
                  style={{ width: `${Math.min(100, unlockedPct)}%` }}
                />
              </div>
              <span className="text-xs font-bold text-slate-700 tabular-nums shrink-0">
                {unlockedPct}%
              </span>
            </div>

            {/* Access Status Segmented Filter */}
            <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-xl shrink-0">
              {(
                [
                  { id: 'all', label: UI_TEXT.library.filterAll },
                  { id: 'unlocked', label: UI_TEXT.library.filterUnlocked },
                  { id: 'locked', label: UI_TEXT.library.filterLocked },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  onClick={() => setAccessFilter(item.id)}
                  className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                    accessFilter === item.id
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t(item.label, lang)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {completedNotice && (
        <button
          onClick={() => setCompletedNotice(null)}
          className="w-full rounded-2xl bg-indigo-600 text-white font-extrabold text-sm sm:text-base px-4 py-3 shadow-md text-center"
        >
          {completedNotice}
        </button>
      )}

      {/* 15 Category Interactive Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 transition-colors border ${
            selectedCategory === 'all'
              ? 'bg-slate-900 text-white border-slate-900'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
          }`}
        >
          {t(UI_TEXT.library.allCategories, lang)} ({ALL_COLORING_PAGES.length})
        </button>

        {ALL_CATEGORY_IDS.map((catId) => {
          const cat = CATEGORY_LABELS[catId];
          const active = selectedCategory === catId;
          return (
            <button
              key={catId}
              onClick={() => setSelectedCategory(catId)}
              className={`min-h-[44px] px-3.5 py-2 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 flex items-center gap-2 transition-colors border ${
                active
                  ? 'bg-[#FF6B4A] text-white border-[#FF6B4A]'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <span aria-hidden="true">{cat.emoji}</span>
              <span>{cat[lang]}</span>
            </button>
          );
        })}
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs text-slate-500 px-1">
        <span className="tabular-nums">
          {t(UI_TEXT.library.showingOf, lang)} {visiblePages.length} / {filteredPages.length}{' '}
          {t(UI_TEXT.library.pagesCount, lang)}
        </span>
      </div>

      {/* Results Grid */}
      {filteredPages.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center text-slate-600">
          {t(UI_TEXT.library.noResults, lang)}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {visiblePages.map((page) => {
              const isCompleted = progress.completedPageIds.includes(page.id);
              const isLockedCompleted = (progress.lockedCompletedPageIds || []).includes(page.id);
              const unlocked = isPageUnlockedForProgress(page.id, progress);
              const handleCardTap = () => {
                if (isLockedCompleted) {
                  setCompletedNotice(t(UI_TEXT.library.completedLockedMessage, lang));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                  return;
                }
                onSelectPage(page, 'normal');
              };
              const orderNumber = (PAGE_INDEX_MAP[page.id] ?? 0) + 1;

              return (
                <article
                  key={page.id}
                  className={`bg-white rounded-3xl border p-4 flex flex-col gap-3 transition-shadow ${
                    unlocked
                      ? 'border-slate-200 hover:shadow-md'
                      : 'border-slate-200/90 hover:border-orange-300 hover:shadow-md'
                  }`}
                >
                  {/* Clean White Coloring Line-Art Preview */}
                  <button
                    onClick={handleCardTap}
                    className="w-full aspect-square rounded-2xl bg-white border border-slate-100 overflow-hidden relative group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B4A]"
                  >
                    <svg
                      viewBox="0 0 400 400"
                      className={`w-full h-full transition-transform duration-200 group-hover:scale-[1.03] ${
                        unlocked ? '' : 'opacity-65'
                      }`}
                    >
                      <rect width="400" height="400" fill="#FFFFFF" />
                      <g dangerouslySetInnerHTML={{ __html: page.svgInner }} />
                    </svg>

                    {!unlocked && (
                      <div className="absolute inset-0 bg-slate-900/20 flex flex-col items-center justify-center gap-2 pointer-events-none">
                        <span className="w-12 h-12 rounded-2xl bg-white/95 text-slate-900 shadow-md flex items-center justify-center">
                          <Lock className="w-5 h-5 text-[#FF6B4A]" />
                        </span>
                        <span className="px-2.5 py-1 rounded-lg bg-slate-900/85 text-white text-[11px] font-bold flex items-center gap-1.5 shadow-sm">
                          <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                          <span>{t(UI_TEXT.library.starBadge, lang)}</span>
                        </span>
                      </div>
                    )}

                    {isLockedCompleted && (
                      <div className="absolute inset-0 bg-emerald-900/15 flex flex-col items-center justify-center gap-2 pointer-events-none">
                        <span className="w-12 h-12 rounded-2xl bg-emerald-600 text-white shadow-md flex items-center justify-center">
                          <Lock className="w-5 h-5" />
                        </span>
                        <span className="px-2.5 py-1 rounded-lg bg-emerald-700 text-white text-[11px] font-bold shadow-sm">
                          {t(UI_TEXT.library.completedLockedBadge, lang)}
                        </span>
                      </div>
                    )}

                    {unlocked && isCompleted && !isLockedCompleted && (
                      <span
                        className="absolute top-2.5 end-2.5 text-emerald-600 bg-white/95 rounded-full p-1 shadow-sm"
                        title={lang === 'ar' ? 'مكتملة' : lang === 'fr' ? 'Terminé' : 'Completed'}
                      >
                        <CheckCircle2 className="w-5 h-5" />
                      </span>
                    )}
                  </button>

                  {/* Title + Unboxed Metadata */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="text-base font-bold text-slate-900 leading-snug truncate">
                        {t(page.name, lang)}
                      </h3>
                      <div className="text-xs text-slate-500 flex flex-wrap items-center gap-1.5 mt-0.5">
                        <span className="tabular-nums font-semibold">#{orderNumber}</span>
                        <span aria-hidden="true">·</span>
                        <span>{t(CATEGORY_LABELS[page.category], lang)}</span>
                        <span aria-hidden="true">·</span>
                        <span>{t(DIFFICULTY_LABELS[page.difficulty], lang)}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => speakWord(page.name[lang], lang, settings.voiceEnabled)}
                      className="min-h-[52px] min-w-[52px] rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white shadow-lg shadow-fuchsia-300/60 ring-4 ring-fuchsia-100 flex items-center justify-center shrink-0 active:scale-90 transition-transform"
                      aria-label={t(UI_TEXT.studio.actions.listen, lang)}
                    >
                      <Volume2 className="w-6 h-6" strokeWidth={2.5} />
                    </button>
                  </div>

                  {/* Action Buttons */}
                  {isLockedCompleted ? (
                    <div className="pt-1 mt-auto">
                      <button
                        onClick={handleCardTap}
                        className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors"
                      >
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        <span>{t(UI_TEXT.library.completedLockedButton, lang)}</span>
                      </button>
                    </div>
                  ) : unlocked ? (
                    <div className="grid grid-cols-2 gap-2 pt-1 mt-auto">
                      <button
                        onClick={() => onSelectPage(page, 'normal')}
                        className="min-h-[44px] px-3 py-2 rounded-xl bg-[#FF6B4A] hover:bg-[#ef5635] text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                      >
                        <Brush className="w-3.5 h-3.5" />
                        <span>{t(UI_TEXT.library.colorNow, lang)}</span>
                      </button>
                      <button
                        onClick={() => onSelectPage(page, 'numbers')}
                        className="min-h-[44px] px-3 py-2 rounded-xl bg-slate-100 hover:bg-indigo-50 text-slate-800 hover:text-indigo-700 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                      >
                        <Hash className="w-3.5 h-3.5" />
                        <span>{t(UI_TEXT.library.colorByNum, lang)}</span>
                      </button>
                    </div>
                  ) : (
                    <div className="pt-1 mt-auto">
                      <button
                        onClick={() => onSelectPage(page, 'normal')}
                        className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                      >
                        <Lock className="w-4 h-4 text-[#FF6B4A]" />
                        <span>{t(UI_TEXT.library.lockedShort, lang)}</span>
                      </button>
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          {visibleCount < filteredPages.length && (
            <div className="flex justify-center pt-2">
              <button
                onClick={() => setVisibleCount((c) => c + PAGE_BATCH_SIZE)}
                className="min-h-[48px] px-8 py-3 rounded-2xl bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 font-bold text-sm shadow-sm transition-colors tabular-nums"
              >
                {t(UI_TEXT.library.showMore, lang)} (+{Math.min(PAGE_BATCH_SIZE, filteredPages.length - visibleCount)})
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};
