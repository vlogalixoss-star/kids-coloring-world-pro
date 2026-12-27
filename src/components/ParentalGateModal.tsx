import React, { useMemo, useState } from 'react';
import { HelpCircle, Lock, RotateCcw, ShieldCheck, Volume2, VolumeX, X } from 'lucide-react';
import { DIFFICULTY_LABELS, UI_TEXT, t } from '../i18n/translations';
import { Difficulty, Language, ParentalSettings } from '../types/app';

interface ParentalGateModalProps {
  settings: ParentalSettings;
  onUpdateSettings: (next: ParentalSettings) => void;
  onOpenGuide?: () => void;
  onClose: () => void;
  /** 'settings' (default) opens parent settings; 'rewarded' only verifies
   *  a parent is present, then calls onGatePassed (rewarded ad unlock). */
  purpose?: 'settings' | 'rewarded';
  onGatePassed?: () => void;
  /** Completed-locked pictures count + parent reset (settings purpose). */
  completedLockedCount?: number;
  onResetCompleted?: () => void;
}

export const ParentalGateModal: React.FC<ParentalGateModalProps> = ({
  settings,
  onUpdateSettings,
  onOpenGuide,
  onClose,
  purpose = 'settings',
  onGatePassed,
  completedLockedCount = 0,
  onResetCompleted,
}) => {
  const lang: Language = settings.language;

  const challenge = useMemo(() => {
    const a = 4 + Math.floor(Math.random() * 6);
    const b = 3 + Math.floor(Math.random() * 6);
    return { a, b, answer: a * b };
  }, []);

  const [unlocked, setUnlocked] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const [errorMsg, setErrorMsg] = useState(false);
  const [resetStage, setResetStage] = useState<'idle' | 'confirm' | 'done'>('idle');

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (Number(inputVal.trim()) === challenge.answer) {
      setErrorMsg(false);
      if (purpose === 'rewarded') {
        // Parent verified: hand over to the rewarded-ad flow, no settings.
        onGatePassed?.();
        return;
      }
      setUnlocked(true);
    } else {
      setErrorMsg(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
      <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-xl border border-slate-200 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center">
              {unlocked ? <ShieldCheck className="w-5 h-5 text-emerald-600" /> : <Lock className="w-5 h-5" />}
            </div>
            <h3 className="text-lg font-bold text-slate-900">
              {unlocked ? t(UI_TEXT.parents.settingsTitle, lang) : t(UI_TEXT.parents.gateTitle, lang)}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] rounded-xl text-slate-500 hover:bg-slate-100 flex items-center justify-center"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!unlocked ? (
          <form onSubmit={handleVerify} className="flex flex-col gap-4">
            <p className="text-sm text-slate-600">
              {t(
                purpose === 'rewarded' ? UI_TEXT.parents.rewardedGateSub : UI_TEXT.parents.gateSub,
                lang
              )}
            </p>
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-center">
              <div className="text-3xl font-extrabold text-slate-900 tabular-nums tracking-wide" dir="ltr">
                {challenge.a} × {challenge.b} = ?
              </div>
            </div>
            <input
              type="number"
              inputMode="numeric"
              autoFocus
              value={inputVal}
              onChange={(e) => {
                setInputVal(e.target.value);
                setErrorMsg(false);
              }}
              placeholder="?"
              className="w-full min-h-[48px] px-4 rounded-xl border border-slate-300 text-center text-lg font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#FF6B4A]"
            />
            {errorMsg && (
              <p className="text-xs font-semibold text-rose-600 text-center">
                {t(UI_TEXT.parents.wrongAnswer, lang)}
              </p>
            )}
            <button
              type="submit"
              className="w-full min-h-[48px] rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm"
            >
              {t(UI_TEXT.parents.unlock, lang)}
            </button>
          </form>
        ) : (
          <div className="flex flex-col gap-5">
            {/* Language Selection */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">
                {t(UI_TEXT.parents.language, lang)}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { code: 'ar', label: 'العربية' },
                    { code: 'fr', label: 'Français' },
                    { code: 'en', label: 'English' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.code}
                    onClick={() => onUpdateSettings({ ...settings, language: item.code })}
                    className={`min-h-[44px] rounded-xl text-sm font-bold border transition-colors ${
                      settings.language === item.code
                        ? 'bg-[#FF6B4A] text-white border-[#FF6B4A]'
                        : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Child Age Group */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">
                {t(UI_TEXT.parents.childAge, lang)}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['3-5', '6-8', '9-12'] as const).map((age) => (
                  <button
                    key={age}
                    onClick={() => onUpdateSettings({ ...settings, childAge: age })}
                    className={`min-h-[44px] rounded-xl text-sm font-bold border transition-colors tabular-nums ${
                      settings.childAge === age
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {age}
                  </button>
                ))}
              </div>
            </div>

            {/* Default Difficulty */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">
                {t(UI_TEXT.parents.difficulty, lang)}
              </label>
              <div className="grid grid-cols-4 gap-2">
                {(['all', 'easy', 'medium', 'advanced'] as const).map((diff: 'all' | Difficulty) => (
                  <button
                    key={diff}
                    onClick={() => onUpdateSettings({ ...settings, defaultDifficulty: diff })}
                    className={`min-h-[42px] px-2 rounded-xl text-xs font-bold border transition-colors ${
                      settings.defaultDifficulty === diff
                        ? 'bg-[#2B7A78] text-white border-[#2B7A78]'
                        : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {t(DIFFICULTY_LABELS[diff], lang)}
                  </button>
                ))}
              </div>
            </div>

            {/* Sound & Voice Toggles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                onClick={() => onUpdateSettings({ ...settings, soundEnabled: !settings.soundEnabled })}
                className="min-h-[48px] px-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs font-bold text-slate-800"
              >
                <span>{t(UI_TEXT.parents.soundFx, lang)}</span>
                {settings.soundEnabled ? (
                  <Volume2 className="w-4 h-4 text-emerald-600" />
                ) : (
                  <VolumeX className="w-4 h-4 text-slate-400" />
                )}
              </button>

              <button
                onClick={() => onUpdateSettings({ ...settings, voiceEnabled: !settings.voiceEnabled })}
                className="min-h-[48px] px-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs font-bold text-slate-800"
              >
                <span>{t(UI_TEXT.parents.voiceRead, lang)}</span>
                {settings.voiceEnabled ? (
                  <Volume2 className="w-4 h-4 text-emerald-600" />
                ) : (
                  <VolumeX className="w-4 h-4 text-slate-400" />
                )}
              </button>
            </div>

            {/* Reopen completed-locked drawings (parent safeguard) */}
            {onResetCompleted && (
              <div className="rounded-2xl bg-indigo-50 border border-indigo-200 p-4">
                <div className="text-xs font-bold text-indigo-900 mb-1">
                  {t(UI_TEXT.parents.resetCompletedTitle, lang)}
                  <span className="tabular-nums"> ({completedLockedCount})</span>
                </div>
                <p className="text-xs text-indigo-800 leading-relaxed mb-3">
                  {t(UI_TEXT.parents.resetCompletedBody, lang)}
                </p>
                {resetStage === 'done' ? (
                  <p className="text-xs font-bold text-emerald-700">
                    {t(UI_TEXT.parents.resetCompletedDone, lang)}
                  </p>
                ) : completedLockedCount === 0 ? (
                  <p className="text-xs font-semibold text-indigo-700">
                    {t(UI_TEXT.parents.resetCompletedNone, lang)}
                  </p>
                ) : resetStage === 'confirm' ? (
                  <div className="flex flex-col gap-2">
                    <p className="text-xs font-bold text-indigo-900">
                      {t(UI_TEXT.parents.resetCompletedConfirm, lang)}
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => {
                          onResetCompleted();
                          setResetStage('done');
                        }}
                        className="min-h-[44px] px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold"
                      >
                        {t(UI_TEXT.parents.resetCompletedYes, lang)}
                      </button>
                      <button
                        onClick={() => setResetStage('idle')}
                        className="min-h-[44px] px-3 rounded-xl bg-white border border-indigo-200 text-indigo-800 text-xs font-bold"
                      >
                        {t(UI_TEXT.studio.cancel, lang)}
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => setResetStage('confirm')}
                    className="w-full min-h-[46px] px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>{t(UI_TEXT.parents.resetCompletedButton, lang)}</span>
                  </button>
                )}
              </div>
            )}

            {/* Privacy & Families Policy Notice */}
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4">
              <div className="text-xs font-bold text-emerald-900 mb-1">
                {t(UI_TEXT.parents.privacyTitle, lang)}
              </div>
              <p className="text-xs text-emerald-800 leading-relaxed">
                {t(UI_TEXT.parents.privacyBody, lang)}
              </p>
              <div className="mt-2 text-xs font-bold text-emerald-900">
                {t(UI_TEXT.parents.adFreeLabel, lang)}
              </div>
            </div>

            {onOpenGuide && (
              <button
                onClick={onOpenGuide}
                className="w-full min-h-[46px] px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <HelpCircle className="w-4 h-4 text-[#2B7A78]" />
                <span>{t(UI_TEXT.parents.showGuide, lang)}</span>
              </button>
            )}

            <button
              onClick={onClose}
              className="w-full min-h-[48px] rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm"
            >
              {t(UI_TEXT.parents.close, lang)}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
