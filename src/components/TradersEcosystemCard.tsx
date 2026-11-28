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
    <section className="py-16 md:py-20 bg-gradient-to-b from-slate-50 via-white to-slate-50 border-t border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <Reveal direction="up">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3.5 py-1 text-xs font-black uppercase tracking-wider text-sky-800">
              <Sparkles className="h-3.5 w-3.5 text-sky-600" />
              <span>Treyderlar va O‘rganuvchilar Ekotizimi</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Bilim Oling, Signallardan Foydalaning yoki{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-amber-700">
                Real Kapital Boshqaring
              </span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              O‘z pulingizni tavakkal qilmang. Tajriba to‘plang va qobiliyatingizni ko‘rsatib kompaniya fondi hisobidan savdo qiling.
            </p>
          </div>
        </Reveal>

        {/* 2-Column Balanced Grid */}
        <div className="grid gap-8 lg:grid-cols-2">
          
          {/* Card A: Signallar & Ta'lim */}
          <Reveal direction="up" delay={80}>
            <div className="flex flex-col justify-between rounded-3xl border-2 border-sky-200 bg-white p-6 sm:p-8 shadow-md hover:shadow-xl transition relative overflow-hidden group h-full">
              {/* Decorative glow */}
              <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-sky-500/10 blur-2xl" />

              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-100 text-sky-600">
                      <Radio className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-slate-900">
                        Signallar & Akademiya
                      </h3>
                      <span className="text-xs font-bold text-sky-700">
                        Admin Tahlillari & Bepul Darsliklar
                      </span>
                    </div>
                  </div>
                  <span className="rounded-full bg-sky-50 border border-sky-200 px-3 py-1 text-[11px] font-black text-sky-700">
                    🟢 BEPUL
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                  Adminimiz har kuni bozor tahlili, kirish nuqtalari, Stop Loss va Take Profit darajalarini bevosita Telegram kanalga va saytga joylab boradi. Noldan boshlovchilar uchun esa maxsus video qo‘llanmalar mavjud.
                </p>

                {/* Features Pill List */}
                <div className="space-y-3 mb-8">
                  <div className="flex items-start gap-2.5 text-xs text-slate-700">
                    <Send className="h-4 w-4 text-sky-600 shrink-0 mt-0.5" />
                    <span><strong>Telegram Avto-Signallar:</strong> Admin kiritgan signal darhol kanalda chiqadi.</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs text-slate-700">
                    <BookOpen className="h-4 w-4 text-indigo-600 shrink-0 mt-0.5" />
                    <span><strong>Video Darsliklar:</strong> Pip, Lot, Smart Money va Risk-menejment qonunlari.</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs text-slate-700">
                    <Target className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span><strong>Shaffoflik:</strong> Har bir signalning natijasi (Win/Loss) ochiq jurnallanadi.</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="border-t border-slate-100 pt-5 flex flex-col sm:flex-row items-center gap-3">
                <a
                  href="https://t.me/xorazmforex"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 py-3 text-xs font-black text-white hover:bg-sky-500 shadow-sm transition"
                >
                  <Send className="h-4 w-4" />
                  <span>Telegram Kanalga Ulanish</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <button
                  type="button"
                  onClick={onGoToSignals}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs font-bold text-slate-800 hover:bg-slate-50 transition cursor-pointer"
                >
                  <span>Saytda Ko‘rish</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

            </div>
          </Reveal>

          {/* Card B: 100 000 so'mlik Prop Imtihon */}
          <Reveal direction="up" delay={140}>
            <div className="flex flex-col justify-between rounded-3xl border-2 border-amber-300 bg-white p-6 sm:p-8 shadow-md hover:shadow-xl transition relative overflow-hidden group h-full">
              {/* Decorative glow */}
              <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-amber-500/15 blur-2xl" />

              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
                      <Zap className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-slate-900">
                        100 000 so‘mlik Prop Imtihon
                      </h3>
                      <span className="text-xs font-bold text-amber-800">
                        Iqtidorli Treyderlar Uchun Saralash
                      </span>
                    </div>
                  </div>
                  <span className="rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-[11px] font-black text-amber-800">
                    100 000 SO‘M
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                  Katta depozitingiz yo‘qmi? Atigi 100 000 so‘m to‘lab saralash imtihonimizdan o‘ting. Sizga Alpari MT5 demo hisob beriladi — 9% target bajarganlarga <strong>$10 000 gacha real jamg‘arma kapitali</strong> beriladi!
                </p>

                {/* Rules List */}
                <div className="space-y-3 mb-8">
                  <div className="flex items-start gap-2.5 text-xs text-slate-700">
                    <Target className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span><strong>Foyda Maqsadi (Target):</strong> 9% sof foyda qilish kerak.</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs text-slate-700">
                    <ShieldAlert className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
                    <span><strong>Risk Cheklovi:</strong> Kunlik maksimal zarar 4%, umumiy zarar 6%.</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs text-slate-700">
                    <Award className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                    <span><strong>Mukofot:</strong> O‘tganlarga real kapital va ishlagan foydadan 70-80% ulush!</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="border-t border-slate-100 pt-5">
                <button
                  type="button"
                  onClick={onOpenPropModal}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 px-5 py-3.5 text-sm font-black text-slate-950 shadow-md shadow-amber-500/25 transition hover:from-amber-400 hover:to-amber-500 cursor-pointer"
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
