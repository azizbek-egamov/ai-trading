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
  Coins,
  Radio,
  BookOpen,
  Send
} from 'lucide-react';
import { TelegramLoginWidget } from './TelegramLoginWidget';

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
  const { user, isAuthenticated, register, saveOnboarding, loginWithTelegram } = useAuth();

  const { isRendered, triggerClose, backdropClasses, cardClasses } = useModalAnimation({
    isOpen,
    onClose,
  });

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [roleGoal, setRoleGoal] = useState<'INVESTOR' | 'TRADER'>('INVESTOR');

  // Investor branch state
  const [investmentAmountUzs, setInvestmentAmountUzs] = useState<number>(1000000);
  const [riskLevel, setRiskLevel] = useState<'LOW' | 'MEDIUM' | 'HIGH'>('MEDIUM');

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

  const approxUsdAmount = Math.max(8, Math.round(investmentAmountUzs / 12800));
  const minDailyUzs = Math.round(investmentAmountUzs * 0.01);
  const maxDailyUzs = Math.round(
    investmentAmountUzs * (riskLevel === 'LOW' ? 0.10 : riskLevel === 'MEDIUM' ? 0.25 : 0.50)
  );

  const handleNextFromGoal = (goal: 'INVESTOR' | 'TRADER') => {
    setRoleGoal(goal);
    setStep(2);
  };

  const handleSaveAuthOnboarding = async () => {
    setLoading(true);
    setError(null);
    try {
      const answers = {
        role_goal: roleGoal,
        strategy: roleGoal === 'INVESTOR' ? 'MASTER' : 'TRADER_SIGNALS',
        planned_amount_uzs: roleGoal === 'INVESTOR' ? investmentAmountUzs : 100000,
        planned_amount_usd: roleGoal === 'INVESTOR' ? approxUsdAmount : 8,
        risk_level: riskLevel,
        completed_at_ip: window.location.hostname,
        user_agent: navigator.userAgent,
      };

      const res = await saveOnboarding({
        goal: roleGoal,
        investment_plan_usd: roleGoal === 'INVESTOR' ? approxUsdAmount : 8,
        investment_strategy: roleGoal === 'INVESTOR' ? 'MASTER' : 'TRADER_SIGNALS',
        risk_tolerance: riskLevel === 'LOW' ? 'CONSERVATIVE' : riskLevel === 'HIGH' ? 'AGGRESSIVE' : 'BALANCED',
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
          onFinishInvestor(approxUsdAmount, 'MASTER');
        } else if (onFinishTrader) {
          onFinishTrader();
        }
      }, 900);
    } catch (err: any) {
      setError(err?.response?.data?.error || "Kutilmagan xatolik yuz berdi.");
    } finally {
      setLoading(false);
    }
  };

  const handleTelegramAuthOnboarding = async (tgUser: any) => {
    setLoading(true);
    setError(null);
    try {
      const authRes = await loginWithTelegram(tgUser);
      if (!authRes.success) {
        setError(authRes.error || "Telegram orqali kirishda xatolik yuz berdi.");
        setLoading(false);
        return;
      }

      const answers = {
        role_goal: roleGoal,
        strategy: roleGoal === 'INVESTOR' ? 'MASTER' : 'TRADER_SIGNALS',
        planned_amount_uzs: roleGoal === 'INVESTOR' ? investmentAmountUzs : 100000,
        planned_amount_usd: roleGoal === 'INVESTOR' ? approxUsdAmount : 8,
        risk_level: riskLevel,
        completed_at_ip: window.location.hostname,
        user_agent: navigator.userAgent,
      };

      await saveOnboarding({
        goal: roleGoal,
        investment_plan_usd: roleGoal === 'INVESTOR' ? approxUsdAmount : 8,
        investment_strategy: roleGoal === 'INVESTOR' ? 'MASTER' : 'TRADER_SIGNALS',
        risk_tolerance: riskLevel === 'LOW' ? 'CONSERVATIVE' : riskLevel === 'HIGH' ? 'AGGRESSIVE' : 'BALANCED',
        experience_level: roleGoal === 'TRADER' ? 'INTERMEDIATE' : 'INVESTOR',
        answers,
      });

      setCompletedSuccess(true);
      setTimeout(() => {
        triggerClose();
        if (roleGoal === 'INVESTOR' && onFinishInvestor) {
          onFinishInvestor(approxUsdAmount, 'MASTER');
        } else if (onFinishTrader) {
          onFinishTrader();
        }
      }, 900);
    } catch (err: any) {
      setError(err?.response?.data?.error || "Kutilmagan xatolik yuz berdi.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitRegistration = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!isValidUzbekPhone(phone)) {
      setError("Iltimos, telefon raqamini to‘liq kiriting (+998 XX XXX XX XX)");
      return;
    }
    if (!password || password.length < 6) {
      setError("Parol kamida 6 ta belgidan iborat bo‘lishi lozim.");
      return;
    }

    setLoading(true);
    try {
      const cleanNum = cleanUzbekPhone(phone);
      const regRes = await register(
        fullName || (roleGoal === 'INVESTOR' ? 'Investor' : 'Treyder'),
        cleanNum,
        password,
        refCode || undefined
      );

      if (!regRes.success) {
        setError(regRes.error || "Ro‘yxatdan o‘tishda xatolik yuz berdi.");
        setLoading(false);
        return;
      }

      const answers = {
        role_goal: roleGoal,
        strategy: roleGoal === 'INVESTOR' ? 'MASTER' : 'TRADER_SIGNALS',
        planned_amount_uzs: roleGoal === 'INVESTOR' ? investmentAmountUzs : 100000,
        planned_amount_usd: roleGoal === 'INVESTOR' ? approxUsdAmount : 8,
        risk_level: riskLevel,
        completed_at_ip: window.location.hostname,
        user_agent: navigator.userAgent,
      };

      await saveOnboarding({
        goal: roleGoal,
        investment_plan_usd: roleGoal === 'INVESTOR' ? approxUsdAmount : 8,
        investment_strategy: roleGoal === 'INVESTOR' ? 'MASTER' : 'TRADER_SIGNALS',
        risk_tolerance: riskLevel === 'LOW' ? 'CONSERVATIVE' : riskLevel === 'HIGH' ? 'AGGRESSIVE' : 'BALANCED',
        experience_level: roleGoal === 'TRADER' ? 'INTERMEDIATE' : 'INVESTOR',
        answers,
      });

      setCompletedSuccess(true);
      setTimeout(() => {
        triggerClose();
        if (roleGoal === 'INVESTOR' && onFinishInvestor) {
          onFinishInvestor(approxUsdAmount, 'MASTER');
        } else if (onFinishTrader) {
          onFinishTrader();
        }
      }, 900);
    } catch (err: any) {
      setError(err?.response?.data?.error || "Ro‘yxatdan o‘tishda xatolik yuz berdi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      onClick={(e) => { if (e.target === e.currentTarget && !isMandatory) triggerClose(); }}
      className={backdropClasses}
    >
      <div className={`${cardClasses} relative w-full max-w-xl rounded-3xl border border-[rgba(255,42,68,0.25)] bg-[#090b10]/95 backdrop-blur-2xl shadow-[0_25px_60px_rgba(0,0,0,0.9)] overflow-hidden max-h-[92vh] flex flex-col text-white my-auto`}>

        {/* Modal Header */}
        <div className="relative flex items-center justify-between border-b border-white/10 px-4 sm:px-6 py-3.5 sm:py-4 bg-[#0d0f15] shrink-0">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 pr-2">
            <span className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-2xl bg-[#ff2a44]/15 text-[#ff2a44] border border-[#ff2a44]/35 shadow-inner shrink-0">
              <Sparkles className="h-4 w-4 sm:h-5 sm:w-5" />
            </span>
            <div className="min-w-0">
              <h3 className="text-sm sm:text-base font-bold text-white font-['Unbounded',sans-serif] truncate">
                {step === 1 && "Yo'nalishni Tanlang"}
                {step === 2 && (roleGoal === 'INVESTOR' ? "Sarmoya Miqdorini Belgilang" : "Signallar & Ta'lim Obunasi")}
                {step === 3 && (isAuthenticated ? "Hisobni Tasdiqlash" : "Tezkor Ro‘yxatdan O‘tish")}
              </h3>
              <p className="text-[11px] text-[#9ca3af] font-mono truncate">
                {step === 1 && "1-Bosqich — O'z maqsadingizni belgilang"}
                {step === 2 && "2-Bosqich — Reja va shartlar"}
                {step === 3 && "3-Bosqich — Kassa va to'lov"}
              </p>
            </div>
          </div>
          {!isMandatory && (
            <button
              onClick={triggerClose}
              className="rounded-xl p-2 text-[#9ca3af] hover:bg-white/10 hover:text-white transition cursor-pointer shrink-0"
              aria-label="Yopish"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-7 space-y-5 overflow-y-auto flex-1 font-sans">

          {completedSuccess ? (
            <div className="py-10 text-center space-y-4">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-emerald-500/20 text-emerald-400 border border-emerald-400/40 shadow-[0_0_25px_rgba(16,185,129,0.3)] animate-bounce">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h4 className="text-2xl font-bold text-white font-['Unbounded',sans-serif]">
                Muvaffaqiyatli!
              </h4>
              <p className="text-sm text-[#9ca3af] max-w-sm mx-auto">
                {roleGoal === 'INVESTOR'
                  ? "Siz uchun sarmoya kiritish oynasi ochilmoqda..."
                  : "Siz uchun 100 000 so‘mlik obuna to‘lov arizasi ochilmoqda..."}
              </p>
            </div>
          ) : (
            <>
              {/* STEP 1: GOAL SELECTION */}
              {step === 1 && (
                <div className="space-y-4">
                  <div className="text-center max-w-md mx-auto space-y-1">
                    <h4 className="text-base sm:text-lg font-bold text-white font-['Unbounded',sans-serif] leading-snug">
                      Sizning asosiy maqsadingiz nima?
                    </h4>
                    <p className="text-xs text-[#9ca3af]">
                      Ikkala yo‘nalish ham mutlaqo shaffof va AI monitoringi ostida.
                    </p>
                  </div>

                  <div className="grid gap-3.5 pt-1">
                    {/* Option A: Investor */}
                    <button
                      type="button"
                      onClick={() => handleNextFromGoal('INVESTOR')}
                      className="group relative rounded-2xl border-2 border-white/10 bg-[#0d0f15] p-4 sm:p-5 text-left transition hover:border-[#ff2a44] hover:bg-[#141722] hover:shadow-[0_10px_30px_rgba(255,42,68,0.2)] cursor-pointer flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3.5 sm:gap-4 flex-1 min-w-0 pr-2">
                        <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 group-hover:scale-105 transition shrink-0">
                          <Coins className="h-5 w-5 sm:h-6 sm:w-6" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="whitespace-nowrap shrink-0 rounded-full bg-emerald-500/20 border border-emerald-400/40 px-2.5 py-0.5 text-[9px] font-mono font-bold uppercase text-emerald-300">
                              Passiv Daromad
                            </span>
                          </div>
                          <h5 className="text-sm sm:text-base font-bold text-white font-['Unbounded',sans-serif] group-hover:text-emerald-400 transition whitespace-nowrap">
                            Men Investorman
                          </h5>
                          <p className="text-xs text-[#9ca3af] mt-1 font-sans leading-relaxed">
                            Umumiy AI savdo balansiga pul kiritib forex savdolarida ishtirok etishni hohlayman — minimal 100 000 UZS
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="h-5 w-5 text-emerald-400 group-hover:translate-x-1 transition shrink-0 ml-1" />
                    </button>

                    {/* Option B: Trader */}
                    <button
                      type="button"
                      onClick={() => handleNextFromGoal('TRADER')}
                      className="group relative rounded-2xl border-2 border-white/10 bg-[#0d0f15] p-4 sm:p-5 text-left transition hover:border-[#ff2a44] hover:bg-[#141722] hover:shadow-[0_10px_30px_rgba(255,42,68,0.2)] cursor-pointer flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3.5 sm:gap-4 flex-1 min-w-0 pr-2">
                        <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-2xl bg-[#ff2a44]/15 text-[#ff2a44] border border-[#ff2a44]/30 group-hover:scale-105 transition shrink-0">
                          <Zap className="h-5 w-5 sm:h-6 sm:w-6" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="whitespace-nowrap shrink-0 rounded-full bg-gradient-to-r from-amber-500/20 to-[#ff2a44]/20 border border-amber-400/40 px-2.5 py-0.5 text-[9px] font-mono font-bold uppercase text-amber-300 flex items-center gap-1">
                              <span>👑 VIP 100 000 UZS</span>
                              <span className="line-through text-rose-400 opacity-75 font-mono ml-0.5">900k</span>
                            </span>
                          </div>
                          <h5 className="text-sm sm:text-base font-bold text-white font-['Unbounded',sans-serif] group-hover:text-amber-300 transition whitespace-nowrap flex items-center gap-1.5">
                            <span>Men Treyderman</span>
                            <span className="text-xs">👑</span>
                          </h5>
                          <p className="text-xs text-[#9ca3af] mt-1 font-sans leading-relaxed">
                            AI signallarida foydalanmoqchiman / sohani 0 dan o‘rganmoqchiman
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="h-5 w-5 text-[#ff2a44] group-hover:translate-x-1 transition shrink-0 ml-1" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2: INVESTOR BRANCH */}
              {step === 2 && roleGoal === 'INVESTOR' && (
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-mono font-bold uppercase tracking-wider text-[#9ca3af] block mb-2">
                      Qancha sarmoya kiritmoqchisiz? (UZS)
                    </label>

                    {/* Quick Preset Chips in UZS */}
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mb-3">
                      {[
                        { amt: 100000, label: "100 ming" },
                        { amt: 500000, label: "500 ming" },
                        { amt: 1000000, label: "1 mln" },
                        { amt: 3000000, label: "3 mln" },
                        { amt: 5000000, label: "5 mln" },
                        { amt: 10000000, label: "10 mln" },
                      ].map(({ amt, label }) => (
                        <button
                          key={amt}
                          type="button"
                          onClick={() => setInvestmentAmountUzs(amt)}
                          className={`py-2 px-2 rounded-xl text-xs font-mono font-bold transition cursor-pointer border ${
                            investmentAmountUzs === amt
                              ? 'border-[#ff2a44] bg-[#ff2a44]/20 text-[#ff596f] shadow-sm shadow-[#ff2a44]/20'
                              : 'border-white/10 bg-[#0d0f15] text-[#9ca3af] hover:border-white/20 hover:text-white'
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>

                    {/* Custom Input in UZS */}
                    <div className="relative">
                      <input
                        type="number"
                        min="100000"
                        step="50000"
                        value={investmentAmountUzs}
                        onChange={(e) => setInvestmentAmountUzs(Math.max(0, Number(e.target.value) || 0))}
                        className="w-full rounded-2xl border border-white/15 bg-[#0d0f15] py-3.5 pl-4 pr-16 text-base font-bold text-white font-mono focus:border-[#ff2a44] focus:outline-none focus:ring-1 focus:ring-[#ff2a44]"
                        placeholder="1 000 000"
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-mono font-bold text-[#ff2a44]">
                        UZS
                      </span>
                    </div>
                  </div>

                  {/* RISK SELECTION */}
                  <div>
                    <label className="text-xs font-mono font-bold uppercase tracking-wider text-[#9ca3af] block mb-2">
                      Risk darajasini tanlang:
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { key: 'LOW', label: 'Past risk', icon: '🛡️', color: 'border-emerald-500/50 text-emerald-400 bg-emerald-500/15' },
                        { key: 'MEDIUM', label: "O'rta risk", icon: '⚖️', color: 'border-amber-500/50 text-amber-400 bg-amber-500/15' },
                        { key: 'HIGH', label: 'Yuqori risk', icon: '⚡', color: 'border-[#ff2a44] text-[#ff596f] bg-[#ff2a44]/20' },
                      ].map((r) => {
                        const active = riskLevel === r.key;
                        return (
                          <button
                            key={r.key}
                            type="button"
                            onClick={() => setRiskLevel(r.key as any)}
                            className={`p-3 rounded-2xl border-2 text-center transition cursor-pointer flex flex-col items-center justify-center gap-1 ${
                              active
                                ? `${r.color} shadow-lg ring-1 ring-white/20`
                                : 'border-white/10 bg-[#0d0f15] text-[#9ca3af] hover:border-white/20 hover:text-white'
                            }`}
                          >
                            <span className="text-base">{r.icon}</span>
                            <span className="text-xs font-bold font-sans">{r.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Summary Box */}
                  <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 space-y-2.5">
                    <div className="flex items-center justify-between text-xs text-[#9ca3af]">
                      <span>AQSH Dollari ekvivalenti:</span>
                      <span className="text-white font-bold font-mono">~${approxUsdAmount} USD</span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs text-[#9ca3af] gap-1">
                      <span>Kutilayotgan kunlik ulush:</span>
                      <strong className="text-sm font-bold font-mono text-emerald-400">
                        {minDailyUzs.toLocaleString('uz-UZ')} UZS dan {maxDailyUzs.toLocaleString('uz-UZ')} UZS gacha
                      </strong>
                    </div>
                    <p className="text-[11px] leading-relaxed text-[#9ca3af] border-t border-emerald-500/20 pt-2 font-sans">
                      Savdo natijalari va riskga bog’lanadi (saytdagi RISK REWARD ofertasi bilan to’liq tanishing)
                    </p>
                    <div className="flex items-center justify-between text-xs text-[#9ca3af] border-t border-emerald-500/20 pt-2">
                      <span>Pul yechish:</span>
                      <span className="text-white font-bold">Har juma kuni kartangizga</span>
                    </div>
                  </div>

                  {/* Buttons */}
                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#9ca3af] hover:text-white transition cursor-pointer"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span>Ortga</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        if (isAuthenticated) handleSaveAuthOnboarding();
                        else setStep(3);
                      }}
                      className="rounded-2xl bg-gradient-to-r from-[#ff2a44] to-[#d60029] hover:from-[#ff4158] hover:to-[#ff2a44] py-3 px-6 text-xs font-bold text-white shadow-lg shadow-[#ff2a44]/30 transition cursor-pointer flex items-center gap-2 font-sans"
                    >
                      <span>Sarmoya Kiritishga O'tish</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2: TRADER BRANCH */}
              {step === 2 && roleGoal === 'TRADER' && (
                <div className="space-y-4">
                  <div className="rounded-2xl border-2 border-[#ff2a44] bg-[#141722] p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-amber-300 uppercase flex items-center gap-1">
                        <span>👑 VIP Maxsus Chegirma</span>
                      </span>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-mono line-through text-rose-500 font-bold">900 000</span>
                        <span className="rounded-full bg-[#ff2a44]/20 border border-[#ff2a44]/30 px-3 py-1 text-xs font-mono font-bold text-white">
                          100 000 UZS / 10 kun
                        </span>
                      </div>
                    </div>

                    <h5 className="text-base font-bold text-white font-['Unbounded',sans-serif] flex items-center gap-2">
                      <span>VIP Signallar & Video Darsliklar</span>
                      <span>👑</span>
                    </h5>
                    <p className="text-xs text-emerald-400 font-sans">
                      Platformani sinab ko‘rishingiz uchun VIP narxi 900 000 UZS o‘rniga maxsus 100 000 UZS!
                    </p>

                    <ul className="space-y-2 text-xs text-[#d1d5db]">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-[#ff2a44] shrink-0" />
                        <span>XAUUSD va Forex bo'yicha kunlik aniq signallar</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-[#ff2a44] shrink-0" />
                        <span>Professional video darsliklar va texnik tahlil</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-[#ff2a44] shrink-0" />
                        <span>Shaxsiy kabinet va savdo statistikasi</span>
                      </li>
                    </ul>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#9ca3af] hover:text-white transition cursor-pointer"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span>Ortga</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        if (isAuthenticated) handleSaveAuthOnboarding();
                        else setStep(3);
                      }}
                      className="rounded-2xl bg-gradient-to-r from-[#ff2a44] to-[#d60029] hover:from-[#ff4158] hover:to-[#ff2a44] py-3 px-6 text-xs font-bold text-white shadow-lg shadow-[#ff2a44]/30 transition cursor-pointer flex items-center gap-2 font-sans"
                    >
                      <span>Obunani Faollashtirish</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: FAST REGISTER */}
              {step === 3 && (
                <div className="space-y-4">
                  {error && (
                    <div className="flex items-center gap-2.5 rounded-2xl bg-rose-500/15 border border-rose-500/30 p-3.5 text-xs text-rose-300">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  {/* Telegram 1-Tap Auth */}
                  <div className="p-3.5 rounded-2xl bg-[#0c1017] border border-[#24A1DE]/30 shadow-[0_4px_20px_rgba(36,161,222,0.12)]">
                    <div className="flex items-center justify-between mb-2.5">
                      <div className="flex items-center gap-2">
                        <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#24A1DE]/20 text-[#24A1DE]">
                          <Send className="h-3.5 w-3.5 -rotate-45" />
                        </div>
                        <span className="text-xs font-bold text-white font-sans">
                          Telegram orqali 1-bosishda ulanish
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-[#24A1DE] px-2 py-0.5 rounded-full bg-[#24A1DE]/15 font-bold">
                        Tezkor / Parolsiz
                      </span>
                    </div>
                    <TelegramLoginWidget onAuth={handleTelegramAuthOnboarding} />

                    <div className="relative my-3">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-white/10" />
                      </div>
                      <div className="relative flex justify-center text-[10px] uppercase font-mono font-bold text-[#6b7280]">
                        <span className="bg-[#0c1017] px-3">yoki hisob yaratish</span>
                      </div>
                    </div>
                  </div>

                  <form onSubmit={handleSubmitRegistration} className="space-y-3">
                    <div>
                      <label className="text-xs font-mono font-bold uppercase text-[#9ca3af] block mb-1">
                        Ism va Familiya
                      </label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#9ca3af]" />
                        <input
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className="w-full rounded-xl border border-white/10 bg-[#0d0f15] py-2.5 pl-10 pr-3 text-xs text-white focus:border-[#ff2a44] focus:outline-none"
                          placeholder="Sardorbek Rahimov"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-mono font-bold uppercase text-[#9ca3af] block mb-1">
                        Telefon Raqami
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#9ca3af]" />
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(formatUzbekPhone(e.target.value))}
                          className="w-full rounded-xl border border-white/10 bg-[#0d0f15] py-2.5 pl-10 pr-3 text-xs text-white font-mono focus:border-[#ff2a44] focus:outline-none"
                          placeholder="+998 90 123 45 67"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-mono font-bold uppercase text-[#9ca3af] block mb-1">
                        Parol
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#9ca3af]" />
                        <input
                          type="password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="w-full rounded-xl border border-white/10 bg-[#0d0f15] py-2.5 pl-10 pr-3 text-xs text-white focus:border-[#ff2a44] focus:outline-none"
                          placeholder="Kamida 6 ta belgi"
                          required
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#9ca3af] hover:text-white transition cursor-pointer"
                      >
                        <ArrowLeft className="h-4 w-4" />
                        <span>Ortga</span>
                      </button>

                      <button
                        type="submit"
                        disabled={loading}
                        className="rounded-2xl bg-gradient-to-r from-[#ff2a44] to-[#d60029] hover:from-[#ff4158] hover:to-[#ff2a44] py-3 px-6 text-xs font-bold text-white shadow-lg shadow-[#ff2a44]/30 transition cursor-pointer flex items-center gap-2 font-sans disabled:opacity-50"
                      >
                        {loading ? (
                          <span>Ochilmoqda...</span>
                        ) : (
                          <>
                            <span>Davom Etish</span>
                            <ArrowRight className="h-4 w-4" />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </>
          )}

        </div>

      </div>
    </div>
  );
};
