import { useEffect, useState } from 'react';
import { Award, BookOpen, Brush, GraduationCap, Image as ImageIcon, Shield } from 'lucide-react';
import { ALL_COLORING_PAGES, isPageUnlocked } from './data/coloringPages';
import { ColoringStudio } from './components/ColoringStudio';
import { GalleryView } from './components/GalleryView';
import { LearnView } from './components/LearnView';
import { LibraryView } from './components/LibraryView';
import { ParentalGateModal } from './components/ParentalGateModal';
import { RewardedUnlockModal } from './components/RewardedUnlockModal';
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
  hasSeenOnboarding,
  loadProgress,
  loadSettings,
  markOnboardingSeen,
  recordArtworkCompletion,
  saveProgress,
  saveSettings,
  unlockPagesWithRewardToken,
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
  const [unlockModal, setUnlockModal] = useState<{
    open: boolean;
    page: ColoringPage | null;
    mode: StudioMode;
  }>({ open: false, page: null, mode: 'normal' });

  const lang = settings.language;
  const isRtl = lang === 'ar';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
  }, [lang, isRtl]);

  const handleUpdateSettings = (next: ParentalSettings) => {
    setSettings(next);
    saveSettings(next);
  };

  const handleSavedArtwork = (pageId: string, category: ColoringPage['category'] | 'freedraw') => {
    setProgress((prev) => recordArtworkCompletion(prev, pageId, category, 5));
  };

  const handleQuizSuccess = () => {
    setProgress((prev) =>
      saveProgress({
        ...prev,
        stars: prev.stars + 3,
        quizzesCompleted: prev.quizzesCompleted + 1,
      })
    );
  };

  const openPageInStudio = (page: ColoringPage, mode: StudioMode) => {
    if (!isPageUnlocked(page.id, progress.unlockedPageIds || [])) {
      setUnlockModal({ open: true, page, mode });
      return;
    }
    setStudioSession({ open: true, page, mode, artwork: null });
  };

  const handleConfirmAdReward = (rewardToken: string, preferredPageId: string) => {
    const outcome = unlockPagesWithRewardToken(progress, rewardToken, preferredPageId);
    if (!outcome.duplicate) {
      setProgress(outcome.progress);
    }
    return {
      newlyUnlockedIds: outcome.newlyUnlockedIds,
      duplicate: outcome.duplicate,
    };
  };

  const openFreeDraw = () => {
    setActiveTab('freedraw');
    setStudioSession({ open: true, page: null, mode: 'freedraw', artwork: null });
  };

  const reopenGalleryArtwork = (artwork: SavedArtwork) => {
    const matchedPage =
      artwork.pageId === 'freedraw'
        ? null
        : ALL_COLORING_PAGES.find((p) => p.id === artwork.pageId) || null;
    if (matchedPage && !isPageUnlocked(matchedPage.id, progress.unlockedPageIds || [])) {
      setUnlockModal({
        open: true,
        page: matchedPage,
        mode: artwork.mode || 'normal',
      });
      return;
    }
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

      {/* Main Content Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-5 pb-24 md:pb-10">
        {studioSession.open ? (
          <ColoringStudio
            page={studioSession.page}
            initialMode={studioSession.mode}
            existingArtwork={studioSession.artwork}
            settings={settings}
            onBack={() => {
              setStudioSession({ open: false, page: null, mode: 'normal', artwork: null });
              if (activeTab === 'freedraw') setActiveTab('library');
            }}
            onSavedSuccess={handleSavedArtwork}
          />
        ) : activeTab === 'library' ? (
          <LibraryView
            settings={settings}
            progress={progress}
            onSelectPage={openPageInStudio}
            onOpenGuide={() => setShowOnboarding(true)}
          />
        ) : activeTab === 'learn' ? (
          <LearnView
            settings={settings}
            unlockedPageIds={progress.unlockedPageIds || []}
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

      {/* Rewarded Video Ad Unlock Modal */}
      {unlockModal.open && unlockModal.page && (
        <RewardedUnlockModal
          targetPage={unlockModal.page}
          targetMode={unlockModal.mode}
          settings={settings}
          progress={progress}
          onConfirmReward={handleConfirmAdReward}
          onStartColoring={(page, mode) => {
            setUnlockModal({ open: false, page: null, mode: 'normal' });
            setStudioSession({ open: true, page, mode, artwork: null });
          }}
          onClose={() => setUnlockModal({ open: false, page: null, mode: 'normal' })}
        />
      )}
    </div>
  );
}
