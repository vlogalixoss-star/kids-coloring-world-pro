import React, { useMemo, useState } from 'react';
import { Brush, CheckCircle2, Lock, RefreshCw, Sparkles, Volume2 } from 'lucide-react';
import { ALL_COLORING_PAGES } from '../data/coloringPages';
import { isPageUnlockedForProgress } from '../utils/entitlements';
import { LEARN_COLORS } from '../data/palettes';
import { UI_TEXT, t } from '../i18n/translations';
import { ColoringPage, Language, ParentalSettings, UserProgress } from '../types/app';
import { playTone, speakWord } from '../utils/audio';

interface LearnViewProps {
  settings: ParentalSettings;
  progress: UserProgress;
  onQuizSuccess: (quizKey: string) => void;
  onOpenColoring: (page: ColoringPage) => void;
}

type LearnTab = 'colors' | 'letters' | 'explorer' | 'quiz' | 'match';

export const LearnView: React.FC<LearnViewProps> = ({
  settings,
  progress,
  onQuizSuccess,
  onOpenColoring,
}) => {
  const lang: Language = settings.language;
  const [tab, setTab] = useState<LearnTab>('colors');

  // Explorer items (animals, fruits, veggies, shapes)
  const explorerItems = useMemo(
    () =>
      ALL_COLORING_PAGES.filter((p) =>
        ['wild_animals', 'pets', 'fruits', 'vegetables', 'shapes'].includes(p.category)
      ).slice(0, 24),
    []
  );

  const letterNumberPages = useMemo(
    () => ALL_COLORING_PAGES.filter((p) => p.category === 'letters_numbers'),
    []
  );

  // Quiz state
  const [quizSeed, setQuizSeed] = useState(0);
  const [quizFeedback, setQuizFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');

  const quizData = useMemo(() => {
    const isColorQuiz = quizSeed % 2 === 0;
    if (isColorQuiz) {
      const idx = (quizSeed * 3) % LEARN_COLORS.length;
      const target = LEARN_COLORS[idx];
      const options = [target];
      for (let i = 1; options.length < 4; i++) {
        const cand = LEARN_COLORS[(idx + i * 2) % LEARN_COLORS.length];
        if (!options.some((o) => o.hex === cand.hex)) options.push(cand);
      }
      options.sort((a, b) => (a.hex.charCodeAt(1) + quizSeed) % 7 - (b.hex.charCodeAt(1) + quizSeed) % 7);
      return {
        kind: 'color' as const,
        prompt: {
          ar: `أين اللون ${target.ar}؟`,
          fr: `Où est la couleur ${target.fr} ?`,
          en: `Where is the color ${target.en}?`,
        },
        targetId: target.hex,
        colorOptions: options,
      };
    }

    const pool = ALL_COLORING_PAGES.filter((p) =>
      ['wild_animals', 'fruits', 'vegetables', 'transport'].includes(p.category)
    );
    const idx = (quizSeed * 5) % pool.length;
    const target = pool[idx];
    const options = [target];
    for (let i = 1; options.length < 4; i++) {
      const cand = pool[(idx + i * 7) % pool.length];
      if (!options.some((o) => o.id === cand.id)) options.push(cand);
    }
    options.sort((a, b) => (a.id.charCodeAt(0) + quizSeed) % 5 - (b.id.charCodeAt(0) + quizSeed) % 5);
    return {
      kind: 'picture' as const,
      prompt: {
        ar: `أين صورة: ${target.name.ar}؟`,
        fr: `Où est l’image : ${target.name.fr} ?`,
        en: `Where is the picture of: ${target.name.en}?`,
      },
      targetId: target.id,
      pictureOptions: options,
    };
  }, [quizSeed]);

  // Match Game State
  const [matchRound, setMatchRound] = useState(0);
  const [selectedPictureId, setSelectedPictureId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);

  const matchSet = useMemo(() => {
    const pool = ALL_COLORING_PAGES.filter((p) =>
      ['wild_animals', 'fruits', 'pets', 'sea', 'space'].includes(p.category)
    );
    const start = (matchRound * 4) % (pool.length - 4);
    const picks = pool.slice(start, start + 4);
    const shuffledNames = [...picks].sort((a, b) => a.name.en.localeCompare(b.name.en));
    return { picks, shuffledNames };
  }, [matchRound]);

  const handleMatchNameClick = (nameId: string) => {
    if (!selectedPictureId || matchedIds.includes(nameId)) return;
    if (selectedPictureId === nameId) {
      const nextMatched = [...matchedIds, nameId];
      setMatchedIds(nextMatched);
      setSelectedPictureId(null);
      playTone('success', settings.soundEnabled);
      if (nextMatched.length === matchSet.picks.length) {
        onQuizSuccess(
          `match:${matchSet.picks
            .map((p) => p.id)
            .sort()
            .join(',')}`
        );
      }
    } else {
      playTone('oops', settings.soundEnabled);
      setSelectedPictureId(null);
    }
  };

  return (
    <div className="flex flex-col gap-6 pb-8">
      {/* Header */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6">
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-2">
          {t(UI_TEXT.learn.title, lang)}
        </h1>
        <p className="text-sm md:text-base text-slate-600">
          {t(UI_TEXT.learn.subtitle, lang)}
        </p>

        {/* Tabs */}
        <div className="mt-5 flex flex-wrap gap-2">
          {(
            [
              { id: 'colors', label: UI_TEXT.learn.tabs.colors },
              { id: 'letters', label: UI_TEXT.learn.tabs.letters },
              { id: 'explorer', label: UI_TEXT.learn.tabs.explorer },
              { id: 'quiz', label: UI_TEXT.learn.tabs.quiz },
              { id: 'match', label: UI_TEXT.learn.tabs.match },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap ${
                tab === item.id
                  ? 'bg-[#2B7A78] text-white'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              {t(item.label, lang)}
            </button>
          ))}
        </div>
      </div>

      {/* 1. LEARN COLORS */}
      {tab === 'colors' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {LEARN_COLORS.map((col) => (
            <div
              key={col.hex}
              className="bg-white rounded-3xl border border-slate-200 p-4 flex flex-col gap-3"
            >
              <div
                className="w-full h-24 rounded-2xl border border-slate-200 shadow-inner"
                style={{ backgroundColor: col.hex }}
              />
              <div>
                <div className="text-lg font-bold text-slate-900">{col[lang]}</div>
                <div className="text-xs text-slate-500 mt-0.5">
                  {t(col.item, lang)}
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-auto">
                {(['ar', 'fr', 'en'] as Language[]).map((l) => (
                  <button
                    key={l}
                    onClick={() => speakWord(col[l], l, settings.voiceEnabled)}
                    className="flex-1 min-h-[42px] px-2 py-1 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white text-xs font-bold shadow-md shadow-fuchsia-200 flex items-center justify-center gap-1 active:scale-95 transition-transform"
                  >
                    <Volume2 className="w-4 h-4 shrink-0" strokeWidth={2.5} />
                    <span>{col[l]}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 2. LETTERS & NUMBERS */}
      {tab === 'letters' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {letterNumberPages.map((page) => {
            const unlocked = isPageUnlockedForProgress(page.id, progress);
            return (
              <div
                key={page.id}
                className="bg-white rounded-3xl border border-slate-200 p-4 flex flex-col gap-3"
              >
                <div className="aspect-square rounded-2xl bg-slate-50 border border-slate-100 overflow-hidden relative">
                  <svg
                    viewBox="0 0 400 400"
                    className={`w-full h-full ${unlocked ? '' : 'opacity-65'}`}
                  >
                    <rect width="400" height="400" fill="#FFFFFF" />
                    <g dangerouslySetInnerHTML={{ __html: page.svgInner }} />
                  </svg>
                  {!unlocked && (
                    <span className="absolute top-2 end-2 w-8 h-8 rounded-xl bg-white/95 text-[#FF6B4A] shadow-sm flex items-center justify-center">
                      <Lock className="w-4 h-4" />
                    </span>
                  )}
                </div>
                <h3 className="text-base font-bold text-slate-900">{t(page.name, lang)}</h3>
                <p className="text-xs text-slate-600 line-clamp-2">{t(page.fact, lang)}</p>
                <div className="flex gap-2 mt-auto">
                  <button
                    onClick={() => speakWord(page.name[lang], lang, settings.voiceEnabled)}
                    className="min-h-[48px] min-w-[56px] px-3 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white shadow-lg shadow-fuchsia-300/60 ring-4 ring-fuchsia-100 flex items-center justify-center active:scale-90 transition-transform"
                  >
                    <Volume2 className="w-6 h-6" strokeWidth={2.5} />
                  </button>
                  <button
                    onClick={() => onOpenColoring(page)}
                    className={`flex-1 min-h-[42px] px-3 rounded-xl text-white text-xs font-bold flex items-center justify-center gap-1.5 ${
                      unlocked
                        ? 'bg-[#FF6B4A] hover:bg-[#ef5635]'
                        : 'bg-slate-900 hover:bg-slate-800'
                    }`}
                  >
                    {unlocked ? <Brush className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5 text-[#FF6B4A]" />}
                    <span>
                      {unlocked
                        ? t(UI_TEXT.learn.colorThis, lang)
                        : t(UI_TEXT.library.lockedShort, lang)}
                    </span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 3. TRILINGUAL ANIMALS, FRUITS & SHAPES EXPLORER */}
      {tab === 'explorer' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {explorerItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl border border-slate-200 p-4 flex flex-col gap-3"
            >
              <div className="aspect-square rounded-2xl border border-slate-100 overflow-hidden bg-white">
                <svg viewBox="0 0 400 400" className="w-full h-full">
                  <rect width="400" height="400" fill="#FFFFFF" />
                  <g dangerouslySetInnerHTML={{ __html: item.svgInner }} />
                </svg>
              </div>
              <h3 className="text-base font-bold text-slate-900">{t(item.name, lang)}</h3>
              <p className="text-xs text-slate-600">{t(item.fact, lang)}</p>
              <div className="grid grid-cols-3 gap-1.5 mt-auto">
                {(['ar', 'fr', 'en'] as Language[]).map((l) => (
                  <button
                    key={l}
                    onClick={() => speakWord(item.name[l], l, settings.voiceEnabled)}
                    className="min-h-[42px] px-1.5 py-1 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white text-[11px] font-bold shadow-md shadow-fuchsia-200 flex items-center justify-center gap-1 truncate active:scale-95 transition-transform"
                  >
                    <Volume2 className="w-4 h-4 shrink-0" strokeWidth={2.5} />
                    <span className="truncate">{item.name[l]}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 4. SMART QUIZ */}
      {tab === 'quiz' && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 max-w-3xl mx-auto w-full flex flex-col items-center gap-6">
          <div className="flex items-center gap-3">
            <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 text-center">
              {t(quizData.prompt, lang)}
            </h2>
            <button
              onClick={() => speakWord(quizData.prompt[lang], lang, settings.voiceEnabled)}
              className="min-h-[56px] min-w-[56px] rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white shadow-lg shadow-fuchsia-300/60 ring-4 ring-fuchsia-100 flex items-center justify-center shrink-0 active:scale-90 transition-transform"
              aria-label="Listen"
            >
              <Volume2 className="w-7 h-7" strokeWidth={2.5} />
            </button>
          </div>

          {quizData.kind === 'color' ? (
            <div className="grid grid-cols-2 gap-4 w-full max-w-md">
              {quizData.colorOptions.map((opt) => (
                <button
                  key={opt.hex}
                  onClick={() => {
                    if (quizFeedback === 'correct') return;
                    if (opt.hex === quizData.targetId) {
                      setQuizFeedback('correct');
                      playTone('success', settings.soundEnabled);
                      onQuizSuccess(`color:${quizData.targetId}`);
                    } else {
                      setQuizFeedback('wrong');
                      playTone('oops', settings.soundEnabled);
                    }
                  }}
                  className="h-32 rounded-3xl border-4 border-white shadow-md hover:scale-[1.03] transition-transform"
                  style={{ backgroundColor: opt.hex }}
                  aria-label={opt[lang]}
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 w-full max-w-lg">
              {quizData.pictureOptions.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => {
                    if (quizFeedback === 'correct') return;
                    if (opt.id === quizData.targetId) {
                      setQuizFeedback('correct');
                      playTone('success', settings.soundEnabled);
                      onQuizSuccess(`picture:${quizData.targetId}`);
                    } else {
                      setQuizFeedback('wrong');
                      playTone('oops', settings.soundEnabled);
                    }
                  }}
                  className="aspect-square rounded-3xl bg-white border-2 border-slate-200 hover:border-[#FF6B4A] p-3 transition-all"
                >
                  <svg viewBox="0 0 400 400" className="w-full h-full">
                    <rect width="400" height="400" fill="#FFFFFF" />
                    <g dangerouslySetInnerHTML={{ __html: opt.svgInner }} />
                  </svg>
                </button>
              ))}
            </div>
          )}

          {quizFeedback !== 'idle' && (
            <div
              className={`px-5 py-3 rounded-2xl text-sm font-bold flex items-center gap-2 ${
                quizFeedback === 'correct'
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'bg-amber-50 text-amber-800'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>
                {quizFeedback === 'correct'
                  ? t(UI_TEXT.learn.quizGreat, lang)
                  : t(UI_TEXT.learn.quizTryAgain, lang)}
              </span>
            </div>
          )}

          <button
            onClick={() => {
              setQuizSeed((s) => s + 1);
              setQuizFeedback('idle');
            }}
            className="min-h-[46px] px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            <span>{t(UI_TEXT.learn.nextQuestion, lang)}</span>
          </button>
        </div>
      )}

      {/* 5. PICTURE & NAME MATCHING GAME */}
      {tab === 'match' && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 max-w-4xl mx-auto w-full flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-base font-bold text-slate-900">
              {t(UI_TEXT.learn.matchInstruction, lang)}
            </p>
            <button
              onClick={() => {
                setMatchRound((r) => r + 1);
                setMatchedIds([]);
                setSelectedPictureId(null);
              }}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              <span>{t(UI_TEXT.learn.newRound, lang)}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            {/* Pictures Column */}
            <div className="grid grid-cols-2 gap-3">
              {matchSet.picks.map((pic) => {
                const isMatched = matchedIds.includes(pic.id);
                const isSelected = selectedPictureId === pic.id;
                return (
                  <button
                    key={pic.id}
                    disabled={isMatched}
                    onClick={() => {
                      setSelectedPictureId(pic.id);
                      playTone('pop', settings.soundEnabled);
                    }}
                    className={`aspect-square rounded-2xl border-2 p-2 bg-white transition-all relative ${
                      isMatched
                        ? 'border-emerald-500 opacity-50'
                        : isSelected
                          ? 'border-[#FF6B4A] ring-2 ring-orange-200 scale-[1.02]'
                          : 'border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    <svg viewBox="0 0 400 400" className="w-full h-full">
                      <rect width="400" height="400" fill="#FFFFFF" />
                      <g dangerouslySetInnerHTML={{ __html: pic.svgInner }} />
                    </svg>
                    {isMatched && (
                      <CheckCircle2 className="w-6 h-6 text-emerald-600 absolute top-2 end-2" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Names Column */}
            <div className="flex flex-col gap-3">
              {matchSet.shuffledNames.map((item) => {
                const isMatched = matchedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    disabled={isMatched}
                    onClick={() => handleMatchNameClick(item.id)}
                    className={`min-h-[56px] px-5 py-3 rounded-2xl border-2 text-base font-bold flex items-center justify-between transition-all ${
                      isMatched
                        ? 'bg-emerald-50 border-emerald-400 text-emerald-800'
                        : selectedPictureId
                          ? 'bg-orange-50/40 border-slate-200 hover:border-[#FF6B4A] text-slate-900'
                          : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                  >
                    <span>{t(item.name, lang)}</span>
                    <span className="text-xs text-slate-500">{item.name.en}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
