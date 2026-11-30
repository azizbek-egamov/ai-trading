import React from 'react';
import {
  TrendingUp,
  CandlestickChart,
  Coins,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Zap
} from 'lucide-react';

interface TwoTracksSectionProps {
  onSelectTrader: () => void;
  onSelectInvestor: () => void;
}

export const TwoTracksSection: React.FC<TwoTracksSectionProps> = ({
  onSelectTrader,
  onSelectInvestor,
}) => {
  return (
    <section id="imkoniyatlar" className="relative py-14 sm:py-20 bg-[#06070a] text-white">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#ff2a44]/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-10">
        
        {/* Section Header: // Siz uchun 2 yo'nalish // */}
        <div className="text-center mb-10 sm:mb-14">
          <span className="inline-block text-sm sm:text-base font-mono font-bold uppercase tracking-widest text-[#ff2a44] mb-2 drop-shadow-[0_0_15px_rgba(255,42,68,0.5)]">
            // Siz uchun 2 yo'nalish //
          </span>
          <h2 className="text-2xl sm:text-4xl font-black font-['Unbounded',sans-serif] text-white tracking-tight">
            Maqsadingizga mos yo'lni tanlang
          </h2>
          <p className="text-xs sm:text-sm text-[#9ca3af] mt-2 max-w-lg mx-auto">
            O'zingiz savdo qiling yoki sarmoyangizni professional boshqaruvga bering
          </p>
        </div>

        {/* 2 Track Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6 sm:gap-8 items-stretch">
          
          {/* Track 1: Treyderman */}
          <div id="tarif" className="rounded-3xl border border-[rgba(255,42,68,0.25)] bg-[#0d0f15]/90 backdrop-blur-xl p-6 sm:p-8 flex flex-col justify-between shadow-xl transition-all duration-300 hover:border-[#ff2a44]/60 hover:shadow-[0_0_35px_rgba(255,42,68,0.2)] group">
            <div>
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ff2a44]/15 text-[#ff2a44] border border-[#ff2a44]/30">
                  <CandlestickChart className="h-6 w-6" />
                </div>
                <span className="rounded-full bg-gradient-to-r from-amber-500/20 to-[#ff2a44]/20 border border-amber-400/40 px-3 py-1 text-xs font-mono font-bold text-amber-300 flex items-center gap-1 shadow-sm">
                  <span>👑</span>
                  <span>VIP Obuna</span>
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black font-['Unbounded',sans-serif] text-white flex items-center gap-2">
                <span>Treyderman</span>
                <span className="text-xl">👑</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#9ca3af] mt-1.5 font-sans">
                AI signallarida foydalanmoqchiman / sohani 0 dan o‘rganmoqchiman
              </p>

              {/* Checklist */}
              <div className="my-6 space-y-3 font-sans text-xs sm:text-sm">
                <div className="flex items-start gap-2.5 text-[#e5e7eb]">
                  <CheckCircle2 className="h-4 w-4 text-[#ff2a44] shrink-0 mt-0.5" />
                  <span>Kunlik savdo signallari (XAUUSD, Forex)</span>
                </div>
                <div className="flex items-start gap-2.5 text-[#e5e7eb]">
                  <CheckCircle2 className="h-4 w-4 text-[#ff2a44] shrink-0 mt-0.5" />
                  <span>Professional video darsliklar</span>
                </div>
                <div className="flex items-start gap-2.5 text-[#e5e7eb]">
                  <CheckCircle2 className="h-4 w-4 text-[#ff2a44] shrink-0 mt-0.5" />
                  <span>Bozor tahlillari va strategiyalar</span>
                </div>
                <div className="flex items-start gap-2.5 text-[#e5e7eb]">
                  <CheckCircle2 className="h-4 w-4 text-[#ff2a44] shrink-0 mt-0.5" />
                  <span>Shaxsiy statistika va kabinet</span>
                </div>
              </div>
            </div>

            {/* Price & Action Button */}
            <div className="pt-4 border-t border-white/10">
              <div className="mb-4">
                <div className="flex items-baseline gap-2.5">
                  <span className="text-2xl sm:text-3xl font-black font-['Unbounded',sans-serif] text-white">
                    100 000 UZS
                  </span>
                  <span className="text-base sm:text-lg font-mono line-through text-rose-500 font-bold decoration-rose-500 decoration-2">
                    900 000 UZS
                  </span>
                </div>
                <span className="block text-xs font-semibold text-emerald-400 font-sans mt-1">
                  🔥 Sinab ko‘rishingiz uchun maxsus chegirma!
                </span>
                <span className="block text-[11px] text-[#9ca3af] font-mono mt-0.5">
                  VIP kirish (har 10 kunga to'liq dostup)
                </span>
              </div>

              <button
                type="button"
                onClick={onSelectTrader}
                className="w-full rounded-2xl bg-gradient-to-r from-[#ff2a44] to-[#b3001f] hover:from-[#ff4158] hover:to-[#ff2a44] py-3.5 px-5 text-sm font-bold text-white shadow-[0_0_25px_rgba(255,42,68,0.35)] transition-all cursor-pointer flex items-center justify-center gap-2 group-hover:scale-[1.01]"
              >
                <span>VIP 👑 Kirishni ochish</span>
                <ArrowRight className="h-4 w-4 text-white group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Track 2: Investorman */}
          <div className="rounded-3xl border border-[rgba(255,42,68,0.35)] bg-gradient-to-b from-[#141722]/90 to-[#0d0f15]/95 backdrop-blur-xl p-6 sm:p-8 flex flex-col justify-between shadow-2xl transition-all duration-300 hover:border-[#ff2a44] hover:shadow-[0_0_40px_rgba(255,42,68,0.3)] relative group">
            {/* Corner Badge */}
            <div className="absolute top-0 right-0 -mt-3 mr-6">
              <span className="rounded-full bg-gradient-to-r from-[#ff2a44] to-[#d60029] px-3 py-1 text-[10px] font-mono font-bold uppercase text-white shadow-md">
                Ommabop
              </span>
            </div>

            <div>
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ff2a44]/20 text-[#ff2a44] border border-[#ff2a44]/40 shadow-inner">
                  <Coins className="h-6 w-6" />
                </div>
                <span className="rounded-full bg-emerald-500/15 border border-emerald-500/35 px-3 py-1 text-xs font-mono font-bold text-emerald-400">
                  Passiv Daromad
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black font-['Unbounded',sans-serif] text-white">
                Investorman
              </h3>
              <p className="text-xs sm:text-sm text-[#9ca3af] mt-1.5 font-sans">
                Umumiy AI savdo balansiga pul kiritib forex savdolarida ishtirok etish — minimal 100 000 UZS
              </p>

              {/* Checklist */}
              <div className="my-6 space-y-3 font-sans text-xs sm:text-sm">
                <div className="flex items-start gap-2.5 text-[#e5e7eb]">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Professional kapital boshqaruvi</span>
                </div>
                <div className="flex items-start gap-2.5 text-[#e5e7eb]">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Shaffof va real natijalar</span>
                </div>
                <div className="flex items-start gap-2.5 text-[#e5e7eb]">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Kutilayotgan kunlik ulush: <strong className="text-emerald-400">1% – 50% gacha (riskga bog‘liq)</strong></span>
                </div>
                <div className="flex items-start gap-2.5 text-[#e5e7eb]">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>To'liq hisobot va Leaderboard</span>
                </div>
                <div className="flex items-start gap-2.5 text-[#e5e7eb]">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Pul yechish: <strong>Har juma kuni</strong></span>
                </div>
              </div>
            </div>

            {/* Action Button */}
            <div className="pt-4 border-t border-white/10">
              <div className="flex items-baseline justify-between mb-4">
                <div>
                  <span className="text-2xl sm:text-3xl font-black font-['Unbounded',sans-serif] text-emerald-400">
                    Sarmoya
                  </span>
                  <span className="block text-[11px] text-[#9ca3af] font-mono mt-0.5">
                    Minimal 100 000 UZS dan boshlab
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={onSelectInvestor}
                className="w-full rounded-2xl bg-gradient-to-r from-[#ff2a44] to-[#d60029] hover:from-[#ff4158] hover:to-[#ff2a44] py-3.5 px-5 text-sm font-bold text-white shadow-[0_0_25px_rgba(255,42,68,0.4)] transition-all cursor-pointer flex items-center justify-center gap-2 group-hover:scale-[1.01]"
              >
                <span>Sarmoya kiritish</span>
                <ArrowRight className="h-4 w-4 text-white group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
