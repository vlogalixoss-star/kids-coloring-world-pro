import React from 'react';
import { Award, Brush, Compass, Crown, GraduationCap, Palette, Sparkles, Star } from 'lucide-react';
import { ACHIEVEMENT_BADGES } from '../data/coloringPages';
import { UI_TEXT, t } from '../i18n/translations';
import { Language, UserProgress } from '../types/app';

interface RewardsViewProps {
  lang: Language;
  progress: UserProgress;
}

const BADGE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Sparkles,
  Palette,
  Crown,
  Star,
  Compass,
  GraduationCap,
  Brush,
  Award,
};

export const RewardsView: React.FC<RewardsViewProps> = ({ lang, progress }) => {
  return (
    <div className="flex flex-col gap-6 pb-8">
      {/* Header */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6">
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-2">
          {t(UI_TEXT.rewards.title, lang)}
        </h1>
        <p className="text-sm md:text-base text-slate-600">
          {t(UI_TEXT.rewards.subtitle, lang)}
        </p>

        {/* 4 Summary Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4">
            <div className="text-xs font-semibold text-amber-800">{t(UI_TEXT.rewards.totalStars, lang)}</div>
            <div className="text-3xl font-extrabold text-amber-900 tabular-nums mt-1 flex items-center gap-2">
              <Star className="w-6 h-6 text-amber-500 fill-amber-400" />
              <span>{progress.stars}</span>
            </div>
          </div>

          <div className="rounded-2xl bg-orange-50 border border-orange-200 p-4">
            <div className="text-xs font-semibold text-orange-800">{t(UI_TEXT.rewards.completedArt, lang)}</div>
            <div className="text-3xl font-extrabold text-orange-900 tabular-nums mt-1">
              {progress.completedPageIds.length}
            </div>
          </div>

          <div className="rounded-2xl bg-teal-50 border border-teal-200 p-4">
            <div className="text-xs font-semibold text-teal-800">{t(UI_TEXT.rewards.quizzesSolved, lang)}</div>
            <div className="text-3xl font-extrabold text-teal-900 tabular-nums mt-1">
              {progress.quizzesCompleted}
            </div>
          </div>

          <div className="rounded-2xl bg-indigo-50 border border-indigo-200 p-4">
            <div className="text-xs font-semibold text-indigo-800">{t(UI_TEXT.rewards.badgesUnlocked, lang)}</div>
            <div className="text-3xl font-extrabold text-indigo-900 tabular-nums mt-1">
              {progress.unlockedBadgeIds.length} / {ACHIEVEMENT_BADGES.length}
            </div>
          </div>
        </div>
      </div>

      {/* Achievement Badges Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {ACHIEVEMENT_BADGES.map((badge) => {
          const unlocked = progress.unlockedBadgeIds.includes(badge.id);
          const Icon = BADGE_ICONS[badge.iconName] || Award;
          return (
            <div
              key={badge.id}
              className={`rounded-3xl border p-5 flex flex-col gap-3 transition-all ${
                unlocked
                  ? 'bg-white border-slate-200 shadow-sm'
                  : 'bg-slate-50 border-slate-200 opacity-70'
              }`}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-sm"
                style={{ backgroundColor: unlocked ? badge.color : '#94A3B8' }}
              >
                <Icon className="w-7 h-7" />
              </div>

              <div>
                <h3 className="text-base font-bold text-slate-900">{t(badge.title, lang)}</h3>
                <p className="text-xs text-slate-600 mt-1">{t(badge.description, lang)}</p>
              </div>

              <div className="mt-auto pt-2 text-xs font-bold">
                {unlocked ? (
                  <span className="text-emerald-700 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4" />
                    {t(UI_TEXT.rewards.unlocked, lang)}
                  </span>
                ) : (
                  <span className="text-slate-500">{t(UI_TEXT.rewards.keepGoing, lang)}</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
