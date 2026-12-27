import React from 'react';
import { Lock, ShieldCheck, Star, X } from 'lucide-react';
import { STAR_UNLOCK_BATCH_PAGES } from '../config/monetization';
import { Language, UserProgress } from '../types/app';
import { getUnlockStats, nextStarMilestone } from '../utils/entitlements';
import { getRewardedState } from '../utils/rewardedUnlock';

interface LockedPageModalProps {
  lang: Language;
  progress: UserProgress;
  onClose: () => void;
  /** Opens the parental gate; the rewarded ad shows only after it passes. */
  onParentRewarded?: () => void;
  rewardedBusy?: boolean;
}

const TEXT = {
  title: {
    ar: 'هذه الرسمة مقفلة الآن',
    fr: 'Ce dessin est verrouillé pour le moment',
    en: 'This drawing is locked for now',
  },
  body: {
    ar: 'لوّن الرسومات المتاحة واجمع النجوم. كل 5 نجوم تفتح لك 10 رسومات جديدة مجاناً!',
    fr: 'Colorie les dessins disponibles et récolte des étoiles. Toutes les 5 étoiles ouvrent 10 nouveaux dessins gratuits !',
    en: 'Color the available drawings and collect stars. Every 5 stars opens 10 new drawings for free!',
  },
  available: { ar: 'رسمة متاحة الآن', fr: 'dessins disponibles', en: 'drawings available now' },
  starsToNext: {
    ar: (n: number) => `باقي لك ${n} نجمة لتفتح ${STAR_UNLOCK_BATCH_PAGES} رسومات جديدة`,
    fr: (n: number) => `Plus que ${n} étoiles pour ouvrir ${STAR_UNLOCK_BATCH_PAGES} nouveaux dessins`,
    en: (n: number) => `${n} more stars to open ${STAR_UNLOCK_BATCH_PAGES} new drawings`,
  },
  allOpen: {
    ar: 'رائع! كل الرسومات مفتوحة.',
    fr: 'Bravo ! Tous les dessins sont ouverts.',
    en: 'Amazing! Every drawing is open.',
  },
  keepColoring: { ar: 'أكمل التلوين', fr: 'Continuer à colorier', en: 'Keep coloring' },
  parentButton: {
    ar: 'للوالدين: افتح 10 رسومات بمشاهدة إعلان',
    fr: 'Parents : ouvrir 10 dessins en regardant une publicité',
    en: 'For parents: open 10 drawings by watching an ad',
  },
  parentNote: {
    ar: (left: number) => `اختياري للوالدين فقط، بعد بوابة الأهل. باقي اليوم: ${left} من 3`,
    fr: (left: number) => `Optionnel, réservé aux parents après le contrôle parental. Restant aujourd'hui : ${left} sur 3`,
    en: (left: number) => `Optional, for parents only, after the parental gate. Left today: ${left} of 3`,
  },
  parentCooldown: {
    ar: (min: number) => `للوالدين: يمكن المحاولة بعد ${min} دقيقة. النجوم تبقى متاحة دائماً.`,
    fr: (min: number) => `Parents : réessayez dans ${min} min. Les étoiles restent toujours disponibles.`,
    en: (min: number) => `For parents: try again in ${min} min. Stars always remain available.`,
  },
  parentDailyCap: {
    ar: 'للوالدين: وصلتم لحد اليوم (3). النجوم تبقى متاحة دائماً.',
    fr: "Parents : limite du jour atteinte (3). Les étoiles restent toujours disponibles.",
    en: "For parents: today's limit is reached (3). Stars always remain available.",
  },
};

/**
 * Locked-page message. The free star path is explained first; below it a
 * clearly parent-labelled optional rewarded-ad button (parental gate
 * first, hard daily/cooldown caps). There are no purchases in the app.
 */
export const LockedPageModal: React.FC<LockedPageModalProps> = ({
  lang,
  progress,
  onClose,
  onParentRewarded,
  rewardedBusy = false,
}) => {
  const stats = getUnlockStats(progress);
  const next = nextStarMilestone(progress.stars);
  const rewarded = getRewardedState(progress, Date.now());

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
      <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-xl border border-slate-200">
        <div className="flex items-start justify-between gap-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
            <Lock className="w-6 h-6" />
          </div>
          <button
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] rounded-xl text-slate-500 hover:bg-slate-100 flex items-center justify-center"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <h3 className="mt-3 text-lg font-extrabold text-slate-900">{TEXT.title[lang]}</h3>
        <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{TEXT.body[lang]}</p>

        <div className="mt-4 rounded-2xl bg-amber-50 border border-amber-200 p-4">
          <div className="flex items-center gap-2 text-sm font-bold text-amber-900">
            <Star className="w-5 h-5 text-amber-500 fill-amber-400" />
            <span className="tabular-nums">{progress.stars}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {stats.totalAvailable} / {stats.totalPages} {TEXT.available[lang]}
            </span>
          </div>
          {next ? (
            <>
              <div className="mt-3 h-3 rounded-full bg-white overflow-hidden border border-amber-200">
                <div
                  className="h-full bg-gradient-to-r from-amber-400 to-orange-400 transition-all duration-300"
                  style={{ width: `${Math.round(next.stepProgress * 100)}%` }}
                />
              </div>
              <p className="mt-2 text-xs font-semibold text-amber-800 tabular-nums">
                {TEXT.starsToNext[lang](next.starsRemaining)}
              </p>
            </>
          ) : (
            <p className="mt-2 text-xs font-semibold text-amber-800">{TEXT.allOpen[lang]}</p>
          )}
        </div>

        <button
          onClick={onClose}
          className="mt-5 w-full min-h-[48px] rounded-xl bg-[#FF6B4A] hover:bg-[#ef5635] text-white font-bold text-sm transition-colors"
        >
          {TEXT.keepColoring[lang]}
        </button>

        {onParentRewarded && !stats.allUnlocked && (
          <div className="mt-3 rounded-2xl bg-slate-50 border border-slate-200 p-3">
            <button
              onClick={onParentRewarded}
              disabled={!rewarded.canWatch || rewardedBusy}
              className="w-full min-h-[48px] rounded-xl bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 disabled:text-slate-500 text-white font-bold text-sm transition-colors flex items-center justify-center gap-2 px-3"
            >
              <ShieldCheck className="w-5 h-5 shrink-0" />
              <span>{TEXT.parentButton[lang]}</span>
            </button>
            <p className="mt-2 text-[11px] font-semibold text-slate-500 text-center tabular-nums">
              {rewarded.reason === 'daily-cap'
                ? TEXT.parentDailyCap[lang]
                : rewarded.reason === 'cooldown'
                  ? TEXT.parentCooldown[lang](rewarded.cooldownMinutesLeft)
                  : TEXT.parentNote[lang](rewarded.remainingToday)}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
