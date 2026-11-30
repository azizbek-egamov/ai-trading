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
    <div className="ld-card !rounded-3xl !p-6 sm:!p-9 relative overflow-hidden shadow-2xl">
      {/* Decorative ambient background glows */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#3fe0ff]/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-[#3d95ff]/10 blur-3xl" />

      <div className="relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(120,180,255,0.15)] pb-5 mb-7">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#3d95ff]/20 border border-[#3d95ff]/40 text-[#3fe0ff] shadow-inner">
              <PieChart className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight font-display">
                Daromad Kalkulyatori <span className="text-[#3fe0ff]">(50/50 Model)</span>
              </h3>
              <p className="text-xs text-[#8fa2c6] font-sans mt-0.5">
                Pulingizni XF Master Fund boshqaruviga berganingizda kutiladigan sof o‘sish
              </p>
            </div>
          </div>
          <span className="ld-badge inline-flex items-center gap-1.5 font-mono text-xs">
            <Sparkles className="h-3.5 w-3.5 text-[#3fe0ff]" />
            O‘rtacha ~18% oylik savdo
          </span>
        </div>

        {/* Sliders Grid */}
        <div className="grid gap-6 md:grid-cols-2 mb-8">
          {/* Sarmoya miqdori slider */}
          <div className="space-y-3.5 rounded-2xl border border-[rgba(120,180,255,0.14)] bg-[#080e1e]/85 p-5 shadow-inner">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#8fa2c6] font-mono">
                Sarmoya miqdori ($):
              </span>
              <span className="text-2xl font-bold font-mono text-[#3fe0ff]">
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
              className="w-full h-2 bg-[#101b38] rounded-lg appearance-none cursor-pointer accent-[#3d95ff]"
            />
            <div className="flex justify-between text-[11px] font-mono text-[#5e6f92]">
              <span>Min: $50</span>
              <span>$1 000</span>
              <span>Max: $5 000</span>
            </div>
          </div>

          {/* Muddat slider */}
          <div className="space-y-3.5 rounded-2xl border border-[rgba(120,180,255,0.14)] bg-[#080e1e]/85 p-5 shadow-inner">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#8fa2c6] font-mono">
                Kutilayotgan davr:
              </span>
              <span className="text-2xl font-bold font-mono text-emerald-400">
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
              className="w-full h-2 bg-[#101b38] rounded-lg appearance-none cursor-pointer accent-emerald-400"
            />
            <div className="flex justify-between text-[11px] font-mono text-[#5e6f92]">
              <span>1 oy</span>
              <span>6 oy</span>
              <span>12 oy (1 yil)</span>
            </div>
          </div>
        </div>

        {/* Calculation Result Cards */}
        <div className="grid gap-4 sm:grid-cols-3 mb-6">
          <div className="rounded-2xl border border-[rgba(120,180,255,0.15)] bg-[#080e1e]/85 p-4 shadow-sm">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-[#8fa2c6] font-mono mb-1">
              Boshlang‘ich depozit:
            </span>
            <div className="text-xl sm:text-2xl font-bold font-mono text-white">
              ${amount.toLocaleString()}
            </div>
            <span className="text-[11px] text-[#5e6f92] font-sans block mt-1">100% o‘z kapitalingiz</span>
          </div>

          <div className="rounded-2xl border-2 border-emerald-400/40 bg-gradient-to-br from-[#0c2a26]/80 to-[#081822]/90 p-4 shadow-[0_0_25px_rgba(16,185,129,0.12)]">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 font-mono">
                Sizning Sof Foydangiz (50%):
              </span>
              <span className="rounded-md bg-emerald-500/20 border border-emerald-400/30 px-1.5 py-0.5 text-[10px] font-mono font-bold text-emerald-300">
                Sizniki
              </span>
            </div>
            <div className="text-xl sm:text-2xl font-bold font-mono text-emerald-300">
              +${investorProfit.toFixed(1)}
            </div>
            <span className="text-[11px] text-emerald-400/90 font-mono block mt-1">
              +{((investorProfit / amount) * 100).toFixed(1)}% sof o‘sish
            </span>
          </div>

          <div className="rounded-2xl border border-[rgba(120,180,255,0.15)] bg-[#080e1e]/85 p-4 shadow-sm">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#8fa2c6] font-mono">
                XF Boshqaruv Ulushi (50%):
              </span>
              <span className="rounded-md bg-[#3d95ff]/15 border border-[#3d95ff]/30 px-1.5 py-0.5 text-[10px] font-mono font-bold text-[#3fe0ff]">
                XF Ulushi
              </span>
            </div>
            <div className="text-xl sm:text-2xl font-bold font-mono text-[#8fa2c6]">
              ${xfFundFee.toFixed(1)}
            </div>
            <span className="text-[11px] text-[#5e6f92] font-sans block mt-1">
              Faqat foyda bo‘lgandagina olinadi
            </span>
          </div>
        </div>

        {/* Grand Total & CTA */}
        <div className="rounded-2xl border border-[#3d95ff]/35 bg-gradient-to-r from-[#0d1c3a]/90 via-[#0f2247]/90 to-[#0d1c3a]/90 p-5 flex flex-col sm:flex-row items-center justify-between gap-5 shadow-xl">
          <div className="space-y-1 text-center sm:text-left">
            <span className="text-xs font-bold text-[#8fa2c6] uppercase tracking-wider block font-mono">
              {months} oy yakunidagi jami balansingiz:
            </span>
            <div className="flex items-baseline justify-center sm:justify-start gap-2">
              <span className="text-3xl font-black font-mono text-white">
                ${totalFinalPayout.toFixed(1)}
              </span>
              <span className="text-xs font-bold text-emerald-400 font-mono">
                (Kapital + Sof foyda)
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenDeposit}
            className="ld-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 cursor-pointer font-sans"
          >
            <DollarSign className="h-4 w-4" />
            <span>P2P Karta Orqali Depozit Qilish</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Guarantee footer note */}
        <div className="mt-4 flex items-center justify-center sm:justify-start gap-2 text-xs text-[#8fa2c6]">
          <Shield className="h-4 w-4 text-[#3fe0ff] shrink-0" />
          <span className="font-sans">
            Zarar bo‘lganda boshqaruv komissiyasi 0%. Siz faqat sof ishlangan foydaning 50% ulushini bo‘lishasiz.
          </span>
        </div>
      </div>
    </div>
  );
};
