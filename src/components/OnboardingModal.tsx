import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { formatUzbekPhone, cleanUzbekPhone, isValidUzbekPhone } from '../utils/phone';
import { useModalAnimation } from '../hooks/useModalAnimation';
import {
  X,
  TrendingUp,
  Zap,
  ArrowRight,
  ArrowLeft,
  User,
  Phone,
  Lock,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  DollarSign
} from 'lucide-react';

interface OnboardingModalProps {
  isOpen: boolean;
  initialRole?: 'INVESTOR' | 'TRADER' | null;
  onClose: () => void;
  onFinishInvestor?: (plannedAmount: number, strategy: string) => void;
  onFinishTrader?: () => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({
  isOpen,
  initialRole,
  onClose,
  onFinishInvestor,
  onFinishTrader,
}) => {
  const { user, isAuthenticated, register, saveOnboarding } = useAuth();

  const { isRendered, triggerClose, backdropClasses, cardClasses } = useModalAnimation({
    isOpen,
    onClose,
  });

  // Step 1: Role, Step 2: Amount / Prop Plan, Step 3: Auth & Payment Handover
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [roleGoal, setRoleGoal] = useState<'INVESTOR' | 'TRADER'>('INVESTOR');

  // Investor branch state
  const [investmentAmount, setInvestmentAmount] = useState<number>(500);

  // Trader branch state
  const [traderTrack, setTraderTrack] = useState<'PROP_10K' | 'SIGNALS'>('PROP_10K');
  const targetCapital = 10000;

  // Form registration state (for unauthenticated visitors)
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('+998 ');
  const [password, setPassword] = useState('');
  const [refCode, setRefCode] = useState(() => localStorage.getItem('xf_ref') || '');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [completedSuccess, setCompletedSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setError(null);
      setCompletedSuccess(false);
      const storedRef = localStorage.getItem('xf_ref') || '';
      if (storedRef) setRefCode(storedRef);
      if (initialRole === 'INVESTOR') {
        setRoleGoal('INVESTOR');
        setStep(2);
      } else if (initialRole === 'TRADER') {
        setRoleGoal('TRADER');
        setStep(2);
      } else {
        setStep(1);
      }
    }
  }, [isOpen, initialRole]);

  if (!isRendered) return null;

  const isMandatory = isAuthenticated && user && !user.is_onboarded;

  // Investment simulation metrics
  const estimatedMonthlyRoi = 0.148; // ~14.8%
  const estimatedProfitUsd = Math.round(investmentAmount * estimatedMonthlyRoi);
  const estimatedAnnualProfitUsd = Math.round(investmentAmount * estimatedMonthlyRoi * 12);
  const approxUzsAmount = Math.round(investmentAmount * 12800).toLocaleString();
  const approxUzsMonthlyProfit = Math.round(estimatedProfitUsd * 12800).toLocaleString();

  const handleNextFromGoal = (goal: 'INVESTOR' | 'TRADER') => {
    setRoleGoal(goal);
    setStep(2);
  };

  // 1. Authenticated User: Submit Onboarding and trigger deposit/prop immediately
  const handleSaveAuthOnboarding = async () => {
    setLoading(true);
    setError(null);
    try {
      const answers = {
        role_goal: roleGoal,
        strategy: roleGoal === 'INVESTOR' ? 'MASTER' : 'PROP_TRADER',
        planned_amount_usd: roleGoal === 'INVESTOR' ? investmentAmount : targetCapital,
        risk_tolerance: 'BALANCED',
        experience_level: roleGoal === 'TRADER' ? 'INTERMEDIATE' : 'INVESTOR',
        target_capital_usd: targetCapital,
        completed_at_ip: window.location.hostname,
        user_agent: navigator.userAgent,
      };

      const res = await saveOnboarding({
        goal: roleGoal,
        investment_plan_usd: roleGoal === 'INVESTOR' ? investmentAmount : targetCapital,
        investment_strategy: roleGoal === 'INVESTOR' ? 'MASTER' : 'PROP_TRADER',
        risk_tolerance: 'BALANCED',
        experience_level: roleGoal === 'TRADER' ? 'INTERMEDIATE' : 'INVESTOR',
        answers,
      });

      if (!res.success) {
        setError(res.error || "Ma'lumotlarni saqlashda xatolik.");
        return;
      }

      setCompletedSuccess(true);
      setTimeout(() => {
        triggerClose();
        if (roleGoal === 'INVESTOR' && onFinishInvestor) {
          onFinishInvestor(investmentAmount, 'MASTER');
        } else if (onFinishTrader) {
          onFinishTrader();
        }
      }, 1000);
    } catch (err: any) {
      setError(err?.response?.data?.error || "Kutilmagan xatolik yuz berdi.");
    } finally {
      setLoading(false);
    }
  };

  // 2. Unauthenticated Visitor: Instant Register + Launch Deposit / Prop
  const handleSubmitRegistration = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!isValidUzbekPhone(phone)) {
      setError("Iltimos, telefon raqamini to‘liq kiriting (+998 XX XXX XX XX)");
      return;
    }
    if (password.length < 6) {
      setError("Parol kamida 6 ta belgidan iborat bo‘lishi lozim.");
      return;
    }

    setLoading(true);
    const rawPhone = cleanUzbekPhone(phone);

    try {
      const answers = {
        role_goal: roleGoal,
        strategy: roleGoal === 'INVESTOR' ? 'MASTER' : 'PROP_TRADER',
        planned_amount_usd: roleGoal === 'INVESTOR' ? investmentAmount : targetCapital,
        risk_tolerance: 'BALANCED',
        experience_level: roleGoal === 'TRADER' ? 'INTERMEDIATE' : 'INVESTOR',
        target_capital_usd: targetCapital,
        completed_at_ip: window.location.hostname,
        user_agent: navigator.userAgent,
      };

      const onboardingData = {
        goal: roleGoal,
        investment_plan_usd: roleGoal === 'INVESTOR' ? investmentAmount : targetCapital,
        investment_strategy: roleGoal === 'INVESTOR' ? 'MASTER' : 'PROP_TRADER',
        risk_tolerance: 'BALANCED',
        experience_level: roleGoal === 'TRADER' ? 'INTERMEDIATE' : 'INVESTOR',
        answers,
      };

      const res = await register(fullName, rawPhone, password, refCode, onboardingData);

      if (!res.success) {
        setError(res.error || "Ro‘yxatdan o‘tishda xatolik yuz berdi.");
        return;
      }

      setCompletedSuccess(true);
      setTimeout(() => {
        triggerClose();
        if (roleGoal === 'INVESTOR' && onFinishInvestor) {
          onFinishInvestor(investmentAmount, 'MASTER');
        } else if (onFinishTrader) {
          onFinishTrader();
        }
      }, 1000);
    } catch (err: any) {
      setError(err.response?.data?.error || err.response?.data?.phone?.[0] || "Ro‘yxatdan o‘tishda xatolik yuz berdi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      onClick={(e) => { if (e.target === e.currentTarget && !isMandatory) triggerClose(); }}
      className={backdropClasses}
    >
      <div className={`${cardClasses} relative w-full max-w-xl rounded-3xl border border-[rgba(120,180,255,0.25)] bg-[#091122]/95 backdrop-blur-2xl shadow-[0_25px_60px_rgba(0,0,0,0.85)] overflow-hidden max-h-[92vh] flex flex-col text-[#eaf2ff] my-auto`}>

        {/* Modal Header */}
        <div className="relative flex items-center justify-between border-b border-[rgba(120,180,255,0.15)] px-4 sm:px-6 py-3.5 sm:py-4 bg-[#060a16] shrink-0">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 pr-2">
            <span className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-2xl bg-[#3d95ff]/15 text-[#3fe0ff] border border-[#3d95ff]/35 shadow-inner shrink-0">
              <Sparkles className="h-4 w-4 sm:h-5 sm:w-5" />
            </span>
            <div className="min-w-0">
              <h3 className="text-sm sm:text-base font-bold text-white font-['Unbounded',sans-serif] truncate">
                {step === 1 && "Yo‘nalishni Tanlang"}
                {step === 2 && (roleGoal === 'INVESTOR' ? "Sarmoya Miqdorini Belgilang" : "Treyderlik Imtihoni")}
                {step === 3 && (isAuthenticated ? "Hisobni Tasdiqlash" : "Tezkor Ro‘yxatdan O‘tish")}
              </h3>
              <p className="text-[11px] text-[#8fa2c6] font-mono truncate">
                {step === 1 && "1-Bosqich — Maqsadni tanlang"}
                {step === 2 && "2-Bosqich — Reja va hisob-kitob"}
                {step === 3 && "3-Bosqich — Kassa va tasdiqlash"}
              </p>
            </div>
          </div>
          {!isMandatory && (
            <button
              onClick={triggerClose}
              className="rounded-xl p-2 text-[#8fa2c6] hover:bg-[#121c38] hover:text-white transition cursor-pointer shrink-0"
              aria-label="Yopish"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-7 space-y-5 overflow-y-auto flex-1 font-sans">

          {/* Success Splash */}
          {completedSuccess ? (
            <div className="py-10 text-center space-y-4">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-emerald-500/20 text-emerald-400 border border-emerald-400/40 shadow-[0_0_25px_rgba(16,185,129,0.3)] animate-bounce">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h4 className="text-2xl font-bold text-white font-['Unbounded',sans-serif]">
                Hisobingiz Muvaffaqiyatli Ochildi!
              </h4>
              <p className="text-sm text-[#8fa2c6] max-w-sm mx-auto">
                {roleGoal === 'INVESTOR'
                  ? "Siz uchun maxsus to‘lov kartasi va kassa oynasi ochilmoqda..."
                  : "Siz uchun 100 000 so‘mlik imtihon to‘lov arizasi ochilmoqda..."}
              </p>
            </div>
          ) : (
            <>
              {/* ================= STEP 1: GOAL SELECTION ================= */}
              {step === 1 && (
                <div className="space-y-4">
                  <div className="text-center max-w-md mx-auto space-y-1">
                    <h4 className="text-base sm:text-lg font-bold text-white font-['Unbounded',sans-serif] leading-snug">
                      Sizning asosiy maqsadingiz nima?
                    </h4>
                    <p className="text-xs text-[#8fa2c6]">
                      Ikkala yo‘nalish ham mutlaqo shaffof va himoyalangan.
                    </p>
                  </div>

                  <div className="grid gap-3.5 pt-1">
                    {/* Option A: Investor */}
                    <button
                      type="button"
                      onClick={() => handleNextFromGoal('INVESTOR')}
                      className="group relative rounded-2xl border-2 border-[rgba(120,180,255,0.2)] bg-[#070e1e] p-4 sm:p-5 text-left transition hover:border-[#3fe0ff] hover:bg-[#0c1a38] hover:shadow-[0_10px_30px_rgba(61,149,255,0.2)] cursor-pointer flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3.5 sm:gap-4 flex-1 min-w-0 pr-2">
                        <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-2xl bg-[#3d95ff]/15 text-[#3fe0ff] border border-[#3d95ff]/35 group-hover:scale-105 transition shrink-0">
                          <TrendingUp className="h-5 w-5 sm:h-6 sm:w-6" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="whitespace-nowrap shrink-0 rounded-full bg-emerald-500/20 border border-emerald-400/40 px-2.5 py-0.5 text-[9px] font-mono font-bold uppercase text-emerald-300">
                              Passiv Foyda
                            </span>
                          </div>
                          <h5 className="text-sm sm:text-base font-bold text-white font-['Unbounded',sans-serif] group-hover:text-[#3fe0ff] transition whitespace-nowrap">
                            Men Investorman
                          </h5>
                          <p className="text-xs text-[#8fa2c6] mt-1 font-sans leading-relaxed">
                            Pulimni boshqaruvga berib, oyiga 12%-15% sof daromad olmoqchiman.
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="h-5 w-5 text-[#3fe0ff] group-hover:translate-x-1 transition shrink-0 ml-1" />
                    </button>

                    {/* Option B: Trader */}
                    <button
                      type="button"
                      onClick={() => handleNextFromGoal('TRADER')}
                      className="group relative rounded-2xl border-2 border-[rgba(120,180,255,0.2)] bg-[#070e1e] p-4 sm:p-5 text-left transition hover:border-amber-400 hover:bg-[#1a171e] hover:shadow-[0_10px_30px_rgba(245,158,11,0.2)] cursor-pointer flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3.5 sm:gap-4 flex-1 min-w-0 pr-2">
                        <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-2xl bg-amber-400/15 text-amber-300 border border-amber-400/35 group-hover:scale-105 transition shrink-0">
                          <Zap className="h-5 w-5 sm:h-6 sm:w-6" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="whitespace-nowrap shrink-0 rounded-full bg-amber-400/20 border border-amber-400/40 px-2.5 py-0.5 text-[9px] font-mono font-bold uppercase text-amber-300">
                              $10 000 Kapital
                            </span>
                          </div>
                          <h5 className="text-sm sm:text-base font-bold text-white font-['Unbounded',sans-serif] group-hover:text-amber-300 transition whitespace-nowrap">
                            Men Treyderman
                          </h5>
                          <p className="text-xs text-[#8fa2c6] mt-1 font-sans leading-relaxed">
                            100 000 so‘mga imtihon topshirib, $10 000 real kapitalni boshqarmoqchiman.
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="h-5 w-5 text-amber-300 group-hover:translate-x-1 transition shrink-0 ml-1" />
                    </button>
                  </div>
                </div>
              )}

              {/* ================= STEP 2: INVESTOR BRANCH ================= */}
              {step === 2 && roleGoal === 'INVESTOR' && (
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-mono font-bold uppercase tracking-wider text-[#8fa2c6] block mb-2">
                      Qancha sarmoya kiritmoqchisiz?
                    </label>

                    {/* Quick Preset Chips */}
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mb-3">
                      {[100, 250, 500, 1000, 2500, 5000].map((amt) => (
                        <button
                          key={amt}
                          type="button"
                          onClick={() => setInvestmentAmount(amt)}
                          className={`py-2 px-2 rounded-xl text-xs font-mono font-bold transition cursor-pointer border ${
                            investmentAmount === amt
                              ? 'border-[#3fe0ff] bg-[#3fe0ff]/20 text-[#3fe0ff] shadow-sm'
                              : 'border-white/10 bg-[#070e1e] text-[#8fa2c6] hover:border-white/20 hover:text-white'
                          }`}
                        >
                          ${amt.toLocaleString()}
                        </button>
                      ))}
                    </div>

                    {/* Custom Input */}
                    <div className="relative">
                      <DollarSign className="absolute left-3.5 top-3.5 h-4 w-4 text-[#3fe0ff]" />
                      <input
                        type="number"
                        min="50"
                        step="50"
                        value={investmentAmount}
                        onChange={(e) => setInvestmentAmount(Math.max(50, Number(e.target.value)))}
                        className="w-full rounded-xl border border-white/15 bg-[#060a16] py-3 pl-10 pr-24 text-base font-mono font-bold text-white focus:border-[#3fe0ff] focus:outline-none"
                      />
                      <span className="absolute right-3.5 top-3.5 text-xs font-mono text-[#8fa2c6]">
                        ≈ {approxUzsAmount} UZS
                      </span>
                    </div>
                  </div>

                  {/* Return Preview Box */}
                  <div className="rounded-2xl border border-emerald-400/30 bg-[#091f1c] p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-mono font-bold uppercase text-emerald-300">
                        Kutilayotgan Oylik Sof Daromad:
                      </span>
                      <strong className="text-lg font-bold font-mono text-emerald-400">
                        +${estimatedProfitUsd} / oy
                      </strong>
                    </div>
                    <div className="flex items-center justify-between text-xs text-[#8fa2c6] font-mono">
                      <span>So‘mdagi ekvivalenti:</span>
                      <span className="text-white font-bold">~{approxUzsMonthlyProfit} so‘m</span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-[#8fa2c6] font-mono border-t border-emerald-400/20 pt-2">
                      <span>1 Yillik daromad prognozi:</span>
                      <span className="text-emerald-300 font-bold">+${estimatedAnnualProfitUsd} USD</span>
                    </div>
                  </div>

                  {/* Trust highlight */}
                  <p className="text-[11px] text-[#8fa2c6] leading-relaxed">
                    🛡️ XF Master Fondida 50/50 shaffof foyda taqsimoti qo‘llaniladi. Mablag‘ingiz Alpari MT5 real tizimida monitoring qilinadi va daromadingizni har hafta yechib olishingiz mumkin.
                  </p>

                  {/* Next Step Button */}
                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#8fa2c6] hover:text-white transition cursor-pointer"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span>Ortga</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 py-3 px-6 text-xs font-bold text-white shadow-lg shadow-cyan-500/25 transition cursor-pointer flex items-center gap-2 font-sans"
                    >
                      <span>To‘lovga O‘tish (2/3)</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* ================= STEP 2: TRADER BRANCH ================= */}
              {step === 2 && roleGoal === 'TRADER' && (
                <div className="space-y-4">
                  <div className="space-y-3">
                    {/* Option 1: 100k Prop Exam */}
                    <div
                      onClick={() => setTraderTrack('PROP_10K')}
                      className={`cursor-pointer rounded-2xl border-2 p-4 transition ${
                        traderTrack === 'PROP_10K'
                          ? 'border-amber-400 bg-amber-400/10 shadow-[0_0_20px_rgba(245,158,11,0.2)]'
                          : 'border-white/10 bg-[#070e1e] hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-xs font-mono font-bold text-amber-300 uppercase whitespace-nowrap">
                          ⚡ Saralash Imtihoni
                        </span>
                        <span className="rounded-full bg-amber-400/20 px-2 py-0.5 text-[10px] font-mono font-bold text-amber-300 whitespace-nowrap shrink-0">
                          100 000 UZS
                        </span>
                      </div>
                      <h5 className="text-sm sm:text-base font-bold text-white font-['Unbounded',sans-serif] whitespace-nowrap truncate">
                        $10 000 Hisob Imtihoni
                      </h5>
                      <p className="text-xs text-[#8fa2c6] mt-1 font-sans leading-relaxed">
                        100 000 so‘m to‘lab MT5 demo hisob oling. 9% targetni bajaring va $10 000 real kapitalni 80% foyda ulushi bilan boshqaring!
                      </p>
                    </div>

                    {/* Option 2: Signals & Education */}
                    <div
                      onClick={() => setTraderTrack('SIGNALS')}
                      className={`cursor-pointer rounded-2xl border-2 p-4 transition ${
                        traderTrack === 'SIGNALS'
                          ? 'border-[#8b7cff] bg-[#8b7cff]/10 shadow-[0_0_20px_rgba(139,124,255,0.2)]'
                          : 'border-white/10 bg-[#070e1e] hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-xs font-mono font-bold text-[#8b7cff] uppercase whitespace-nowrap">
                          📡 Bepul Imkoniyat
                        </span>
                        <span className="rounded-full bg-[#8b7cff]/20 px-2 py-0.5 text-[10px] font-mono font-bold text-[#8b7cff] whitespace-nowrap shrink-0">
                          0 UZS
                        </span>
                      </div>
                      <h5 className="text-sm sm:text-base font-bold text-white font-['Unbounded',sans-serif] whitespace-nowrap truncate">
                        Jonli Signallar & Akademiya
                      </h5>
                      <p className="text-xs text-[#8fa2c6] mt-1">
                        Professional treyderlarning savdo signallari, tahlillari va video darsliklaridan bepul foydalaning.
                      </p>
                    </div>
                  </div>

                  {/* Next Step Button */}
                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#8fa2c6] hover:text-white transition cursor-pointer"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span>Ortga</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 py-3 px-6 text-xs font-bold text-slate-950 shadow-lg shadow-amber-500/25 transition cursor-pointer flex items-center gap-2 font-sans"
                    >
                      <span>Arizaga O‘tish (2/3)</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* ================= STEP 3: REGISTRATION / FAST HANDOVER ================= */}
              {step === 3 && (
                <div className="space-y-4">
                  {/* Summary Bar */}
                  <div className="rounded-2xl border border-white/10 bg-[#060a16] p-3.5 flex items-center justify-between text-xs font-mono gap-2">
                    <div className="min-w-0 pr-2">
                      <span className="text-[#8fa2c6] block text-[10px] uppercase font-bold">TANLANGAN REJA:</span>
                      <strong className="text-white text-xs sm:text-sm block truncate">
                        {roleGoal === 'INVESTOR' ? `INVESTOR ($${investmentAmount.toLocaleString()})` : (traderTrack === 'PROP_10K' ? '$10 000 PROP IMTIHON' : 'BEPUL SIGNALLAR')}
                      </strong>
                    </div>
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="text-[#3fe0ff] hover:underline font-bold cursor-pointer whitespace-nowrap shrink-0 text-xs"
                    >
                      O‘zgartirish
                    </button>
                  </div>

                  {error && (
                    <div className="rounded-xl border border-rose-400/30 bg-rose-500/15 p-3 text-xs text-rose-300 font-sans flex items-center gap-2">
                      <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
                      <span>{error}</span>
                    </div>
                  )}

                  {/* BRANCH A: USER IS ALREADY AUTHENTICATED */}
                  {isAuthenticated && user ? (
                    <div className="space-y-4 pt-1">
                      <div className="rounded-2xl border border-emerald-400/30 bg-[#0c2420] p-4 flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500 text-slate-950 font-bold text-sm shrink-0">
                          {user.full_name?.slice(0, 2).toUpperCase() || 'XF'}
                        </div>
                        <div className="min-w-0 flex-1">
                          <strong className="block text-sm font-bold text-white">{user.full_name}</strong>
                          <span className="block text-xs font-mono text-[#8fa2c6]">{user.phone}</span>
                        </div>
                        <span className="text-xs font-mono font-bold text-emerald-300 bg-emerald-500/20 border border-emerald-400/35 px-2 py-0.5 rounded-full">
                          Hisob Tasdiqlangan
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={handleSaveAuthOnboarding}
                        disabled={loading}
                        className="w-full rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 py-3.5 px-6 text-sm font-bold text-white shadow-lg shadow-cyan-500/25 transition cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
                      >
                        <Sparkles className="h-4 w-4" />
                        <span>
                          {loading
                            ? "Yuklanmoqda..."
                            : (roleGoal === 'INVESTOR' ? "💰 Balansni To‘ldirishga O‘tish (Depozit) ➔" : "⚡ 100 000 so‘m Imtihon To‘loviga O‘tish ➔")}
                        </span>
                      </button>

                      <div className="flex items-center justify-between pt-1">
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#8fa2c6] hover:text-white transition cursor-pointer"
                        >
                          <ArrowLeft className="h-4 w-4" />
                          <span>Ortga</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* BRANCH B: VISITOR REGISTRATION FORM */
                    <form onSubmit={handleSubmitRegistration} className="space-y-3.5 pt-1">
                      {/* Full Name */}
                      <div className="space-y-1">
                        <label className="text-xs font-mono font-bold uppercase text-[#8fa2c6]">Ism-familiyangiz</label>
                        <div className="relative">
                          <User className="absolute left-3.5 top-3.5 h-4 w-4 text-[#5e6f92]" />
                          <input
                            type="text"
                            required
                            placeholder="Masalan: Sardorbek Vaisov"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            className="w-full rounded-xl border border-white/15 bg-[#060a16] py-2.5 pl-10 pr-4 text-sm text-white placeholder-[#5e6f92] focus:border-[#3fe0ff] focus:outline-none"
                          />
                        </div>
                      </div>

                      {/* Phone */}
                      <div className="space-y-1">
                        <label className="text-xs font-mono font-bold uppercase text-[#8fa2c6]">Telefon Raqamingiz</label>
                        <div className="relative">
                          <Phone className="absolute left-3.5 top-3.5 h-4 w-4 text-[#5e6f92]" />
                          <input
                            type="tel"
                            required
                            placeholder="+998 90 123 45 67"
                            value={phone}
                            onChange={(e) => setPhone(formatUzbekPhone(e.target.value))}
                            className="w-full rounded-xl border border-white/15 bg-[#060a16] py-2.5 pl-10 pr-4 text-sm font-mono text-white placeholder-[#5e6f92] focus:border-[#3fe0ff] focus:outline-none"
                          />
                        </div>
                      </div>

                      {/* Password */}
                      <div className="space-y-1">
                        <label className="text-xs font-mono font-bold uppercase text-[#8fa2c6]">Parol Yarating</label>
                        <div className="relative">
                          <Lock className="absolute left-3.5 top-3.5 h-4 w-4 text-[#5e6f92]" />
                          <input
                            type="password"
                            required
                            placeholder="Kamida 6 ta belgi"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full rounded-xl border border-white/15 bg-[#060a16] py-2.5 pl-10 pr-4 text-sm text-white placeholder-[#5e6f92] focus:border-[#3fe0ff] focus:outline-none"
                          />
                        </div>
                      </div>

                      {/* Submit Button */}
                      <button
                        type="submit"
                        disabled={loading}
                        className={`w-full rounded-2xl py-3.5 px-6 text-sm font-bold shadow-lg transition cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50 mt-4 ${
                          roleGoal === 'INVESTOR'
                            ? 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-cyan-500/25'
                            : 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 shadow-amber-500/25'
                        }`}
                      >
                        <Sparkles className="h-4 w-4" />
                        <span>
                          {loading
                            ? "Hisob ochilmoqda..."
                            : (roleGoal === 'INVESTOR' ? "💰 Hisobni Ochish va Depozit Qilish ➔" : "⚡ Hisobni Ochish va Imtihonga To‘lash ➔")}
                        </span>
                      </button>

                      <div className="flex items-center justify-between pt-1">
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#8fa2c6] hover:text-white transition cursor-pointer"
                        >
                          <ArrowLeft className="h-4 w-4" />
                          <span>Ortga</span>
                        </button>

                        <span className="text-[10px] text-[#5e6f92] font-mono">
                          Hisob ochish orqali barcha ofertaga rozilik bildirasiz.
                        </span>
                      </div>
                    </form>
                  )}
                </div>
              )}
            </>
          )}

        </div>

      </div>
    </div>
  );
};
