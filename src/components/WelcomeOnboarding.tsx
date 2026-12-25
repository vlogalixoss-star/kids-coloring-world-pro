import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Brush,
  CheckCircle2,
  GraduationCap,
  Hash,
  Image as ImageIcon,
  PaintBucket,
  Pencil,
  ShieldCheck,
  Star,
  Undo2,
} from 'lucide-react';
import { ALL_COLORING_PAGES, FREE_PAGES_LIMIT } from '../data/coloringPages';
import { STAR_UNLOCK_BATCH_PAGES } from '../config/monetization';
import { UI_TEXT, t } from '../i18n/translations';
import { Language, ParentalSettings } from '../types/app';
import { playTone } from '../utils/audio';

interface WelcomeOnboardingProps {
  settings: ParentalSettings;
  onChangeLanguage: (lang: Language) => void;
  onComplete: () => void;
}

const TOTAL_STEPS = 4;

export const WelcomeOnboarding: React.FC<WelcomeOnboardingProps> = ({
  settings,
  onChangeLanguage,
  onComplete,
}) => {
  const [step, setStep] = useState<number>(0);
  const lang: Language = settings.language;
  const isRtl = lang === 'ar';

  // Pick 3 crisp original line-art previews from different categories for Slide 1
  const previewPages = useMemo(() => {
    const preferredCats = ['wild_animals', 'space', 'fantasy'] as const;
    const picked = preferredCats
      .map((cat) => ALL_COLORING_PAGES.find((p) => p.category === cat))
      .filter((p): p is (typeof ALL_COLORING_PAGES)[number] => Boolean(p));
    return picked.length >= 3 ? picked.slice(0, 3) : ALL_COLORING_PAGES.slice(0, 3);
  }, []);

  const handleNext = () => {
    playTone('pop', settings.soundEnabled);
    if (step < TOTAL_STEPS - 1) {
      setStep((s) => s + 1);
    } else {
      onComplete();
    }
  };

  const handlePrev = () => {
    playTone('pop', settings.soundEnabled);
    setStep((s) => Math.max(0, s - 1));
  };

  const NextArrow = isRtl ? ArrowLeft : ArrowRight;
  const PrevArrow = isRtl ? ArrowRight : ArrowLeft;

  const toolItems = [
    { icon: PaintBucket, label: UI_TEXT.onboarding.s2Tools.bucket, tone: 'text-[#FF6B4A] bg-orange-50' },
    { icon: Brush, label: UI_TEXT.onboarding.s2Tools.brush, tone: 'text-[#2B7A78] bg-teal-50' },
    { icon: Pencil, label: UI_TEXT.onboarding.s2Tools.crayon, tone: 'text-amber-700 bg-amber-50' },
    { icon: Hash, label: UI_TEXT.onboarding.s2Tools.numbers, tone: 'text-indigo-700 bg-indigo-50' },
    { icon: Undo2, label: UI_TEXT.onboarding.s2Tools.undo, tone: 'text-slate-700 bg-slate-100' },
  ];

  const sectionCards = [
    {
      icon: Brush,
      title: UI_TEXT.onboarding.s3Cards.freedrawTitle,
      sub: UI_TEXT.onboarding.s3Cards.freedrawSub,
      iconBg: 'bg-orange-50 text-[#FF6B4A]',
    },
    {
      icon: GraduationCap,
      title: UI_TEXT.onboarding.s3Cards.learnTitle,
      sub: UI_TEXT.onboarding.s3Cards.learnSub,
      iconBg: 'bg-teal-50 text-[#2B7A78]',
    },
    {
      icon: ImageIcon,
      title: UI_TEXT.onboarding.s3Cards.galleryTitle,
      sub: UI_TEXT.onboarding.s3Cards.gallerySub,
      iconBg: 'bg-indigo-50 text-indigo-700',
    },
    {
      icon: Award,
      title: UI_TEXT.onboarding.s3Cards.rewardsTitle,
      sub: UI_TEXT.onboarding.s3Cards.rewardsSub,
      iconBg: 'bg-amber-50 text-amber-700',
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-[#F8FAFC] text-slate-900 flex flex-col overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={t(UI_TEXT.appName, lang)}
    >
      {/* Top minimal chrome */}
      <div className="w-full max-w-5xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4 shrink-0">
        <span className="text-base sm:text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
          {t(UI_TEXT.appName, lang)}
        </span>

        <div className="flex items-center gap-3 shrink-0">
          {/* Quick Language Switcher */}
          <div
            className="hidden sm:flex items-center gap-0.5 p-1 bg-slate-200/70 rounded-xl"
            role="group"
            aria-label={t(UI_TEXT.parents.language, lang)}
          >
            {(
              [
                { code: 'ar', label: 'العربية' },
                { code: 'fr', label: 'FR' },
                { code: 'en', label: 'EN' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.code}
                onClick={() => onChangeLanguage(opt.code)}
                className={`min-h-[34px] px-3 rounded-lg text-xs font-bold transition-colors whitespace-nowrap ${
                  lang === opt.code
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            onClick={onComplete}
            className="min-h-[40px] px-3.5 rounded-xl text-sm font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-200/60 transition-colors whitespace-nowrap"
          >
            {t(UI_TEXT.onboarding.skip, lang)}
          </button>
        </div>
      </div>

      {/* Main Content Stage */}
      <div className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-8 py-4 sm:py-8 flex flex-col justify-center">
        {/* Mobile Language Switcher */}
        <div className="sm:hidden flex items-center justify-center mb-4">
          <div className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 rounded-xl">
            {(
              [
                { code: 'ar', label: 'العربية' },
                { code: 'fr', label: 'Français' },
                { code: 'en', label: 'English' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.code}
                onClick={() => onChangeLanguage(opt.code)}
                className={`min-h-[36px] px-3 rounded-lg text-xs font-bold transition-colors whitespace-nowrap ${
                  lang === opt.code
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Single-Elevation Surface Card */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 md:p-12 transition-opacity duration-200">
          {/* Step Counter Metadata */}
          <div className="text-xs font-semibold text-slate-500 tabular-nums mb-4">
            {t(UI_TEXT.onboarding.stepCounter, lang)} {step + 1} / {TOTAL_STEPS}
          </div>

          {/* SLIDE 1: Welcome Overview */}
          {step === 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 flex flex-col gap-4">
                <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight [text-wrap:balance]">
                  {t(UI_TEXT.onboarding.s1Title, lang)}
                </h1>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                  {t(UI_TEXT.onboarding.s1Sub, lang)}
                </p>
                <div className="text-xs font-semibold text-slate-500 pt-2">
                  {t(UI_TEXT.onboarding.s1Meta, lang)}
                </div>
              </div>

              <div className="lg:col-span-6 grid grid-cols-3 gap-3 sm:gap-4">
                {previewPages.map((p, idx) => (
                  <div
                    key={p.id}
                    className={`rounded-2xl bg-slate-50 border border-slate-200 p-2.5 sm:p-3 flex flex-col gap-2 transition-transform duration-200 ${
                      idx === 1 ? 'sm:-translate-y-3' : ''
                    }`}
                  >
                    <div className="aspect-square rounded-xl bg-white overflow-hidden">
                      <svg viewBox="0 0 400 400" className="w-full h-full">
                        <rect width="400" height="400" fill="#FFFFFF" />
                        <g dangerouslySetInnerHTML={{ __html: p.svgInner }} />
                      </svg>
                    </div>
                    <div className="text-[11px] font-bold text-slate-700 truncate text-center">
                      {t(p.name, lang)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SLIDE 2: How to Pick & Color */}
          {step === 1 && (
            <div className="flex flex-col gap-8">
              <div className="max-w-2xl">
                <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight [text-wrap:balance]">
                  {t(UI_TEXT.onboarding.s2Title, lang)}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-3">
                  {t(UI_TEXT.onboarding.s2Sub, lang)}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
                {toolItems.map(({ icon: Icon, label, tone }) => (
                  <div
                    key={label.en}
                    className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 flex flex-col items-center justify-center gap-3 text-center"
                  >
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${tone}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs sm:text-sm font-bold text-slate-900">
                      {t(label, lang)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Clean Palette Swatch Demonstration */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-slate-100">
                <div className="flex items-center gap-2">
                  {['#FF6B4A', '#F59E0B', '#10B981', '#2B7A78', '#3B82F6', '#8B5CF6', '#EC4899'].map(
                    (hex) => (
                      <span
                        key={hex}
                        className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-white shadow-sm"
                        style={{ backgroundColor: hex }}
                        aria-hidden="true"
                      />
                    )
                  )}
                </div>
                <span className="text-xs font-semibold text-slate-500 tabular-nums">
                  {lang === 'ar'
                    ? '1 · 2 · 3 خطوات بسيطة من الاختيار حتى الحفظ'
                    : lang === 'fr'
                      ? '1 · 2 · 3 de la sélection à la sauvegarde'
                      : '1 · 2 · 3 from selection to saved artwork'}
                </span>
              </div>
            </div>
          )}

          {/* SLIDE 3: App Sections Guide */}
          {step === 2 && (
            <div className="flex flex-col gap-8">
              <div className="max-w-2xl">
                <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight [text-wrap:balance]">
                  {t(UI_TEXT.onboarding.s3Title, lang)}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-3">
                  {t(UI_TEXT.onboarding.s3Sub, lang)}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {sectionCards.map(({ icon: Icon, title, sub, iconBg }) => (
                  <div
                    key={title.en}
                    className="rounded-2xl bg-slate-50 border border-slate-200/80 p-5 flex items-start gap-4"
                  >
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${iconBg}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base font-extrabold text-slate-900">
                        {t(title, lang)}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                        {t(sub, lang)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SLIDE 4: Free 100 + Star milestones + Parental Gate */}
          {step === 3 && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 flex flex-col gap-5">
                <div>
                  <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight [text-wrap:balance]">
                    {t(UI_TEXT.onboarding.s4Title, lang)}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-3">
                    {t(UI_TEXT.onboarding.s4Sub, lang)}
                  </p>
                </div>

                <div className="flex flex-col gap-4 pt-2">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-bold text-slate-900">
                        {t(UI_TEXT.onboarding.s4Points.freeTitle, lang)}
                      </div>
                      <p className="text-xs text-slate-600 mt-0.5">
                        {t(UI_TEXT.onboarding.s4Points.freeSub, lang)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Star className="w-5 h-5 text-amber-500 fill-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-bold text-slate-900">
                        {t(UI_TEXT.onboarding.s4Points.unlockTitle, lang)}
                      </div>
                      <p className="text-xs text-slate-600 mt-0.5">
                        {t(UI_TEXT.onboarding.s4Points.unlockSub, lang)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-[#2B7A78] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-bold text-slate-900">
                        {t(UI_TEXT.onboarding.s4Points.parentsTitle, lang)}
                      </div>
                      <p className="text-xs text-slate-600 mt-0.5">
                        {t(UI_TEXT.onboarding.s4Points.parentsSub, lang)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-3 lg:grid-cols-1 gap-3">
                <div className="rounded-2xl bg-emerald-50 border border-emerald-200/80 p-4 sm:p-5">
                  <div className="text-2xl sm:text-3xl font-extrabold text-emerald-700 tabular-nums">
                    {FREE_PAGES_LIMIT}
                  </div>
                  <div className="text-xs font-semibold text-emerald-900 mt-1">
                    {t(UI_TEXT.onboarding.s4Stats.free, lang)}
                  </div>
                </div>

                <div className="rounded-2xl bg-orange-50 border border-orange-200/80 p-4 sm:p-5">
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#FF6B4A] tabular-nums">
                    +{STAR_UNLOCK_BATCH_PAGES}
                  </div>
                  <div className="text-xs font-semibold text-orange-900 mt-1">
                    {t(UI_TEXT.onboarding.s4Stats.batch, lang)}
                  </div>
                </div>

                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5">
                  <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tabular-nums">
                    {ALL_COLORING_PAGES.length}
                  </div>
                  <div className="text-xs font-semibold text-slate-600 mt-1">
                    {t(UI_TEXT.onboarding.s4Stats.total, lang)}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Footer Navigation Controls inside Card */}
          <div className="mt-8 sm:mt-10 pt-6 border-t border-slate-100 flex items-center justify-between gap-4">
            {/* Step progress bars */}
            <div className="flex items-center gap-2" role="tablist" aria-label="Onboarding steps">
              {Array.from({ length: TOTAL_STEPS }).map((_, idx) => (
                <button
                  key={idx}
                  role="tab"
                  aria-selected={step === idx}
                  aria-label={`${t(UI_TEXT.onboarding.stepCounter, lang)} ${idx + 1}`}
                  onClick={() => {
                    playTone('pop', settings.soundEnabled);
                    setStep(idx);
                  }}
                  className={`h-2.5 rounded-full transition-all duration-200 ${
                    step === idx ? 'w-8 bg-[#FF6B4A]' : 'w-2.5 bg-slate-200 hover:bg-slate-300'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              {step > 0 && (
                <button
                  onClick={handlePrev}
                  className="min-h-[48px] px-4 sm:px-5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-bold flex items-center gap-2 transition-colors whitespace-nowrap"
                >
                  <PrevArrow className="w-4 h-4 shrink-0" />
                  <span>{t(UI_TEXT.onboarding.prev, lang)}</span>
                </button>
              )}

              <button
                onClick={handleNext}
                className="min-h-[48px] px-5 sm:px-7 rounded-2xl bg-[#FF6B4A] hover:bg-[#ef5635] text-white text-sm font-extrabold flex items-center gap-2 shadow-sm transition-colors whitespace-nowrap"
              >
                <span>
                  {step === TOTAL_STEPS - 1
                    ? t(UI_TEXT.onboarding.start, lang)
                    : t(UI_TEXT.onboarding.next, lang)}
                </span>
                <NextArrow className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
