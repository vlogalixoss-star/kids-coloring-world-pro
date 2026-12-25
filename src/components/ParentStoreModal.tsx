import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Lock, RefreshCw, ShieldCheck, X } from 'lucide-react';
import { PACKS, ProductId } from '../config/monetization';
import { Language, UserProgress } from '../types/app';
import { ownedProductIds } from '../utils/entitlements';
import {
  fetchLocalizedPrices,
  isBillingPlatform,
  purchasePack,
  restoreOwnedProductIds,
} from '../utils/purchasesService';

interface ParentStoreModalProps {
  lang: Language;
  progress: UserProgress;
  /** Called with the full owned-product list after a purchase/restore reconciles with Play. */
  onEntitlementsChanged: (ownedIds: ProductId[]) => void;
  onClose: () => void;
}

const TEXT = {
  gateTitle: { ar: 'قسم الوالدين', fr: 'Espace parents', en: 'Parents area' },
  gateSub: {
    ar: 'هذه الصفحة للوالدين فقط. حلّ العملية التالية للمتابعة.',
    fr: 'Cette page est réservée aux parents. Résous ce calcul pour continuer.',
    en: 'This page is for parents only. Solve this to continue.',
  },
  gateButton: { ar: 'متابعة', fr: 'Continuer', en: 'Continue' },
  wrong: {
    ar: 'الإجابة غير صحيحة، حاول مرة أخرى.',
    fr: 'Réponse incorrecte, réessaie.',
    en: 'Wrong answer, please try again.',
  },
  title: { ar: 'حزم الصفحات', fr: 'Packs de dessins', en: 'Drawing packs' },
  sub: {
    ar: 'أول 100 رسمة مجانية، والنجوم تفتح رسومات إضافية مجاناً مع اللعب. الحزم التالية اختيارية وتفتح الرسومات فوراً وبشكل دائم.',
    fr: 'Les 100 premiers dessins sont gratuits et les étoiles en ouvrent d’autres gratuitement. Les packs ci-dessous sont optionnels et ouvrent les dessins immédiatement et définitivement.',
    en: 'The first 100 drawings are free, and stars open more for free as your child plays. The packs below are optional and open drawings immediately and permanently.',
  },
  packPages: {
    ar: (n: number) => `+${n} رسمة`,
    fr: (n: number) => `+${n} dessins`,
    en: (n: number) => `+${n} drawings`,
  },
  allPack: {
    ar: 'كل الرسومات الـ500 + إزالة الإعلانات نهائياً',
    fr: 'Les 500 dessins + suppression définitive des publicités',
    en: 'All 500 drawings + remove ads permanently',
  },
  owned: { ar: 'تم الشراء', fr: 'Acheté', en: 'Owned' },
  buy: { ar: 'شراء', fr: 'Acheter', en: 'Buy' },
  buying: { ar: 'جاري المعالجة...', fr: 'Traitement...', en: 'Processing...' },
  restore: { ar: 'استعادة المشتريات', fr: 'Restaurer les achats', en: 'Restore purchases' },
  restoring: { ar: 'جاري الاستعادة...', fr: 'Restauration...', en: 'Restoring...' },
  note: {
    ar: 'الدفع يتم عبر Google Play. الأسعار المعروضة هي أسعار Google Play في بلدك. الشراء مرة واحدة ودائم، ولا يوجد اشتراك.',
    fr: 'Le paiement passe par Google Play. Les prix affichés sont ceux de Google Play dans votre pays. Achat unique et permanent, sans abonnement.',
    en: 'Payment is handled by Google Play. Prices shown are Google Play prices in your country. One-time permanent purchase, no subscription.',
  },
  unavailable: {
    ar: 'الشراء غير متاح حالياً على هذا الجهاز. تأكد من الاتصال ومن حساب Google Play ثم حاول لاحقاً.',
    fr: 'Les achats ne sont pas disponibles sur cet appareil pour le moment. Vérifiez la connexion et le compte Google Play, puis réessayez.',
    en: 'Purchases are not available on this device right now. Check your connection and Google Play account, then try again later.',
  },
  pending: {
    ar: 'الدفع قيد المعالجة لدى Google Play. ستُفتح الحزمة تلقائياً عند تأكيد الدفع.',
    fr: 'Paiement en cours de traitement par Google Play. Le pack s’ouvrira automatiquement une fois le paiement confirmé.',
    en: 'Payment is being processed by Google Play. The pack will open automatically once payment is confirmed.',
  },
  cancelled: {
    ar: 'تم إلغاء الشراء. لم يتم خصم أي مبلغ.',
    fr: 'Achat annulé. Aucun montant n’a été prélevé.',
    en: 'Purchase cancelled. Nothing was charged.',
  },
  error: {
    ar: 'حدث خطأ أثناء الشراء. لم يتم فتح أي شيء. حاول مرة أخرى لاحقاً.',
    fr: 'Une erreur est survenue pendant l’achat. Rien n’a été débloqué. Réessayez plus tard.',
    en: 'Something went wrong during the purchase. Nothing was unlocked. Please try again later.',
  },
  success: {
    ar: 'شكراً! تم تفعيل الحزمة.',
    fr: 'Merci ! Le pack est activé.',
    en: 'Thank you! The pack is now active.',
  },
  restored: {
    ar: 'تمت استعادة المشتريات المرتبطة بحساب Google Play هذا.',
    fr: 'Les achats liés à ce compte Google Play ont été restaurés.',
    en: 'Purchases linked to this Google Play account have been restored.',
  },
  nothingToRestore: {
    ar: 'لم يتم العثور على مشتريات سابقة لهذا الحساب.',
    fr: 'Aucun achat précédent trouvé pour ce compte.',
    en: 'No previous purchases were found for this account.',
  },
};

/**
 * Parents-only store. A math parent gate always comes first; prices and buy
 * buttons are only rendered after the gate. Purchases are real Google Play
 * purchases — nothing here simulates a payment.
 */
export const ParentStoreModal: React.FC<ParentStoreModalProps> = ({
  lang,
  progress,
  onEntitlementsChanged,
  onClose,
}) => {
  const challenge = useMemo(() => {
    const a = 4 + Math.floor(Math.random() * 6);
    const b = 3 + Math.floor(Math.random() * 6);
    return { a, b, answer: a * b };
  }, []);

  const [gatePassed, setGatePassed] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const [gateError, setGateError] = useState(false);
  const [prices, setPrices] = useState<Partial<Record<ProductId, string>>>({});
  const [busyId, setBusyId] = useState<ProductId | 'restore' | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const owned = new Set(ownedProductIds(progress));
  const billingAvailable = isBillingPlatform();

  useEffect(() => {
    if (!gatePassed) return;
    let cancelled = false;
    void fetchLocalizedPrices().then((fetched) => {
      if (!cancelled) setPrices(fetched);
    });
    return () => {
      cancelled = true;
    };
  }, [gatePassed]);

  const handleGate = (e: React.FormEvent) => {
    e.preventDefault();
    if (Number(inputVal.trim()) === challenge.answer) {
      setGatePassed(true);
      setGateError(false);
    } else {
      setGateError(true);
    }
  };

  const handleBuy = async (productId: ProductId) => {
    if (busyId) return;
    setBusyId(productId);
    setMessage(null);
    try {
      const outcome = await purchasePack(productId);
      if (outcome.status === 'purchased') {
        const nextOwned = Array.from(
          new Set([...ownedProductIds(progress), outcome.productId])
        ) as ProductId[];
        onEntitlementsChanged(nextOwned);
        setMessage(TEXT.success[lang]);
      } else if (outcome.status === 'pending') {
        setMessage(TEXT.pending[lang]);
      } else if (outcome.status === 'cancelled') {
        setMessage(TEXT.cancelled[lang]);
      } else if (outcome.status === 'unavailable') {
        setMessage(TEXT.unavailable[lang]);
      } else {
        setMessage(TEXT.error[lang]);
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleRestore = async () => {
    if (busyId) return;
    setBusyId('restore');
    setMessage(null);
    try {
      const restored = await restoreOwnedProductIds();
      if (restored === null) {
        setMessage(TEXT.unavailable[lang]);
      } else {
        onEntitlementsChanged(restored);
        setMessage(restored.length > 0 ? TEXT.restored[lang] : TEXT.nothingToRestore[lang]);
      }
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
      <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-xl border border-slate-200 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center">
              {gatePassed ? (
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
              ) : (
                <Lock className="w-5 h-5" />
              )}
            </div>
            <h3 className="text-lg font-bold text-slate-900">
              {gatePassed ? TEXT.title[lang] : TEXT.gateTitle[lang]}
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

        {!gatePassed ? (
          <form onSubmit={handleGate} className="flex flex-col gap-4">
            <p className="text-sm text-slate-600">{TEXT.gateSub[lang]}</p>
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-center">
              <div className="text-3xl font-extrabold text-slate-900 tabular-nums" dir="ltr">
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
                setGateError(false);
              }}
              placeholder="?"
              className="w-full min-h-[48px] px-4 rounded-xl border border-slate-300 text-center text-lg font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#FF6B4A]"
            />
            {gateError && (
              <p className="text-xs font-semibold text-rose-600 text-center">{TEXT.wrong[lang]}</p>
            )}
            <button
              type="submit"
              className="w-full min-h-[48px] rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm"
            >
              {TEXT.gateButton[lang]}
            </button>
          </form>
        ) : (
          <div className="flex flex-col gap-3">
            <p className="text-sm text-slate-600 leading-relaxed">{TEXT.sub[lang]}</p>

            {!billingAvailable && (
              <p className="rounded-2xl bg-amber-50 border border-amber-200 p-3 text-xs font-semibold text-amber-900 leading-relaxed">
                {TEXT.unavailable[lang]}
              </p>
            )}

            {PACKS.map((pack) => {
              const isOwned = owned.has(pack.id);
              const price = prices[pack.id] || pack.fallbackPriceLabel;
              const isAll = pack.id === 'all_pages_no_ads';
              return (
                <div
                  key={pack.id}
                  className={`flex items-center justify-between gap-3 rounded-2xl border p-4 ${
                    isAll
                      ? 'bg-violet-50 border-violet-200'
                      : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-sm font-extrabold text-slate-900">
                      {isAll ? TEXT.allPack[lang] : TEXT.packPages[lang](pack.pages)}
                    </div>
                    <div className="text-xs font-semibold text-slate-500 tabular-nums mt-0.5">
                      {price}
                    </div>
                  </div>
                  {isOwned ? (
                    <span className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold">
                      <CheckCircle2 className="w-4 h-4" />
                      {TEXT.owned[lang]}
                    </span>
                  ) : (
                    <button
                      onClick={() => void handleBuy(pack.id)}
                      disabled={!billingAvailable || busyId !== null}
                      className="shrink-0 min-h-[44px] px-5 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-white text-xs font-bold transition-colors"
                    >
                      {busyId === pack.id ? TEXT.buying[lang] : TEXT.buy[lang]}
                    </button>
                  )}
                </div>
              );
            })}

            {message && (
              <p className="rounded-2xl bg-slate-50 border border-slate-200 p-3 text-xs font-semibold text-slate-800 leading-relaxed">
                {message}
              </p>
            )}

            <button
              onClick={() => void handleRestore()}
              disabled={!billingAvailable || busyId !== null}
              className="w-full min-h-[46px] rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-800 font-bold text-xs flex items-center justify-center gap-2 transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              <span>{busyId === 'restore' ? TEXT.restoring[lang] : TEXT.restore[lang]}</span>
            </button>

            <p className="text-[11px] text-slate-500 leading-relaxed">{TEXT.note[lang]}</p>
          </div>
        )}
      </div>
    </div>
  );
};
