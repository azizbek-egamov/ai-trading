import React from 'react';
import { Reveal } from './Reveal';
import {
  Radio,
  BookOpen,
  Zap,
  Send,
  ArrowRight,
  ShieldAlert,
  Target,
  Award,
  Sparkles,
  ExternalLink
} from 'lucide-react';

interface TradersEcosystemCardProps {
  onGoToSignals: () => void;
  onGoToAcademy: () => void;
  onOpenPropModal: () => void;
}

export const TradersEcosystemCard: React.FC<TradersEcosystemCardProps> = ({
  onGoToSignals,
  onGoToAcademy,
  onOpenPropModal,
}) => {
  return (
    <section className="relative py-16 md:py-24 border-t border-[rgba(120,180,255,0.12)]">
      {/* Background ambient light */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl h-[450px] bg-[radial-gradient(ellipse_at_center,rgba(61,149,255,0.08)_0%,transparent_70%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <Reveal direction="up">
          <div className="text-center max-w-3xl mx-auto space-y-3.5 mb-14">
            <div className="ld-badge inline-flex items-center gap-2 font-mono text-xs">
              <Sparkles className="h-3.5 w-3.5 text-[#3fe0ff]" />
              <span>Treyderlar va O‘rganuvchilar Ekotizimi</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight font-display">
              Bilim Oling, Signallardan Foydalaning yoki{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500">
                Real Kapital Boshqaring
              </span>
            </h2>
            <p className="text-[#8fa2c6] text-sm sm:text-base leading-relaxed font-sans">
              O‘z pulingizni tavakkal qilmang. Tajriba to‘plang va qobiliyatingizni ko‘rsatib kompaniya fondi hisobidan savdo qiling.
            </p>
          </div>
        </Reveal>

        {/* 2-Column Balanced Grid */}
        <div className="grid gap-8 lg:grid-cols-2">
          
          {/* Card A: Signallar & Ta'lim */}
          <Reveal direction="up" delay={80}>
            <div className="ld-card !rounded-3xl !p-6 sm:!p-8 flex flex-col justify-between h-full relative overflow-hidden group hover:border-[#3fe0ff]/50 transition-all">
              {/* Decorative glow */}
              <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[#3fe0ff]/10 blur-2xl" />

              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#3d95ff]/15 border border-[#3d95ff]/35 text-[#3fe0ff] shadow-inner">
                      <Radio className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white font-display">
                        Signallar & Akademiya
                      </h3>
                      <span className="text-xs font-mono font-bold text-[#3fe0ff]">
                        Admin Tahlillari & Bepul Darsliklar
                      </span>
                    </div>
                  </div>
                  <span className="rounded-full bg-emerald-500/15 border border-emerald-400/30 px-3 py-1 text-[11px] font-mono font-bold text-emerald-300">
                    🟢 BEPUL
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-[#8fa2c6] leading-relaxed mb-6 font-sans">
                  Adminimiz har kuni bozor tahlili, kirish nuqtalari, Stop Loss va Take Profit darajalarini bevosita Telegram kanalga va saytga joylab boradi. Noldan boshlovchilar uchun esa maxsus video qo‘llanmalar mavjud.
                </p>

                {/* Features Pill List */}
                <div className="space-y-3 mb-8">
                  <div className="flex items-start gap-3 text-xs text-[#cad8f0] font-sans">
                    <Send className="h-4 w-4 text-[#3fe0ff] shrink-0 mt-0.5" />
                    <span><strong className="text-white">Telegram Avto-Signallar:</strong> Admin kiritgan signal darhol kanalda chiqadi.</span>
                  </div>
                  <div className="flex items-start gap-3 text-xs text-[#cad8f0] font-sans">
                    <BookOpen className="h-4 w-4 text-[#8b7cff] shrink-0 mt-0.5" />
                    <span><strong className="text-white">Video Darsliklar:</strong> Pip, Lot, Smart Money va Risk-menejment qonunlari.</span>
                  </div>
                  <div className="flex items-start gap-3 text-xs text-[#cad8f0] font-sans">
                    <Target className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong className="text-white">Shaffoflik:</strong> Har bir signalning natijasi (Win/Loss) ochiq jurnallanadi.</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="border-t border-[rgba(120,180,255,0.15)] pt-5 flex flex-col sm:flex-row items-center gap-3">
                <a
                  href="https://t.me/xorazmforex"
                  target="_blank"
                  rel="noreferrer"
                  className="ld-btn w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 text-xs font-bold"
                >
                  <Send className="h-4 w-4" />
                  <span>Telegram Kanalga Ulanish</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <button
                  type="button"
                  onClick={onGoToSignals}
                  className="ld-btn2 w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-3 text-xs font-bold font-sans cursor-pointer"
                >
                  <span>Saytda Ko‘rish</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

            </div>
          </Reveal>

          {/* Card B: 100 000 so'mlik Prop Imtihon */}
          <Reveal direction="up" delay={140}>
            <div className="ld-card !rounded-3xl !p-6 sm:!p-8 flex flex-col justify-between h-full relative overflow-hidden group hover:border-amber-400/50 transition-all border border-amber-400/25">
              {/* Decorative glow */}
              <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-amber-500/10 blur-2xl" />

              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400/15 border border-amber-400/35 text-amber-300 shadow-inner">
                      <Zap className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white font-display">
                        100 000 so‘mlik Prop Imtihon
                      </h3>
                      <span className="text-xs font-mono font-bold text-amber-400">
                        Iqtidorli Treyderlar Uchun Saralash
                      </span>
                    </div>
                  </div>
                  <span className="rounded-full bg-amber-400/15 border border-amber-400/35 px-3 py-1 text-[11px] font-mono font-bold text-amber-300">
                    100 000 SO‘M
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-[#8fa2c6] leading-relaxed mb-6 font-sans">
                  Katta depozitingiz yo‘qmi? Atigi 100 000 so‘m to‘lab saralash imtihonimizdan o‘ting. Sizga Alpari MT5 demo hisob beriladi — 9% target bajarganlarga <strong className="text-white">$10 000 gacha real jamg‘arma kapitali</strong> beriladi!
                </p>

                {/* Rules List */}
                <div className="space-y-3 mb-8">
                  <div className="flex items-start gap-3 text-xs text-[#cad8f0] font-sans">
                    <Target className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong className="text-white">Foyda Maqsadi (Target):</strong> 9% sof foyda qilish kerak.</span>
                  </div>
                  <div className="flex items-start gap-3 text-xs text-[#cad8f0] font-sans">
                    <ShieldAlert className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
                    <span><strong className="text-white">Risk Cheklovi:</strong> Kunlik maksimal zarar 4%, umumiy zarar 6%.</span>
                  </div>
                  <div className="flex items-start gap-3 text-xs text-[#cad8f0] font-sans">
                    <Award className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                    <span><strong className="text-white">Mukofot:</strong> O‘tganlarga real kapital va ishlagan foydadan 70-80% ulush!</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="border-t border-[rgba(120,180,255,0.15)] pt-5">
                <button
                  type="button"
                  onClick={onOpenPropModal}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 px-5 py-3.5 text-sm font-bold text-slate-950 shadow-[0_12px_30px_rgba(245,158,11,0.25)] transition hover:from-amber-400 hover:to-amber-500 cursor-pointer font-sans"
                >
                  <Award className="h-4 w-4" />
                  <span>Imtihonga Yozilish (100 000 so‘m)</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

            </div>
          </Reveal>

        </div>

      </div>
    </section>
  );
};
