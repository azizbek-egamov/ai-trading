import React from 'react';
import { Reveal } from './Reveal';
import {
  Zap,
  Target,
  ShieldAlert,
  Award,
  ArrowRight
} from 'lucide-react';

interface PropTradingSectionProps {
  onOpenPropModal: () => void;
}

export const PropTradingSection: React.FC<PropTradingSectionProps> = ({ onOpenPropModal }) => {
  return (
    <section id="prop-section" className="relative py-16 md:py-24 border-t border-[rgba(120,180,255,0.12)]">
      {/* Background radial glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl h-[450px] bg-[radial-gradient(ellipse_at_center,rgba(245,158,11,0.06)_0%,transparent_75%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <Reveal direction="up">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="ld-badge inline-flex items-center gap-2 font-mono text-xs text-amber-300 border-amber-400/30 bg-amber-400/10">
              <Zap className="h-4 w-4 text-amber-400" />
              <span>Xorazm Forex Saralash Dasturi</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight font-display">
              100 000 so‘m bilan Imtihon Topshiring
            </h2>
            <p className="text-[#8fa2c6] text-base sm:text-lg font-sans">
              Treyderlar uchun: Pulingiz yo‘q, lekin bilimingiz bormi? Saralash imtihonimizdan o‘ting — natijasi zo‘rlarga <strong className="text-emerald-400 font-bold">$10 000 gacha real jamg‘arma kapitali</strong> ajratib beramiz!
            </p>
          </div>
        </Reveal>

        {/* Main Imtihon Card */}
        <Reveal direction="up" delay={120}>
          <div className="mt-12 max-w-4xl mx-auto ld-card !rounded-3xl !p-6 sm:!p-10 shadow-2xl relative overflow-hidden border border-amber-400/30">
            {/* Top glow */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-amber-500/10 blur-3xl" />

            <div className="grid gap-8 md:grid-cols-12 md:items-center relative z-10">
              
              {/* Left: Info & Pricing */}
              <div className="md:col-span-7 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400/15 border border-amber-400/35 text-amber-400">
                    <Award className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white font-display">
                      Standart Imtihon Sinovi
                    </h3>
                    <span className="text-xs font-mono text-[#8fa2c6]">
                      Alpari MT5 Demo Hisob beriladi
                    </span>
                  </div>
                </div>

                {/* Price Tag */}
                <div className="rounded-2xl border border-amber-400/25 bg-[#080e1e]/85 p-4 inline-block shadow-inner">
                  <span className="text-xs uppercase font-mono font-bold text-[#8fa2c6] block">
                    Imtihon To‘lovi:
                  </span>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-3xl font-black text-amber-300 font-mono">
                      100 000 so‘m
                    </span>
                    <span className="text-xs text-[#5e6f92] font-mono font-medium">
                      (Bir martalik to‘lov)
                    </span>
                  </div>
                </div>

                {/* Rules List */}
                <div className="space-y-3.5">
                  <div className="flex items-start gap-3">
                    <Target className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-sm font-bold text-white block font-sans">
                        Target Foyda: 9% ($900)
                      </strong>
                      <span className="text-xs text-[#8fa2c6] font-sans">
                        Imtihonni muvaffaqiyatli topshirish uchun 9% profit talab qilinadi.
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <ShieldAlert className="h-5 w-5 text-rose-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-sm font-bold text-white block font-sans">
                        Kunlik Maksimal Zarar: 4% ($400)
                      </strong>
                      <span className="text-xs text-[#8fa2c6] font-sans">
                        Bir savdo kunida depozitning 4% dan ortiq tushib ketmasligi shart.
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <ShieldAlert className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-sm font-bold text-white block font-sans">
                        Umumiy Maksimal Zarar: 6% ($600)
                      </strong>
                      <span className="text-xs text-[#8fa2c6] font-sans">
                        Butun imtihon davomida hisob 6% dan pastga tushmasligi kerak.
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: How to Get Started & Action */}
              <div className="md:col-span-5 rounded-2xl border border-[rgba(120,180,255,0.15)] bg-[#080e1e]/90 p-6 space-y-4 shadow-xl">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-300 block">
                  Qanday Ishlaydi?
                </span>

                <ol className="space-y-3 text-xs text-[#cad8f0] font-sans">
                  <li className="flex items-start gap-2.5">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-400/20 text-amber-300 font-mono font-bold text-[11px]">1</span>
                    <span>100 000 so‘m to‘lov qilasiz va chekni yuklaysiz.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-400/20 text-amber-300 font-mono font-bold text-[11px]">2</span>
                    <span>To‘lov tasdiqlanib, shaxsiy kabinetingizga <strong className="text-white">Alpari MT5 Demo Login va Parol</strong> yuboriladi.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-400/20 text-amber-300 font-mono font-bold text-[11px]">3</span>
                    <span>Savdo qilib 9% target bajarasiz va real kapital olasiz!</span>
                  </li>
                </ol>

                <button
                  onClick={onOpenPropModal}
                  className="w-full flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 px-5 py-3.5 text-sm font-bold text-slate-950 shadow-[0_12px_28px_rgba(245,158,11,0.25)] transition hover:from-amber-400 hover:to-amber-500 mt-2 cursor-pointer font-sans"
                >
                  <span>Imtihonga Yozilish</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
};
