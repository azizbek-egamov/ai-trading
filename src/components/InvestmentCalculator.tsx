import React, { useState } from 'react';
import { DollarSign, TrendingUp, Sparkles, Shield, ArrowRight, PieChart } from 'lucide-react';

interface InvestmentCalculatorProps {
  onOpenDeposit: () => void;
}

export const InvestmentCalculator: React.FC<InvestmentCalculatorProps> = ({ onOpenDeposit }) => {
  const [amount, setAmount] = useState<number>(300);
  const [months, setMonths] = useState<number>(3);

  // O'rtacha oylik daromad darajasi: ~18% brutto (Gross profit)
  const monthlyGrossRate = 0.18;
  const grossProfitPerMonth = amount * monthlyGrossRate;
  const totalGrossProfit = grossProfitPerMonth * months;
  
  // 50/50 daromad taqsimoti
  const investorProfit = totalGrossProfit * 0.5;
  const xfFundFee = totalGrossProfit * 0.5;
  const totalFinalPayout = amount + investorProfit;

  return (
    <div className="rounded-3xl border border-emerald-200/80 bg-gradient-to-br from-white via-emerald-50/20 to-teal-50/30 p-6 sm:p-8 shadow-xl relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-emerald-400/15 blur-3xl" />
      <div className="pointer-events-none absolute -left-16 -bottom-16 h-56 w-56 rounded-full bg-teal-400/15 blur-3xl" />

      <div className="relative">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/60 pb-4 mb-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-sm">
              <PieChart className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-black text-slate-900 tracking-tight">
                Daromad Kalkulyatori (50/50 Shaffof Model)
              </h3>
              <p className="text-xs text-slate-600">
                Pulingizni XF Master Fund boshqaruviga berganingizda kutiladigan sof o‘sish
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100/80 px-3 py-1 text-xs font-black text-emerald-800">
            <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
            O‘rtacha ~18% oylik savdo
          </span>
        </div>

        {/* Sliders Grid */}
        <div className="grid gap-6 md:grid-cols-2 mb-8">
          {/* Sarmoya miqdori slider */}
          <div className="space-y-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Sarmoya miqdori ($):
              </span>
              <span className="text-2xl font-black font-mono text-emerald-700">
                ${amount.toLocaleString()}
              </span>
            </div>
            <input
              type="range"
              min={50}
              max={5000}
              step={50}
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
            />
            <div className="flex justify-between text-[11px] font-bold text-slate-600">
              <span>Min: $50</span>
              <span>$1 000</span>
              <span>Max: $5 000</span>
            </div>
          </div>

          {/* Muddat slider */}
          <div className="space-y-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Kutilayotgan davr:
              </span>
              <span className="text-2xl font-black font-mono text-teal-700">
                {months} oy
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={12}
              step={1}
              value={months}
              onChange={(e) => setMonths(Number(e.target.value))}
              className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-teal-600"
            />
            <div className="flex justify-between text-[11px] font-bold text-slate-600">
              <span>1 oy</span>
              <span>6 oy</span>
              <span>12 oy (1 yil)</span>
            </div>
          </div>
        </div>

        {/* Calculation Result Cards */}
        <div className="grid gap-4 sm:grid-cols-3 mb-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
            <span className="block text-[11px] font-black uppercase text-slate-600 mb-1">
              Boshlang‘ich depozitingiz:
            </span>
            <div className="text-xl sm:text-2xl font-black font-mono text-slate-900">
              ${amount.toLocaleString()}
            </div>
            <span className="text-[10px] text-slate-600 block mt-1">100% o‘z kapitalingiz</span>
          </div>

          <div className="rounded-2xl border-2 border-emerald-500/60 bg-emerald-500/10 p-4 shadow-xs">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[11px] font-black uppercase text-emerald-900">
                Sizning Sof Foydangiz (50%):
              </span>
              <span className="rounded-md bg-emerald-700 px-1.5 py-0.5 text-[10px] font-black text-white">
                Sizniki
              </span>
            </div>
            <div className="text-xl sm:text-2xl font-black font-mono text-emerald-800">
              +${investorProfit.toFixed(1)}
            </div>
            <span className="text-[10px] text-emerald-700 font-bold block mt-1">
              +{((investorProfit / amount) * 100).toFixed(1)}% sof o‘sish
            </span>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[11px] font-black uppercase text-slate-600">
                XF Boshqaruv Ulushi (50%):
              </span>
              <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-black text-slate-600">
                XF Ulushi
              </span>
            </div>
            <div className="text-xl sm:text-2xl font-black font-mono text-slate-700">
              ${xfFundFee.toFixed(1)}
            </div>
            <span className="text-[10px] text-slate-600 block mt-1">
              Faqat foyda bo‘lgandagina olinadi
            </span>
          </div>
        </div>

        {/* Grand Total & CTA */}
        <div className="rounded-2xl border border-emerald-300 bg-white p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
          <div className="space-y-1 text-center sm:text-left">
            <span className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
              {months} oy yakunidagi jami balansingiz:
            </span>
            <div className="flex items-baseline justify-center sm:justify-start gap-2">
              <span className="text-3xl font-black font-mono text-slate-900">
                ${totalFinalPayout.toFixed(1)}
              </span>
              <span className="text-xs font-black text-emerald-600">
                (Asosiy pul + Sof foyda)
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenDeposit}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 px-6 py-3.5 text-sm font-black text-white hover:from-emerald-500 hover:to-teal-600 transition shadow-md shadow-emerald-600/20 cursor-pointer"
          >
            <DollarSign className="h-4 w-4" />
            <span>P2P Karta Orqali Depozit Qilish</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Guarantee footer note */}
        <div className="mt-4 flex items-center justify-center sm:justify-start gap-2 text-xs text-slate-600">
          <Shield className="h-4 w-4 text-emerald-600 shrink-0" />
          <span>
            Zarar bo‘lganda boshqaruv komissiyasi 0%. Siz faqat sof ishlangan foydaning 50% ulushini bo‘lishasiz.
          </span>
        </div>
      </div>
    </div>
  );
};
