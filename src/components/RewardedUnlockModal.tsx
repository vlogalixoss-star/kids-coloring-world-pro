import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Brush,
  CheckCircle2,
  Loader2,
  Lock,
  PlayCircle,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Video,
  X,
} from 'lucide-react';
import { ALL_COLORING_PAGES, getUnlockStats } from '../data/coloringPages';
import { CATEGORY_LABELS, UI_TEXT, t } from '../i18n/translations';
import { ColoringPage, Language, ParentalSettings, StudioMode, UserProgress } from '../types/app';
import { playTone } from '../utils/audio';
import {
  generateRewardToken,
  hasNativeAdMobBridge,
  requestNativeRewardedAd,
} from '../utils/rewardedAdService';

interface RewardedUnlockModalProps {
  targetPage: ColoringPage;
  targetMode: StudioMode;
  settings: ParentalSettings;
  progress: UserProgress;
  onConfirmReward: (
    rewardToken: string,
    preferredPageId: string
  ) => { newlyUnlockedIds: string[]; duplicate: boolean };
  onStartColoring: (page: ColoringPage, mode: StudioMode) => void;
  onClose: () => void;
}

type ModalPhase = 'prompt' | 'loading' | 'playing' | 'aborted' | 'unavailable' | 'success';

const AD_DURATION_SECONDS = 5;

export const RewardedUnlockModal: React.FC<RewardedUnlockModalProps> = ({
  targetPage,
  targetMode,
  settings,
  progress,
  onConfirmReward,
  onStartColoring,
  onClose,
}) => {
  const lang: Language = settings.language;
  const [phase, setPhase] = useState<ModalPhase>('prompt');
  const [secondsLeft, setSecondsLeft] = useState<number>(AD_DURATION_SECONDS);
  const [newlyUnlockedIds, setNewlyUnlockedIds] = useState<string[]>([]);
  const [duplicateWarning, setDuplicateWarning] = useState(false);

  const timerRef = useRef<number | null>(null);
  const activeAdTokenRef = useRef<string | null>(null);
  const rewardedRef = useRef<boolean>(false);

  const stats = getUnlockStats(progress.unlockedPageIds || []);
  const isNative = hasNativeAdMobBridge();

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearTimer();
  }, []);

  const finalizeReward = (token: string) => {
    if (rewardedRef.current) return;
    rewardedRef.current = true;
    const outcome = onConfirmReward(token, targetPage.id);
    if (outcome.duplicate) {
      setDuplicateWarning(true);
      setPhase('unavailable');
      return;
    }
    setNewlyUnlockedIds(outcome.newlyUnlockedIds);
    setPhase('success');
    playTone('success', settings.soundEnabled);
  };

  const handleWatchAd = async () => {
    clearTimer();
    rewardedRef.current = false;
    setDuplicateWarning(false);
    setPhase('loading');
    playTone('pop', settings.soundEnabled);

    if (isNative) {
      const result = await requestNativeRewardedAd(targetPage.id);
      if (result.completed && result.rewardToken) {
        finalizeReward(result.rewardToken);
      } else if (result.reason === 'aborted') {
        setPhase('aborted');
        playTone('oops', settings.soundEnabled);
      } else {
        setPhase('unavailable');
        playTone('oops', settings.soundEnabled);
      }
      return;
    }

    // Web preview simulation of Google AdMob Rewarded Video lifecycle
    await new Promise((res) => window.setTimeout(res, 650));

    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setPhase('unavailable');
      playTone('oops', settings.soundEnabled);
      return;
    }

    const token = generateRewardToken(targetPage.id);
    activeAdTokenRef.current = token;
    setSecondsLeft(AD_DURATION_SECONDS);
    setPhase('playing');

    let remaining = AD_DURATION_SECONDS;
    timerRef.current = window.setInterval(() => {
      remaining -= 1;
      setSecondsLeft(Math.max(0, remaining));
      if (remaining <= 0) {
        clearTimer();
        finalizeReward(token);
      }
    }, 1000);
  };

  const handleCloseDuringAd = () => {
    clearTimer();
    activeAdTokenRef.current = null;
    rewardedRef.current = false;
    setPhase('aborted');
    playTone('oops', settings.soundEnabled);
  };

  const unlockedPagesPreview = newlyUnlockedIds
    .map((id) => ALL_COLORING_PAGES.find((p) => p.id === id))
    .filter((p): p is ColoringPage => Boolean(p));

  const progressPct = ((AD_DURATION_SECONDS - secondsLeft) / AD_DURATION_SECONDS) * 100;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
      <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl border border-slate-200 max-h-[92vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div
              className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                phase === 'success'
                  ? 'bg-emerald-100 text-emerald-700'
                  : phase === 'aborted' || phase === 'unavailable'
                    ? 'bg-amber-100 text-amber-700'
                    : 'bg-orange-100 text-[#FF6B4A]'
              }`}
            >
              {phase === 'success' ? (
                <Sparkles className="w-5 h-5" />
              ) : phase === 'aborted' || phase === 'unavailable' ? (
                <AlertCircle className="w-5 h-5" />
              ) : phase === 'playing' ? (
                <Video className="w-5 h-5" />
              ) : (
                <Lock className="w-5 h-5" />
              )}
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-slate-900 leading-tight">
                {phase === 'success'
                  ? t(UI_TEXT.ads.successTitle, lang)
                  : phase === 'aborted'
                    ? t(UI_TEXT.ads.earlyCloseTitle, lang)
                    : phase === 'unavailable'
                      ? t(UI_TEXT.ads.unavailableTitle, lang)
                      : phase === 'playing'
                        ? t(UI_TEXT.ads.playingTitle, lang)
                        : t(UI_TEXT.ads.modalTitle, lang)}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                {stats.totalAvailable} / {stats.totalPages} {t(UI_TEXT.library.pagesCount, lang)}
                {' · '}
                {stats.remainingLocked} {t(UI_TEXT.ads.remainingCount, lang)}
              </p>
            </div>
          </div>

          {phase !== 'playing' && phase !== 'loading' && (
            <button
              onClick={onClose}
              className="min-h-[40px] min-w-[40px] rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 flex items-center justify-center shrink-0"
              aria-label={t(UI_TEXT.studio.cancel, lang)}
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* PHASE: PROMPT */}
        {phase === 'prompt' && (
          <div className="flex flex-col gap-4">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3 flex items-center gap-4">
              <div className="w-24 h-24 rounded-xl bg-white border border-slate-200 overflow-hidden shrink-0 relative">
                <svg viewBox="0 0 400 400" className="w-full h-full opacity-70">
                  <rect width="400" height="400" fill="#FFFFFF" />
                  <g dangerouslySetInnerHTML={{ __html: targetPage.svgInner }} />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center bg-slate-900/15">
                  <span className="w-9 h-9 rounded-full bg-white text-[#FF6B4A] shadow-sm flex items-center justify-center">
                    <Lock className="w-4 h-4" />
                  </span>
                </div>
              </div>
              <div className="min-w-0">
                <div className="text-base font-bold text-slate-900 truncate">
                  {t(targetPage.name, lang)}
                </div>
                <div className="text-xs text-slate-500 mt-0.5">
                  {t(CATEGORY_LABELS[targetPage.category], lang)}
                </div>
                <div className="mt-2 text-xs font-semibold text-indigo-700 flex items-center gap-1.5">
                  <Video className="w-3.5 h-3.5 shrink-0" />
                  <span>{t(UI_TEXT.library.videoAdBadge, lang)}</span>
                </div>
              </div>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              {t(UI_TEXT.ads.modalSub, lang)}
            </p>

            <button
              onClick={handleWatchAd}
              className="w-full min-h-[52px] px-4 py-3 rounded-2xl bg-[#FF6B4A] hover:bg-[#ef5635] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-colors"
            >
              <PlayCircle className="w-5 h-5 shrink-0" />
              <span>{t(UI_TEXT.ads.watchButton, lang)}</span>
            </button>

            <div className="flex items-center gap-2 text-[11px] text-slate-500 pt-1">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{t(UI_TEXT.ads.adNote, lang)}</span>
            </div>
          </div>
        )}

        {/* PHASE: LOADING */}
        {phase === 'loading' && (
          <div className="py-10 flex flex-col items-center gap-3 text-center">
            <Loader2 className="w-10 h-10 text-[#FF6B4A] animate-spin" />
            <p className="text-sm font-semibold text-slate-700">
              {t(UI_TEXT.ads.loadingAd, lang)}
            </p>
          </div>
        )}

        {/* PHASE: PLAYING (Web Preview of AdMob Rewarded Video) */}
        {phase === 'playing' && (
          <div className="flex flex-col gap-4">
            <div className="rounded-2xl bg-slate-900 text-white p-6 flex flex-col items-center justify-center gap-4 text-center relative overflow-hidden min-h-[210px]">
              <div className="w-14 h-14 rounded-2xl bg-[#FF6B4A] text-white flex items-center justify-center shadow-lg">
                <Video className="w-7 h-7" />
              </div>
              <div>
                <div className="text-2xl font-extrabold tabular-nums">
                  {secondsLeft} {t(UI_TEXT.ads.secondsLeft, lang)}
                </div>
                <p className="text-xs text-slate-300 mt-1 max-w-xs">
                  {t(UI_TEXT.ads.playingHint, lang)}
                </p>
              </div>
              <div className="w-full h-2 rounded-full bg-white/20 overflow-hidden mt-1">
                <div
                  className="h-full bg-[#FF6B4A] transition-all duration-700 ease-linear"
                  style={{ width: `${Math.min(100, Math.max(0, progressPct))}%` }}
                />
              </div>
            </div>

            <p className="text-[11px] text-slate-500 text-center">
              {t(UI_TEXT.ads.previewNotice, lang)}
            </p>

            <button
              onClick={handleCloseDuringAd}
              className="w-full min-h-[44px] px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
            >
              {t(UI_TEXT.ads.closeEarly, lang)}
            </button>
          </div>
        )}

        {/* PHASE: ABORTED */}
        {phase === 'aborted' && (
          <div className="flex flex-col gap-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              {t(UI_TEXT.ads.earlyCloseSub, lang)}
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={onClose}
                className="min-h-[46px] px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold"
              >
                {t(UI_TEXT.studio.cancel, lang)}
              </button>
              <button
                onClick={handleWatchAd}
                className="min-h-[46px] px-4 rounded-xl bg-[#FF6B4A] hover:bg-[#ef5635] text-white text-sm font-bold flex items-center justify-center gap-1.5"
              >
                <RefreshCw className="w-4 h-4" />
                <span>{t(UI_TEXT.ads.retryButton, lang)}</span>
              </button>
            </div>
          </div>
        )}

        {/* PHASE: UNAVAILABLE */}
        {phase === 'unavailable' && (
          <div className="flex flex-col gap-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              {duplicateWarning
                ? t(UI_TEXT.ads.duplicateGuard, lang)
                : t(UI_TEXT.ads.unavailableSub, lang)}
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={onClose}
                className="min-h-[46px] px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold"
              >
                {t(UI_TEXT.studio.cancel, lang)}
              </button>
              <button
                onClick={handleWatchAd}
                className="min-h-[46px] px-4 rounded-xl bg-[#FF6B4A] hover:bg-[#ef5635] text-white text-sm font-bold flex items-center justify-center gap-1.5"
              >
                <RefreshCw className="w-4 h-4" />
                <span>{t(UI_TEXT.ads.retryButton, lang)}</span>
              </button>
            </div>
          </div>
        )}

        {/* PHASE: SUCCESS */}
        {phase === 'success' && (
          <div className="flex flex-col gap-4">
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 flex items-center gap-3">
              <CheckCircle2 className="w-7 h-7 text-emerald-600 shrink-0" />
              <p className="text-xs font-medium text-emerald-900 leading-relaxed">
                {t(UI_TEXT.ads.successSub, lang)}
              </p>
            </div>

            {unlockedPagesPreview.length > 0 && (
              <div className="grid grid-cols-5 gap-2">
                {unlockedPagesPreview.map((p) => (
                  <div
                    key={p.id}
                    className="aspect-square rounded-xl border border-emerald-200 bg-white overflow-hidden p-1"
                    title={t(p.name, lang)}
                  >
                    <svg viewBox="0 0 400 400" className="w-full h-full">
                      <rect width="400" height="400" fill="#FFFFFF" />
                      <g dangerouslySetInnerHTML={{ __html: p.svgInner }} />
                    </svg>
                  </div>
                ))}
              </div>
            )}

            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={onClose}
                className="min-h-[48px] px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold"
              >
                {t(UI_TEXT.ads.done, lang)}
              </button>
              <button
                onClick={() => onStartColoring(targetPage, targetMode)}
                className="min-h-[48px] px-4 rounded-xl bg-[#FF6B4A] hover:bg-[#ef5635] text-white text-sm font-bold flex items-center justify-center gap-1.5"
              >
                <Brush className="w-4 h-4" />
                <span>{t(UI_TEXT.ads.startColoring, lang)}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
