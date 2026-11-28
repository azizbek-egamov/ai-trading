import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { formatUzbekPhone, cleanUzbekPhone, isValidUzbekPhone } from '../utils/phone';
import {
  X,
  TrendingUp,
  Zap,
  ShieldCheck,
  Award,
  ArrowRight,
  ArrowLeft,
  PieChart,
  User,
  Phone,
  Lock,
  Sparkles,
  CheckCircle2,
  FileText,
  AlertCircle
} from 'lucide-react';

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onFinishInvestor?: (plannedAmount: number, strategy: string) => void;
  onFinishTrader?: () => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({
  isOpen,
  onClose,
  onFinishInvestor,
  onFinishTrader,
}) => {
  const { user, isAuthenticated, register, saveOnboarding } = useAuth();

  // Wizard state: 1 = Goal, 2 = Strategy/Preferences, 3 = Confirmation & Launch
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [roleGoal, setRoleGoal] = useState<'INVESTOR' | 'TRADER'>('INVESTOR');

  // Investor branch state
  const [investorStrategy, setInvestorStrategy] = useState<'MULTI' | 'SINGLE' | 'MASTER'>('MULTI');
  const [investmentAmount, setInvestmentAmount] = useState<number>(500);
  const [riskTolerance, setRiskTolerance] = useState<'CONSERVATIVE' | 'BALANCED' | 'AGGRESSIVE'>('BALANCED');

  // Trader branch state
  const [experienceLevel, setExperienceLevel] = useState<'BEGINNER' | 'INTERMEDIATE' | 'PRO'>('INTERMEDIATE');
  const [targetCapital, setTargetCapital] = useState<number>(10000);
  const [preferredPair, setPreferredPair] = useState<string>('EURUSD & XAUUSD (Oltin)');

  // Form registration state (used if not already authenticated)
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('+998 ');
  const [password, setPassword] = useState('');
  const [refCode, setRefCode] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [completedSuccess, setCompletedSuccess] = useState(false);

  if (!isOpen) return null;

  const isMandatory = isAuthenticated && user && !user.is_onboarded;

  // Investment simulation metrics
  const estimatedMonthlyRoi = 0.148; // ~14.8%
  const estimatedProfitUsd = Math.round(investmentAmount * estimatedMonthlyRoi);
  const estimatedAnnualProfitUsd = Math.round(investmentAmount * estimatedMonthlyRoi * 12);

  const handleNextFromGoal = (goal: 'INVESTOR' | 'TRADER') => {
    setRoleGoal(goal);
    setStep(2);
  };

  // 1. Authenticated User: Submit Onboarding to Backend
  const handleSaveAuthOnboarding = async () => {
    setLoading(true);
    setError(null);
    try {
      const answers = {
        role_goal: roleGoal,
        strategy: roleGoal === 'INVESTOR' ? investorStrategy : 'PROP_TRADER',
        planned_amount_usd: roleGoal === 'INVESTOR' ? investmentAmount : targetCapital,
        risk_tolerance: riskTolerance,
        experience_level: roleGoal === 'TRADER' ? experienceLevel : 'INVESTOR',
        preferred_pair: preferredPair,
        target_capital_usd: targetCapital,
        completed_at_ip: window.location.hostname,
        user_agent: navigator.userAgent,
      };

      const res = await saveOnboarding({
        goal: roleGoal,
        investment_plan_usd: roleGoal === 'INVESTOR' ? investmentAmount : targetCapital,
        investment_strategy: roleGoal === 'INVESTOR' ? investorStrategy : 'PROP_TRADER',
        risk_tolerance: riskTolerance,
        experience_level: roleGoal === 'TRADER' ? experienceLevel : 'INVESTOR',
        answers,
      });

      if (!res.success) {
        setError(res.error || "Kvest ma'lumotlarini saqlashda xatolik.");
        return;
      }

      setCompletedSuccess(true);
      setTimeout(() => {
        onClose();
        if (roleGoal === 'INVESTOR' && onFinishInvestor) {
          onFinishInvestor(investmentAmount, investorStrategy);
        } else if (onFinishTrader) {
          onFinishTrader();
        }
      }, 1500);
    } catch (err: any) {
      setError(err?.response?.data?.error || "Kvest saqlashda kutilmagan xatolik yuz berdi.");
    } finally {
      setLoading(false);
    }
  };

  // 2. Unauthenticated User: Register & Submit Onboarding to Backend
  const handleSubmitRegistration = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!fullName.trim()) {
      setError("Iltimos, to‘liq ismingizni kiriting.");
      return;
    }
    if (!isValidUzbekPhone(phone)) {
      setError("Iltimos, to‘g‘ri O‘zbekiston telefon raqamini kiriting (+998 XX XXX XX XX).");
      return;
    }
    if (password.length < 6) {
      setError("Parol kamida 6 ta belgidan iborat bo‘lishi lozim.");
      return;
    }

    setLoading(true);
    try {
      const cleanPhone = cleanUzbekPhone(phone);
      const onboardingData = {
        goal: roleGoal,
        investment_plan_usd: roleGoal === 'INVESTOR' ? investmentAmount : targetCapital,
        investment_strategy: roleGoal === 'INVESTOR' ? investorStrategy : 'PROP_TRADER',
        risk_tolerance: riskTolerance,
        experience_level: roleGoal === 'TRADER' ? experienceLevel : 'INVESTOR',
        answers: {
          role_goal: roleGoal,
          strategy: roleGoal === 'INVESTOR' ? investorStrategy : 'PROP_TRADER',
          planned_amount_usd: roleGoal === 'INVESTOR' ? investmentAmount : targetCapital,
          risk_tolerance: riskTolerance,
          experience_level: roleGoal === 'TRADER' ? experienceLevel : 'INVESTOR',
          preferred_pair: preferredPair,
        }
      };

      const res = await register(fullName.trim(), cleanPhone, password, refCode || undefined, onboardingData);
      if (!res.success) {
        setError(res.error || "Ro‘yxatdan o‘tishda xatolik yuz berdi.");
        return;
      }

      setCompletedSuccess(true);
      setTimeout(() => {
        onClose();
        if (roleGoal === 'INVESTOR' && onFinishInvestor) {
          onFinishInvestor(investmentAmount, investorStrategy);
        } else if (onFinishTrader) {
          onFinishTrader();
        }
      }, 1500);
    } catch (err: any) {
      setError(err.response?.data?.error || err.response?.data?.phone?.[0] || "Ro‘yxatdan o‘tishda xatolik yuz berdi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-2xl rounded-3xl border border-slate-200 bg-white shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">

        {/* Modal Header */}
        <div className="relative flex items-center justify-between border-b border-slate-200 px-6 py-4 bg-slate-50 shrink-0">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200">
              <Sparkles className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-base sm:text-lg font-black text-slate-900">
                {step === 1 && "Xorazm Forex Investitsiya Kvesti"}
                {step === 2 && (roleGoal === 'INVESTOR' ? "Sarmoya Strategiyangiz & Xatarlar" : "Treyderlik Tajribasi & Prop Shartlari")}
                {step === 3 && (isAuthenticated ? "Profilni Tasdiqlash & Kelishuv" : "Shaxsiy Hisobni Faollashtirish")}
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                Bosqich {step} / 3 — 30 soniyalik shaxsiy investor/treyder profili
              </p>
            </div>
          </div>
          {!isMandatory && (
            <button
              onClick={onClose}
              className="rounded-full p-2 text-slate-400 hover:bg-slate-200 hover:text-slate-700 transition cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Mandatory Notification banner if logged in without completing quest */}
        {isMandatory && (
          <div className="bg-amber-50 border-b border-amber-200 px-6 py-2.5 flex items-center gap-2 text-xs text-amber-900 font-semibold shrink-0">
            <AlertCircle className="h-4 w-4 text-amber-600 shrink-0" />
            <span>Platformadan to‘liq foydalanish va investor kelishuvi uchun kvestni yakunlashingiz so‘raladi (+50 XP ball).</span>
          </div>
        )}

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6 overflow-y-auto flex-1">

          {/* Success Splash */}
          {completedSuccess ? (
            <div className="py-12 text-center space-y-4">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-emerald-100 text-emerald-700 border border-emerald-200 shadow-sm animate-bounce">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h4 className="text-2xl font-black text-slate-900">
                Kvest Muvaffaqiyatli Yakunlandi!
              </h4>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Sizning investitsiya profillaringiz saqlandi va hisobingizga <strong>+50 XP ball</strong> qo‘shildi. Boshqaruv kabinetiga yo‘naltirilmoqdasiz...
              </p>
            </div>
          ) : (
            <>
              {/* ================= STEP 1: GOAL SELECTION ================= */}
              {step === 1 && (
                <div className="space-y-6">
                  <div className="text-center max-w-md mx-auto space-y-2">
                    <span className="text-xs font-black uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                      1-Bosqich: Asosiy Maqsad
                    </span>
                    <h4 className="text-xl sm:text-2xl font-black text-slate-900 pt-1">
                      Siz platformamizdan qanday maqsadda foydalanmoqchisiz?
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600">
                      Tanlovingiz kelgusidagi shartnoma va profil sozlamalariga asos bo‘ladi.
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 pt-2">
                    {/* Option A: Investor */}
                    <button
                      type="button"
                      onClick={() => handleNextFromGoal('INVESTOR')}
                      className={`group relative rounded-2xl border-2 p-6 text-left transition hover:border-emerald-500 hover:bg-emerald-50/30 hover:shadow-md cursor-pointer ${
                        roleGoal === 'INVESTOR' ? 'border-emerald-600 bg-emerald-50/50' : 'border-slate-200 bg-slate-50'
                      }`}
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 border border-emerald-200 mb-4 group-hover:scale-105 transition">
                        <TrendingUp className="h-6 w-6" />
                      </div>
                      <span className="inline-block rounded-full bg-emerald-100 border border-emerald-200 px-2.5 py-0.5 text-[10px] font-black uppercase text-emerald-800 mb-2">
                        Passiv Daromad
                      </span>
                      <h5 className="text-lg font-black text-slate-900 group-hover:text-emerald-800 transition">
                        Men Investorsman
                      </h5>
                      <p className="text-xs text-slate-600 leading-relaxed mt-1">
                        Menda erkin mablag‘ bor. Sertifikatlangan treyderlarga investitsiya qilib, 50/50 taqsimotda barqaror passiv daromad olmoqchiman.
                      </p>
                      <div className="mt-4 flex items-center gap-1 text-xs font-black text-emerald-700">
                        <span>Reja tanlash</span>
                        <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition" />
                      </div>
                    </button>

                    {/* Option B: Trader */}
                    <button
                      type="button"
                      onClick={() => handleNextFromGoal('TRADER')}
                      className={`group relative rounded-2xl border-2 p-6 text-left transition hover:border-amber-500 hover:bg-amber-50/30 hover:shadow-md cursor-pointer ${
                        roleGoal === 'TRADER' ? 'border-amber-500 bg-amber-50/50' : 'border-slate-200 bg-slate-50'
                      }`}
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-800 border border-amber-200 mb-4 group-hover:scale-105 transition">
                        <Zap className="h-6 w-6" />
                      </div>
                      <span className="inline-block rounded-full bg-amber-100 border border-amber-200 px-2.5 py-0.5 text-[10px] font-black uppercase text-amber-800 mb-2">
                        Kapital Boshqaruvi
                      </span>
                      <h5 className="text-lg font-black text-slate-900 group-hover:text-amber-800 transition">
                        Men Treyderman
                      </h5>
                      <p className="text-xs text-slate-600 leading-relaxed mt-1">
                        Men bozorlarda savdo qila olaman. O‘z pulimni xavfga qo‘ymasdan, 100 000 so‘mga imtihon topshirib $10 000 kapitalni boshqarmoqchiman.
                      </p>
                      <div className="mt-4 flex items-center gap-1 text-xs font-black text-amber-800">
                        <span>Prop shartlari</span>
                        <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition" />
                      </div>
                    </button>
                  </div>
                </div>
              )}

              {/* ================= STEP 2: INVESTOR BRANCH ================= */}
              {step === 2 && roleGoal === 'INVESTOR' && (
                <div className="space-y-6">
                  {/* Strategy Cards */}
                  <div className="space-y-3">
                    <label className="text-xs font-black uppercase tracking-wider text-slate-700 block">
                      1. Mablag‘ingizni qanday taqsimlashni ma'qul ko‘rasiz?
                    </label>
                    <div className="grid gap-3 sm:grid-cols-3">
                      <div
                        onClick={() => setInvestorStrategy('MULTI')}
                        className={`cursor-pointer rounded-2xl border-2 p-4 transition ${
                          investorStrategy === 'MULTI'
                            ? 'border-emerald-600 bg-emerald-50/70 shadow-xs'
                            : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <PieChart className="h-5 w-5 text-emerald-700" />
                          <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[9px] font-black text-emerald-800 uppercase">
                            Tavsiya
                          </span>
                        </div>
                        <strong className="block text-sm font-black text-slate-900">Multi-Taqsimot</strong>
                        <span className="text-[11px] text-slate-600 leading-tight block mt-1">
                          Riskni kamaytirish maqsadida pulni bir nechta mustaqil treyderlarga bo‘lish.
                        </span>
                      </div>

                      <div
                        onClick={() => setInvestorStrategy('SINGLE')}
                        className={`cursor-pointer rounded-2xl border-2 p-4 transition ${
                          investorStrategy === 'SINGLE'
                            ? 'border-emerald-600 bg-emerald-50/70 shadow-xs'
                            : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <Award className="h-5 w-5 text-cyan-700" />
                        </div>
                        <strong className="block text-sm font-black text-slate-900">Yagona Top Treyder</strong>
                        <span className="text-[11px] text-slate-600 leading-tight block mt-1">
                          Platformada eng yuqori natija va kam drawdown ko‘rsatgan 1 ta treyder tanlovi.
                        </span>
                      </div>

                      <div
                        onClick={() => setInvestorStrategy('MASTER')}
                        className={`cursor-pointer rounded-2xl border-2 p-4 transition ${
                          investorStrategy === 'MASTER'
                            ? 'border-emerald-600 bg-emerald-50/70 shadow-xs'
                            : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <ShieldCheck className="h-5 w-5 text-amber-700" />
                        </div>
                        <strong className="block text-sm font-black text-slate-900">XF Master Fond</strong>
                        <span className="text-[11px] text-slate-600 leading-tight block mt-1">
                          Xorazm Forex bosh g‘aznasi orqali konservativ va kafolatlangan savdo.
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Risk Tolerance */}
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-wider text-slate-700 block">
                      2. Xatarlarga (Risk) bo‘lgan munosabatingiz:
                    </label>
                    <div className="grid grid-cols-3 gap-2.5">
                      {[
                        { id: 'CONSERVATIVE', label: 'Konservativ', desc: 'Minimal risk, 8-12%/oy' },
                        { id: 'BALANCED', label: 'Muvozanatli', desc: 'O‘rtacha risk, 14-20%/oy' },
                        { id: 'AGGRESSIVE', label: 'Agressiv', desc: 'Yuqori daromad, 25%+/oy' },
                      ].map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setRiskTolerance(item.id as any)}
                          className={`p-3 rounded-xl border text-left transition cursor-pointer ${
                            riskTolerance === item.id
                              ? 'border-emerald-600 bg-emerald-50 text-slate-900 font-bold'
                              : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                          }`}
                        >
                          <span className="block text-xs font-black">{item.label}</span>
                          <span className="block text-[10px] text-slate-500 mt-0.5">{item.desc}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Interactive Investment Slider */}
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black uppercase text-slate-700">
                        3. Rejalashtirilgan Boshlang‘ich Sarmoya:
                      </span>
                      <span className="text-2xl font-black font-mono text-emerald-700">
                        ${investmentAmount.toLocaleString()}
                      </span>
                    </div>

                    <input
                      type="range"
                      min="50"
                      max="10000"
                      step="50"
                      value={investmentAmount}
                      onChange={(e) => setInvestmentAmount(Number(e.target.value))}
                      className="w-full accent-emerald-600 cursor-pointer h-2 bg-slate-200 rounded-lg"
                    />

                    <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                      <span>$50</span>
                      <span>$1,000</span>
                      <span>$5,000</span>
                      <span>$10,000</span>
                    </div>

                    {/* Return Preview Box */}
                    <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-200">
                      <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3">
                        <span className="block text-[10px] font-bold uppercase text-emerald-800">
                          Kutilayotgan Oylik Daromad:
                        </span>
                        <strong className="text-xl font-black font-mono text-emerald-700">
                          +${estimatedProfitUsd} / oy
                        </strong>
                        <span className="text-[10px] text-slate-600 block mt-0.5">
                          ~14.8% o‘rtacha sof investor ulushi
                        </span>
                      </div>

                      <div className="rounded-xl bg-white border border-slate-200 p-3 shadow-xs">
                        <span className="block text-[10px] font-bold uppercase text-slate-600">
                          1 Yillik Prognoz:
                        </span>
                        <strong className="text-xl font-black font-mono text-slate-900">
                          +${estimatedAnnualProfitUsd}
                        </strong>
                        <span className="text-[10px] text-slate-500 block mt-0.5">
                          Asosiy sarmoyadan tashqari sof
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-slate-900 transition cursor-pointer"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span>Ortga</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 px-6 py-3 text-sm font-black text-white hover:from-emerald-500 hover:to-teal-600 transition shadow-md cursor-pointer"
                    >
                      <span>Profilni Saqlash & Yakunlash</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* ================= STEP 2: TRADER BRANCH ================= */}
              {step === 2 && roleGoal === 'TRADER' && (
                <div className="space-y-6">
                  {/* Prop Highlight Banner */}
                  <div className="rounded-3xl border-2 border-amber-300 bg-amber-50/50 p-6 space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="rounded-xl bg-amber-100 border border-amber-300 p-2 text-amber-800">
                        <Zap className="h-6 w-6" />
                      </span>
                      <div>
                        <span className="text-[10px] font-black uppercase tracking-wider text-amber-800 block">
                          Xorazm Forex Prop Dasturi
                        </span>
                        <h4 className="text-xl font-black text-slate-900">
                          100 000 so‘m to‘lang va $10 000 lik Hisob oling!
                        </h4>
                      </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-3 pt-2">
                      <div className="rounded-xl bg-white border border-amber-200 p-3 text-center shadow-xs">
                        <span className="text-[10px] text-slate-500 uppercase font-bold block">Target</span>
                        <strong className="text-base font-black text-emerald-700">9% ($900)</strong>
                      </div>
                      <div className="rounded-xl bg-white border border-amber-200 p-3 text-center shadow-xs">
                        <span className="text-[10px] text-slate-500 uppercase font-bold block">Maksimal Drawdown</span>
                        <strong className="text-base font-black text-rose-600">4% ($400)</strong>
                      </div>
                      <div className="rounded-xl bg-white border border-amber-200 p-3 text-center shadow-xs">
                        <span className="text-[10px] text-slate-500 uppercase font-bold block">Treyder Ulushi</span>
                        <strong className="text-base font-black text-amber-800">25% Naqd</strong>
                      </div>
                    </div>
                  </div>

                  {/* Trader Experience selection */}
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-wider text-slate-700 block">
                      Forex bozorlaridagi savdo tajribangiz:
                    </label>
                    <div className="grid grid-cols-3 gap-2.5">
                      {[
                        { id: 'BEGINNER', label: '1 yilgacha', desc: 'Boshlovchi treyder' },
                        { id: 'INTERMEDIATE', label: '1 - 3 yil', desc: 'Tajribali intreday' },
                        { id: 'PRO', label: '3+ yil', desc: 'Professional prop-treyder' },
                      ].map((exp) => (
                        <button
                          key={exp.id}
                          type="button"
                          onClick={() => setExperienceLevel(exp.id as any)}
                          className={`p-3 rounded-xl border text-left transition cursor-pointer ${
                            experienceLevel === exp.id
                              ? 'border-amber-500 bg-amber-50 text-slate-900 font-bold'
                              : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                          }`}
                        >
                          <span className="block text-xs font-black">{exp.label}</span>
                          <span className="block text-[10px] text-slate-500 mt-0.5">{exp.desc}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-slate-900 transition cursor-pointer"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span>Ortga</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 px-6 py-3 text-sm font-black text-slate-950 hover:from-amber-400 hover:to-amber-500 transition shadow-md cursor-pointer"
                    >
                      <span>Imtihon Arizasini Boshlash</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* ================= STEP 3: CONFIRMATION / REGISTRATION ================= */}
              {step === 3 && (
                <div className="space-y-4">
                  {/* Selected Plan Summary Card */}
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase font-black text-slate-500">Tanlangan Profil & Kvest Ma'lumotlari:</span>
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="text-xs text-emerald-700 hover:underline font-bold cursor-pointer"
                      >
                        O‘zgartirish
                      </button>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1 text-xs">
                      <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                        <span className="text-[10px] text-slate-400 block font-bold">ROL:</span>
                        <strong className="text-slate-900">{roleGoal === 'INVESTOR' ? 'INVESTOR' : 'TREYDER'}</strong>
                      </div>
                      <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                        <span className="text-[10px] text-slate-400 block font-bold">REJALASHTIRILGAN:</span>
                        <strong className="text-emerald-700 font-mono">
                          ${roleGoal === 'INVESTOR' ? investmentAmount.toLocaleString() : targetCapital.toLocaleString()}
                        </strong>
                      </div>
                      <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                        <span className="text-[10px] text-slate-400 block font-bold">STRATEGIYA / RISK:</span>
                        <strong className="text-slate-900">{roleGoal === 'INVESTOR' ? `${investorStrategy} (${riskTolerance})` : `${experienceLevel}`}</strong>
                      </div>
                    </div>
                  </div>

                  {error && (
                    <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800 font-semibold flex items-center gap-2">
                      <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
                      <span>{error}</span>
                    </div>
                  )}

                  {/* BRANCH A: USER IS ALREADY AUTHENTICATED */}
                  {isAuthenticated && user ? (
                    <div className="space-y-4 pt-2">
                      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-600 text-white font-black text-sm shrink-0">
                          {user.full_name?.slice(0, 2).toUpperCase() || 'XF'}
                        </div>
                        <div className="min-w-0 flex-1">
                          <strong className="block text-sm font-black text-slate-900">{user.full_name}</strong>
                          <span className="block text-xs font-mono text-slate-600">{user.phone}</span>
                        </div>
                        <span className="text-xs font-bold text-emerald-800 bg-emerald-100 border border-emerald-200 px-2 py-0.5 rounded-full">
                          Hisob tasdiqlangan
                        </span>
                      </div>

                      <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-[11px] text-slate-600 flex items-start gap-2">
                        <FileText className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                        <span>
                          Ushbu so‘rovnoma javoblari backend bazasida saqlanadi va kelgusida siz bilan tuziladigan elektron shartnoma hamda oferta kelishuvlari uchun yuridik asos bo‘lib xizmat qiladi.
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={handleSaveAuthOnboarding}
                        disabled={loading}
                        className="w-full rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 py-3.5 text-sm font-black text-white hover:from-emerald-500 hover:to-teal-600 transition shadow-md mt-4 disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
                      >
                        <Sparkles className="h-4 w-4" />
                        <span>{loading ? "Saqlanmoqda..." : "Kvestni Yakunlash & Shartnomaga Kirish (+50 XP) 🚀"}</span>
                      </button>

                      <div className="flex items-center justify-between pt-2">
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-slate-900 transition cursor-pointer"
                        >
                          <ArrowLeft className="h-4 w-4" />
                          <span>Ortga</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* BRANCH B: VISITOR REGISTRATION FORM */
                    <form onSubmit={handleSubmitRegistration} className="space-y-4 pt-1">
                      {/* Full Name */}
                      <div className="space-y-1">
                        <label className="text-xs font-black uppercase text-slate-700">To‘liq Ismingiz</label>
                        <div className="relative">
                          <User className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                          <input
                            type="text"
                            required
                            placeholder="Masalan: Sardorbek Vaisov"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-400 focus:border-emerald-600 focus:outline-none shadow-xs"
                          />
                        </div>
                      </div>

                      {/* Phone */}
                      <div className="space-y-1">
                        <label className="text-xs font-black uppercase text-slate-700">Telefon Raqamingiz</label>
                        <div className="relative">
                          <Phone className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                          <input
                            type="tel"
                            required
                            placeholder="+998 90 123 45 67"
                            value={phone}
                            onChange={(e) => setPhone(formatUzbekPhone(e.target.value))}
                            className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-10 pr-4 text-sm font-mono text-slate-900 placeholder-slate-400 focus:border-emerald-600 focus:outline-none shadow-xs"
                          />
                        </div>
                      </div>

                      {/* Password */}
                      <div className="space-y-1">
                        <label className="text-xs font-black uppercase text-slate-700">Parol Yarating</label>
                        <div className="relative">
                          <Lock className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                          <input
                            type="password"
                            required
                            placeholder="Kamida 6 ta belgi"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-400 focus:border-emerald-600 focus:outline-none shadow-xs"
                          />
                        </div>
                      </div>

                      {/* Submit Button */}
                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 py-3.5 text-sm font-black text-white hover:from-emerald-500 hover:to-teal-600 transition shadow-md mt-4 disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
                      >
                        <Sparkles className="h-4 w-4" />
                        <span>{loading ? "Hisob ochilmoqda..." : "Hisob Ochish & Kvestni Saqlash (+50 XP) 🚀"}</span>
                      </button>

                      <div className="flex items-center justify-between pt-2">
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-slate-900 transition cursor-pointer"
                        >
                          <ArrowLeft className="h-4 w-4" />
                          <span>Ortga</span>
                        </button>

                        <span className="text-[11px] text-slate-500">
                          Hisob ochish orqali barcha qoidalarga rozilik bildirasiz.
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
