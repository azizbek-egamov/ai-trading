import React from 'react';
import { Reveal } from './Reveal';
import {
  Zap,
  Target,
  CheckCircle2,
  ArrowRight,
  Radio,
  BookOpen
} from 'lucide-react';

interface PropTradingSectionProps {
  onOpenPropModal: () => void;
}

export const PropTradingSection: React.FC<PropTradingSectionProps> = ({ onOpenPropModal }) => {
  return (
    <section id="prop-section" className="relative py-14 sm:py-20 bg-[#06070a] text-white">
      {/* Background radial glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl h-[450px] bg-[radial-gradient(ellipse_at_center,rgba(255,42,68,0.08)_0%,transparent_75%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <Reveal direction="up">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="inline-block text-xs font-mono font-bold uppercase tracking-widest text-[#ff2a44]">
              // Treyderlar Uchun //
            </span>
            <h2 className="text-2xl sm:text-4xl font-black font-['Unbounded',sans-serif] text-white tracking-tight">
              Signallar & Ta'lim Obunasi
            </h2>
            <p className="text-xs sm:text-sm text-[#9ca3af] font-sans">
              100 000 so‘m evaziga 10 kun davomida kunlik signallar va barcha video darsliklardan to‘liq foydalaning
            </p>
          </div>
        </Reveal>

        {/* Main Card */}
        <Reveal direction="up" delay={100}>
          <div className="mt-10 max-w-4xl mx-auto rounded-3xl border border-[rgba(255,42,68,0.25)] bg-[#0d0f15]/95 p-6 sm:p-10 shadow-2xl relative overflow-hidden">
            <div className="grid gap-8 md:grid-cols-12 md:items-center relative z-10">
              
              <div className="md:col-span-7 space-y-6">
                <div>
                  <span className="rounded-full bg-[#ff2a44]/15 border border-[#ff2a44]/35 px-3 py-1 text-xs font-mono font-bold text-[#ff596f]">
                    Premium Treyder Obunasi
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black font-['Unbounded',sans-serif] text-white mt-2">
                    100 000 UZS
                  </h3>
                  <span className="text-xs text-[#9ca3af] font-mono block mt-0.5">
                    Har 10 kunga obuna (Signallar + Darsliklar)
                  </span>
                </div>

                <div className="space-y-3 text-xs sm:text-sm font-sans">
                  <div className="flex items-start gap-2.5 text-[#e5e7eb]">
                    <CheckCircle2 className="h-4 w-4 text-[#ff2a44] shrink-0 mt-0.5" />
                    <span>Kunlik XAUUSD va Forex signallari (aniq TP va SL bilan)</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-[#e5e7eb]">
                    <CheckCircle2 className="h-4 w-4 text-[#ff2a44] shrink-0 mt-0.5" />
                    <span>Treyding asoslari, texnik tahlil va risk menejmenti darslari</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-[#e5e7eb]">
                    <CheckCircle2 className="h-4 w-4 text-[#ff2a44] shrink-0 mt-0.5" />
                    <span>Shaxsiy statistika va shaffof tahlillar kabineti</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onOpenPropModal}
                  className="rounded-2xl bg-gradient-to-r from-[#ff2a44] to-[#d60029] hover:from-[#ff4158] hover:to-[#ff2a44] px-8 py-3.5 text-xs font-bold text-white shadow-lg shadow-[#ff2a44]/30 transition cursor-pointer flex items-center gap-2"
                >
                  <span>Obunani Faollashtirish</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="md:col-span-5 rounded-2xl border border-white/10 bg-[#090b10] p-5 space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-[#9ca3af]">
                  <Zap className="h-4 w-4 text-[#ff2a44]" />
                  <span>Tezkor Natijalar</span>
                </div>
                <div className="space-y-2 text-xs font-mono">
                  <div className="flex justify-between py-1.5 border-b border-white/10">
                    <span className="text-[#9ca3af]">O‘rtacha foyda:</span>
                    <strong className="text-emerald-400 font-bold">+140 pips/kun</strong>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-white/10">
                    <span className="text-[#9ca3af]">Win Rate:</span>
                    <strong className="text-emerald-400 font-bold">78.4%</strong>
                  </div>
                  <div className="flex justify-between py-1.5">
                    <span className="text-[#9ca3af]">Faol a'zolar:</span>
                    <strong className="text-white font-bold">500+ treyder</strong>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
};
