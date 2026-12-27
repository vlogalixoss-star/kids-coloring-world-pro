import { useEffect, useRef, useState } from 'react';
import { Award, BookOpen, Brush, GraduationCap, Image as ImageIcon, Shield } from 'lucide-react';
import { ALL_COLORING_PAGES } from './data/coloringPages';
import { LockedPageModal } from './components/LockedPageModal';
import {
  getUnlockStats,
  isPageUnlockedForProgress,
  starUnlockedPages,
} from './utils/entitlements';
import { applyRewardedUnlock, getRewardedState } from './utils/rewardedUnlock';
import { findNextPlayablePage } from './utils/completion';
import {
  hideBanner,
  initializeAds,
  maybeShowInterstitialAfterCompletion,
  prepareRewardedAd,
  showLibraryBanner,
  showRewardedAdForUnlock,
} from './utils/adsService';
import { ColoringStudio } from './components/ColoringStudio';
import { GalleryView } from './components/GalleryView';
import { LearnView } from './components/LearnView';
import { LibraryView } from './components/LibraryView';
import { ParentalGateModal } from './components/ParentalGateModal';
import { RewardsView } from './components/RewardsView';
import { WelcomeOnboarding } from './components/WelcomeOnboarding';
import { UI_TEXT, t } from './i18n/translations';
import {
  AppTab,
  ColoringPage,
  ParentalSettings,
  SavedArtwork,
  StudioMode,
  UserProgress,
} from './types/app';
import {
  deleteAutoDrafts,
  hasSeenOnboarding,
  loadProgress,
  loadSettings,
  markOnboardingSeen,
  isPageLockedCompleted,
  recordArtworkCompletion,
  recordPageFullyCompleted,
  recordQuizSuccess,
  resetLockedCompletedPages,
  willEarnStar,
  saveProgress,
  saveSettings,
} from './utils/storage';

export default function App() {
  const [settings, setSettings] = useState<ParentalSettings>(() => loadSettings());
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const [activeTab, setActiveTab] = useState<AppTab>('library');

  // Active Studio session state
  const [studioSession, setStudioSession] = useState<{
    open: boolean;
    page: ColoringPage | null;
    mode: StudioMode;
    artwork?: SavedArtwork | null;
  }>({ open: false, page: null, mode: 'normal', artwork: null });

  const [showParentalGate, setShowParentalGate] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState<boolean>(() => !hasSeenOnboarding());
  const [lockedModalOpen, setLockedModalOpen] = useState(false);
  const [rewardedGateOpen, setRewardedGateOpen] = useState(false);
  const [rewardedBusy, setRewardedBusy] = useState(false);
  const [rewardedMessage, setRewardedMessage] = useState<string | null>(null);
  const [completedMessage, setCompletedMessage] = useState<string | null>(null);
  const [starCelebration, setStarCelebration] = useState<number | null>(null);
  const savedInStudioRef = useRef(false);
  const prevStarUnlockedRef = useRef<number | null>(null);

  const lang = settings.language;
  const isRtl = lang === 'ar';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
  }, [lang, isRtl]);

  // Banner on all five tabs (library, free draw, learn, gallery, rewards).
  // Hidden only while coloring a library page (accidental-tap protection),
  // while any modal/gate is open, and during onboarding.
  const bannerShouldShow =
    (!studioSession.open || studioSession.mode === 'freedraw') &&
    !showOnboarding &&
    !lockedModalOpen &&
    !showParentalGate &&
    !rewardedGateOpen &&
    !rewardedBusy;

  // Initialize AdMob (child-directed, non-personalized) once on launch.
  // On web this is a no-op.
  useEffect(() => {
    void initializeAds();
  }, []);

  // Preload the optional rewarded ad only when a locked page is tapped.
  useEffect(() => {
    if (lockedModalOpen) void prepareRewardedAd();
  }, [lockedModalOpen]);

  // Small bottom banner above the mobile bottom navigation (56px) so it
  // never covers the tab buttons.
  useEffect(() => {
    if (bannerShouldShow) {
      const margin = window.innerWidth < 768 ? 60 : 4;
      void showLibraryBanner(margin);
    } else {
      void hideBanner();
    }
  }, [bannerShouldShow]);

  // Celebrate when a star milestone opens new pages.
  useEffect(() => {
    const current = starUnlockedPages(progress.stars);
    if (prevStarUnlockedRef.current === null) {
      prevStarUnlockedRef.current = current;
      return;
    }
    if (current > prevStarUnlockedRef.current) {
      setStarCelebration(current - prevStarUnlockedRef.current);
      const timer = window.setTimeout(() => setStarCelebration(null), 6000);
      prevStarUnlockedRef.current = current;
      return () => window.clearTimeout(timer);
    }
    prevStarUnlockedRef.current = current;
  }, [progress.stars]);

  const handleUpdateSettings = (next: ParentalSettings) => {
    setSettings(next);
    saveSettings(next);
  };

  const handleSavedArtwork = (
    pageId: string,
    category: ColoringPage['category'] | 'freedraw',
    eligible: boolean
  ): boolean => {
    savedInStudioRef.current = true;
    const starEarned = willEarnStar(progress, pageId, category, eligible);
    setProgress((prev) => recordArtworkCompletion(prev, pageId, category, eligible));
    return starEarned;
  };

  // Optional parent-gated rewarded unlock. The math gate always comes
  // first; pages are granted only on the SDK reward callback, with hard
  // daily/cooldown caps enforced in rewardedUnlock.ts.
  const openRewardedGate = () => {
    if (rewardedBusy) return;
    if (getUnlockStats(progress).allUnlocked) return;
    if (!getRewardedState(progress, Date.now()).canWatch) return;
    setRewardedMessage(null);
    setLockedModalOpen(false);
    setRewardedGateOpen(true);
    void prepareRewardedAd();
  };

  const handleRewardedGatePassed = async () => {
    setRewardedGateOpen(false);
    if (rewardedBusy) return;
    setRewardedBusy(true);
    try {
      const result = await showRewardedAdForUnlock();
      if (result === 'rewarded') {
        const remainingLocked = getUnlockStats(progress).remainingLocked;
        const grant = applyRewardedUnlock(progress, Date.now(), remainingLocked);
        if (grant.granted > 0) {
          setProgress(saveProgress(grant.progress));
          setRewardedMessage(
            lang === 'ar'
              ? `شكراً! تفتحات ${grant.granted} رسومات جديدة 🎨`
              : lang === 'fr'
                ? `Merci ! ${grant.granted} nouveaux dessins sont ouverts 🎨`
                : `Thank you! ${grant.granted} new drawings are open 🎨`
          );
        } else {
          setRewardedMessage(
            lang === 'ar'
              ? 'كل الرسومات مفتوحة أصلاً، استمتعوا بالتلوين!'
              : lang === 'fr'
                ? 'Tous les dessins sont déjà ouverts, bon coloriage !'
                : 'Every drawing is already open, happy coloring!'
          );
        }
      } else if (result === 'dismissed') {
        setRewardedMessage(
          lang === 'ar'
            ? 'لا بأس، ما تفتح حتى رسمة. التلوين والنجوم يبقاو متاحين دائماً.'
            : lang === 'fr'
              ? "Pas de souci, aucun dessin n'a été ouvert. Le coloriage et les étoiles restent toujours disponibles."
              : 'No problem, nothing was opened. Coloring and stars always remain available.'
        );
      } else {
        setRewardedMessage(
          lang === 'ar'
            ? 'الإعلان ما متاحش دابا، حاولو من بعد. التلوين والنجوم يبقاو متاحين.'
            : lang === 'fr'
              ? "La publicité n'est pas disponible pour le moment, réessayez plus tard. Le coloriage et les étoiles restent disponibles."
              : 'The ad is not available right now, please try later. Coloring and stars remain available.'
        );
      }
    } finally {
      setRewardedBusy(false);
    }
  };

  // Picture fully colored: lock it, award its single star if not earned
  // yet, and remember a save happened so the interstitial break logic
  // behaves exactly as after a manual save.
  const handlePageFullyCompleted = (
    pageId: string,
    category: ColoringPage['category']
  ): { starEarned: boolean } => {
    savedInStudioRef.current = true;
    const result = recordPageFullyCompleted(progress, pageId, category);
    setProgress(result.progress);
    return { starEarned: result.starEarned };
  };

  // From the celebration overlay: open the next unlocked picture that is
  // not completed-locked (skipping locked and completed ones, wrapping
  // around). Returns false when none is left.
  const openNextPicture = (): boolean => {
    const currentId = studioSession.page?.id;
    if (!currentId) return false;
    const next = findNextPlayablePage(
      ALL_COLORING_PAGES,
      currentId,
      (id) => isPageUnlockedForProgress(id, progress),
      progress.lockedCompletedPageIds || []
    );
    if (!next) return false;
    savedInStudioRef.current = false;
    setStudioSession({ open: true, page: next, mode: 'normal', artwork: null });
    return true;
  };

  // Parent-only reset behind the parental gate. Drafts of the
  // reopened pages are cleared too, so recoloring starts blank;
  // gallery artwork and stars are kept.
  const handleResetCompleted = () => {
    void deleteAutoDrafts(progress.lockedCompletedPageIds || []);
    setProgress((prev) => resetLockedCompletedPages(prev));
  };

  const handleQuizSuccess = (quizKey: string) => {
    setProgress((prev) => recordQuizSuccess(prev, quizKey));
  };

  const openPageInStudio = (page: ColoringPage, mode: StudioMode) => {
    if (isPageLockedCompleted(progress, page.id)) {
      setCompletedMessage(t(UI_TEXT.library.completedLockedMessage, lang));
      return;
    }
    if (!isPageUnlockedForProgress(page.id, progress)) {
      setLockedModalOpen(true);
      return;
    }
    savedInStudioRef.current = false;
    setStudioSession({ open: true, page, mode, artwork: null });
  };

  const openFreeDraw = () => {
    savedInStudioRef.current = false;
    setActiveTab('freedraw');
    setStudioSession({ open: true, page: null, mode: 'freedraw', artwork: null });
  };

  const reopenGalleryArtwork = (artwork: SavedArtwork) => {
    const matchedPage =
      artwork.pageId === 'freedraw'
        ? null
        : ALL_COLORING_PAGES.find((p) => p.id === artwork.pageId) || null;
    if (matchedPage && isPageLockedCompleted(progress, matchedPage.id)) {
      // Saved artwork stays viewable in the gallery, but a completed
      // picture cannot be reopened for recoloring.
      setCompletedMessage(t(UI_TEXT.library.completedLockedMessage, lang));
      return;
    }
    if (matchedPage && !isPageUnlockedForProgress(matchedPage.id, progress)) {
      setLockedModalOpen(true);
      return;
    }
    savedInStudioRef.current = false;
    setStudioSession({
      open: true,
      page: matchedPage,
      mode: artwork.mode || (matchedPage ? 'normal' : 'freedraw'),
      artwork,
    });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col">
      {/* Top Navigation Bar (Strict 3-zone contract: Brand — 5 single-line nav links — 1 primary Parents CTA) */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            onClick={() => {
              setStudioSession((s) => ({ ...s, open: false }));
              setActiveTab('library');
            }}
            className="text-base sm:text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            {t(UI_TEXT.appName, lang)}
          </button>

          {/* Zone 2: 5 single-line navigation links (hidden on small mobile, bottom nav takes over) */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600">
            <button
              onClick={() => {
                setStudioSession((s) => ({ ...s, open: false }));
                setActiveTab('library');
              }}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 ${
                !studioSession.open && activeTab === 'library'
                  ? 'text-[#FF6B4A] underline underline-offset-8 decoration-2'
                  : ''
              }`}
            >
              {t(UI_TEXT.nav.library, lang)}
            </button>

            <button
              onClick={openFreeDraw}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 ${
                studioSession.open && studioSession.mode === 'freedraw'
                  ? 'text-[#FF6B4A] underline underline-offset-8 decoration-2'
                  : ''
              }`}
            >
              {t(UI_TEXT.nav.freedraw, lang)}
            </button>

            <button
              onClick={() => {
                setStudioSession((s) => ({ ...s, open: false }));
                setActiveTab('learn');
              }}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 ${
                !studioSession.open && activeTab === 'learn'
                  ? 'text-[#FF6B4A] underline underline-offset-8 decoration-2'
                  : ''
              }`}
            >
              {t(UI_TEXT.nav.learn, lang)}
            </button>

            <button
              onClick={() => {
                setStudioSession((s) => ({ ...s, open: false }));
                setActiveTab('gallery');
              }}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 ${
                !studioSession.open && activeTab === 'gallery'
                  ? 'text-[#FF6B4A] underline underline-offset-8 decoration-2'
                  : ''
              }`}
            >
              {t(UI_TEXT.nav.gallery, lang)}
            </button>

            <button
              onClick={() => {
                setStudioSession((s) => ({ ...s, open: false }));
                setActiveTab('rewards');
              }}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 ${
                !studioSession.open && activeTab === 'rewards'
                  ? 'text-[#FF6B4A] underline underline-offset-8 decoration-2'
                  : ''
              }`}
            >
              {t(UI_TEXT.nav.rewards, lang)}
            </button>
          </nav>

          {/* Zone 3: 1 primary action (Parental Gate & Language/Settings) */}
          <div className="shrink-0">
            <button
              onClick={() => setShowParentalGate(true)}
              className="min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>{t(UI_TEXT.nav.parents, lang)}</span>
            </button>
          </div>
        </div>
      </header>

      {starCelebration !== null && (
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 pt-4">
          <button
            onClick={() => setStarCelebration(null)}
            className="w-full rounded-2xl bg-gradient-to-r from-amber-400 to-orange-400 text-white font-extrabold text-sm sm:text-base px-4 py-3 shadow-md tabular-nums"
          >
            {lang === 'ar'
              ? `أحسنت! فتحت ${starCelebration} رسومات جديدة بالنجوم ⭐`
              : lang === 'fr'
                ? `Bravo ! Tu as ouvert ${starCelebration} nouveaux dessins avec tes étoiles ⭐`
                : `Well done! You opened ${starCelebration} new drawings with your stars ⭐`}
          </button>
        </div>
      )}

      {rewardedMessage !== null && (
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 pt-4">
          <button
            onClick={() => setRewardedMessage(null)}
            className="w-full rounded-2xl bg-emerald-600 text-white font-extrabold text-sm sm:text-base px-4 py-3 shadow-md tabular-nums"
          >
            {rewardedMessage}
          </button>
        </div>
      )}

      {completedMessage !== null && (
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 pt-4">
          <button
            onClick={() => setCompletedMessage(null)}
            className="w-full rounded-2xl bg-indigo-600 text-white font-extrabold text-sm sm:text-base px-4 py-3 shadow-md"
          >
            {completedMessage}
          </button>
        </div>
      )}

      {/* Main Content Container */}
      <main className={`flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-5 ${bannerShouldShow ? 'pb-40 md:pb-28' : 'pb-24 md:pb-10'}`}>
        {studioSession.open ? (
          <ColoringStudio
            key={`${studioSession.page?.id || 'freedraw'}-${studioSession.artwork?.id || 'new'}`}
            page={studioSession.page}
            initialMode={studioSession.mode}
            existingArtwork={studioSession.artwork}
            settings={settings}
            onBack={() => {
              const finishedAPage = savedInStudioRef.current;
              savedInStudioRef.current = false;
              setStudioSession({ open: false, page: null, mode: 'normal', artwork: null });
              if (activeTab === 'freedraw') setActiveTab('library');
              // Natural break only: finished a page and returning to the
              // library. Frequency-capped inside the ads service.
              if (finishedAPage) {
                window.setTimeout(() => {
                  void maybeShowInterstitialAfterCompletion();
                }, 600);
              }
            }}
            onSavedSuccess={handleSavedArtwork}
            onPageFullyCompleted={handlePageFullyCompleted}
            onNextPicture={openNextPicture}
          />
        ) : activeTab === 'library' ? (
          <LibraryView
            settings={settings}
            progress={progress}
            onSelectPage={openPageInStudio}
            onOpenGuide={() => setShowOnboarding(true)}
            onOpenRewardedUnlock={openRewardedGate}
          />
        ) : activeTab === 'learn' ? (
          <LearnView
            settings={settings}
            progress={progress}
            onQuizSuccess={handleQuizSuccess}
            onOpenColoring={(p) => openPageInStudio(p, 'normal')}
          />
        ) : activeTab === 'gallery' ? (
          <GalleryView lang={lang} onReopenArtwork={reopenGalleryArtwork} />
        ) : (
          <RewardsView lang={lang} progress={progress} />
        )}
      </main>

      {/* Mobile Bottom Navigation Bar (Thumb-zone ergonomics, compact 56px height) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-14 bg-black text-white border-t border-white/10 grid grid-cols-5 items-center">
        <button
          onClick={() => {
            setStudioSession((s) => ({ ...s, open: false }));
            setActiveTab('library');
          }}
          className={`flex flex-col items-center justify-center h-full text-[10px] font-bold ${
            !studioSession.open && activeTab === 'library' ? 'text-[#FF6B4A]' : 'text-[#D1D5DB]'
          }`}
        >
          <BookOpen className="w-[22px] h-[22px]" />
          <span className="mt-0.5 truncate max-w-[64px]">{t(UI_TEXT.nav.library, lang)}</span>
        </button>

        <button
          onClick={openFreeDraw}
          className={`flex flex-col items-center justify-center h-full text-[10px] font-bold ${
            studioSession.open && studioSession.mode === 'freedraw' ? 'text-[#FF6B4A]' : 'text-[#D1D5DB]'
          }`}
        >
          <Brush className="w-[22px] h-[22px]" />
          <span className="mt-0.5 truncate max-w-[64px]">{t(UI_TEXT.nav.freedraw, lang)}</span>
        </button>

        <button
          onClick={() => {
            setStudioSession((s) => ({ ...s, open: false }));
            setActiveTab('learn');
          }}
          className={`flex flex-col items-center justify-center h-full text-[10px] font-bold ${
            !studioSession.open && activeTab === 'learn' ? 'text-[#FF6B4A]' : 'text-[#D1D5DB]'
          }`}
        >
          <GraduationCap className="w-[22px] h-[22px]" />
          <span className="mt-0.5 truncate max-w-[64px]">{t(UI_TEXT.nav.learn, lang)}</span>
        </button>

        <button
          onClick={() => {
            setStudioSession((s) => ({ ...s, open: false }));
            setActiveTab('gallery');
          }}
          className={`flex flex-col items-center justify-center h-full text-[10px] font-bold ${
            !studioSession.open && activeTab === 'gallery' ? 'text-[#FF6B4A]' : 'text-[#D1D5DB]'
          }`}
        >
          <ImageIcon className="w-[22px] h-[22px]" />
          <span className="mt-0.5 truncate max-w-[64px]">{t(UI_TEXT.nav.gallery, lang)}</span>
        </button>

        <button
          onClick={() => {
            setStudioSession((s) => ({ ...s, open: false }));
            setActiveTab('rewards');
          }}
          className={`flex flex-col items-center justify-center h-full text-[10px] font-bold ${
            !studioSession.open && activeTab === 'rewards' ? 'text-[#FF6B4A]' : 'text-[#D1D5DB]'
          }`}
        >
          <Award className="w-[22px] h-[22px]" />
          <span className="mt-0.5 truncate max-w-[64px]">{t(UI_TEXT.nav.rewards, lang)}</span>
        </button>
      </nav>

      {/* Parental Gate & Settings Modal */}
      {showParentalGate && (
        <ParentalGateModal
          settings={settings}
          onUpdateSettings={handleUpdateSettings}
          completedLockedCount={(progress.lockedCompletedPageIds || []).length}
          onResetCompleted={handleResetCompleted}
          onOpenGuide={() => {
            setShowParentalGate(false);
            setShowOnboarding(true);
          }}
          onClose={() => setShowParentalGate(false)}
        />
      )}

      {/* First-Launch Onboarding & Interactive Guide */}
      {showOnboarding && (
        <WelcomeOnboarding
          settings={settings}
          onChangeLanguage={(nextLang) => handleUpdateSettings({ ...settings, language: nextLang })}
          onComplete={() => {
            markOnboardingSeen();
            setShowOnboarding(false);
          }}
        />
      )}

      {/* Locked page: free star path first, optional parent rewarded ad */}
      {lockedModalOpen && (
        <LockedPageModal
          lang={lang}
          progress={progress}
          onClose={() => setLockedModalOpen(false)}
          onParentRewarded={openRewardedGate}
          rewardedBusy={rewardedBusy}
        />
      )}

      {/* Parental gate for the optional rewarded-ad unlock */}
      {rewardedGateOpen && (
        <ParentalGateModal
          settings={settings}
          onUpdateSettings={handleUpdateSettings}
          purpose="rewarded"
          onGatePassed={() => void handleRewardedGatePassed()}
          onClose={() => setRewardedGateOpen(false)}
        />
      )}
    </div>
  );
}
