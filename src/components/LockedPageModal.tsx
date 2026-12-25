import React from 'react';
import { Lock, Shield, Star, X } from 'lucide-react';
import { STAR_UNLOCK_BATCH_PAGES } from '../config/monetization';
import { Language, UserProgress } from '../types/app';
import { getUnlockStats, nextStarMilestone } from '../utils/entitlements';

interface LockedPageModalProps {
  lang: Language;
  progress: UserProgress;
  onOpenParentsArea: () => void;
  onClose: () => void;
}

const TEXT = {
  title: {
    ar: 'هذه الرسمة مقفلة الآن',
    fr: 'Ce dessin est verrouillé pour le moment',
    en: 'This drawing is locked for now',
  },
  body: {
    ar: 'لوّن الرسومات المتاحة واجمع النجوم. كل مرحلة نجوم تفتح لك 10 رسومات جديدة مجاناً!',
    fr: 'Colorie les dessins disponibles et récolte des étoiles. Chaque étape d’étoiles ouvre 10 nouveaux dessins gratuits !',
    en: 'Color the available drawings and collect stars. Every star milestone opens 10 new drawings for free!',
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
  parentsArea: { ar: 'قسم الوالدين', fr: 'Espace parents', en: 'Parents area' },
};

/**
 * Child-facing locked-page message. Neutral wording only: it explains the
 * free star path and offers a plain "Parents area" entry. It never urges
 * the child to ask for a purchase and shows no prices.
 */
export const LockedPageModal: React.FC<LockedPageModalProps> = ({
  lang,
  progress,
  onOpenParentsArea,
  onClose,
}) => {
  const stats = getUnlockStats(progress);
  const next = nextStarMilestone(progress.stars);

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
        <button
          onClick={onOpenParentsArea}
          className="mt-2 w-full min-h-[44px] rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
        >
          <Shield className="w-4 h-4" />
          <span>{TEXT.parentsArea[lang]}</span>
        </button>
      </div>
    </div>
  );
};
