import React, { useState } from 'react';
import { DollarSign, TrendingUp, Sparkles, ArrowRight, PieChart, Coins } from 'lucide-react';

interface InvestmentCalculatorProps {
  onOpenDeposit: () => void;
}

export const InvestmentCalculator: React.FC<InvestmentCalculatorProps> = ({ onOpenDeposit }) => {
  const [amount, setAmount] = useState<number>(500);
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
    <div className="rounded-3xl border border-[rgba(255,42,68,0.25)] bg-[#0d0f15]/95 p-6 sm:p-9 relative overflow-hidden shadow-2xl text-white">
      {/* Decorative ambient background glows */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#ff2a44]/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl" />

      <div className="relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5 mb-7">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#ff2a44]/15 border border-[#ff2a44]/35 text-[#ff2a44] shadow-inner">
              <PieChart className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight font-['Unbounded',sans-serif]">
                Daromad Kalkulyatori <span className="text-[#ff2a44]">(50/50 Model)</span>
              </h3>
              <p className="text-xs text-[#9ca3af] font-sans mt-0.5">
                Umumiy savdo g'aznasiga sarmoya kiritganingizda kutiladigan sof daromad
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 font-mono text-xs text-emerald-400">
            <Sparkles className="h-3.5 w-3.5" />
            O‘rtacha ~18% oylik savdo
          </span>
        </div>

        {/* Sliders Grid */}
        <div className="grid gap-6 md:grid-cols-2 mb-8">
          {/* Sarmoya miqdori slider */}
          <div className="space-y-3.5 rounded-2xl border border-white/10 bg-[#090b10] p-5 shadow-inner">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#9ca3af] font-mono">
                Sarmoya miqdori ($):
              </span>
              <span className="text-2xl font-bold font-mono text-white">
                ${amount.toLocaleString()}
              </span>
            </div>
            <input
              type="range"
              min="50"
              max="10000"
              step="50"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full accent-[#ff2a44] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-[#6b7280] font-mono">
              <span>$50</span>
              <span>$5,000</span>
              <span>$10,000</span>
            </div>
          </div>

          {/* Muddat slider */}
          <div className="space-y-3.5 rounded-2xl border border-white/10 bg-[#090b10] p-5 shadow-inner">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#9ca3af] font-mono">
                Muddat (Oy):
              </span>
              <span className="text-2xl font-bold font-mono text-emerald-400">
                {months} oy
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="12"
              step="1"
              value={months}
              onChange={(e) => setMonths(Number(e.target.value))}
              className="w-full accent-emerald-500 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-[#6b7280] font-mono">
              <span>1 oy</span>
              <span>6 oy</span>
              <span>12 oy</span>
            </div>
          </div>
        </div>

        {/* Calculations Result Summary */}
        <div className="rounded-2xl border border-[rgba(255,42,68,0.2)] bg-[#090b10] p-5 mb-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            <div>
              <span className="block text-[11px] font-mono uppercase text-[#9ca3af] mb-1">
                Kiritilgan Summa:
              </span>
              <strong className="text-base sm:text-xl font-bold font-mono text-white">
                ${amount.toLocaleString()}
              </strong>
            </div>

            <div>
              <span className="block text-[11px] font-mono uppercase text-[#9ca3af] mb-1">
                Umumiy Ishlab Topilgan:
              </span>
              <strong className="text-base sm:text-xl font-bold font-mono text-white">
                +${Math.round(totalGrossProfit).toLocaleString()}
              </strong>
            </div>

            <div>
              <span className="block text-[11px] font-mono uppercase text-[#ff596f] mb-1">
                XF Komissiyasi (50%):
              </span>
              <strong className="text-base sm:text-xl font-bold font-mono text-[#ff2a44]">
                ${Math.round(xfFundFee).toLocaleString()}
              </strong>
            </div>

            <div>
              <span className="block text-[11px] font-mono uppercase text-emerald-400 mb-1">
                Sizning Sof Foydangiz (50%):
              </span>
              <strong className="text-base sm:text-xl font-bold font-mono text-emerald-400">
                +${Math.round(investorProfit).toLocaleString()}
              </strong>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#9ca3af]">
            <span>
              Kutilayotgan umumiy balans:{' '}
              <strong className="text-white font-mono text-sm">
                ${Math.round(totalFinalPayout).toLocaleString()}
              </strong>
            </span>
            <span className="text-[11px] text-[#6b7280]">
              * Tarixiy o‘rtacha natijalarga asoslangan prognoz
            </span>
          </div>
        </div>

        {/* Action Button */}
        <div className="flex justify-center">
          <button
            type="button"
            onClick={onOpenDeposit}
            className="rounded-2xl bg-gradient-to-r from-[#ff2a44] to-[#d60029] hover:from-[#ff4158] hover:to-[#ff2a44] px-8 py-3.5 text-xs sm:text-sm font-bold text-white shadow-lg shadow-[#ff2a44]/30 transition cursor-pointer flex items-center gap-2"
          >
            <Coins className="h-4 w-4" />
            <span>Ushbu Sarmoya Bilan Boshlash</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
