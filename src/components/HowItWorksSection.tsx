import React from 'react';
import { Reveal } from './Reveal';
import { UserCheck, Compass, Wallet, ArrowRight, ShieldCheck } from 'lucide-react';

interface HowItWorksSectionProps {
  onOpenRegister: () => void;
}

export const HowItWorksSection: React.FC<HowItWorksSectionProps> = ({ onOpenRegister }) => {
  const steps = [
    {
      step: '01',
      title: 'Ro‘yxatdan O‘tish (30 soniya)',
      desc: 'Telefon raqamingiz orqali oddiy SMS-kod bilan kabinet ochasiz. Hech qanday murakkab hujjat yoki qog‘ozbozlik yo‘q.',
      icon: UserCheck,
      color: 'from-emerald-500 to-teal-600',
    },
    {
      step: '02',
      title: 'Yo‘nalishni Tanlang',
      desc: 'Pulingiz bo‘lsa — XF Master Fund orqali boshqaruvga bering. Treyder bo‘lsangiz — 100 000 so‘mlik saralash imtihonini topshiring.',
      icon: Compass,
      color: 'from-sky-500 to-blue-600',
    },
    {
      step: '03',
      title: 'Foyda Oling & Kartaga Yeching',
      desc: '50/50 sof daromad taqsimotini real vaqtda kabinetingizda kuzatasiz va istalgan paytda Uzcard/Humo kartangizga yechib olasiz.',
      icon: Wallet,
      color: 'from-amber-500 to-amber-600',
    },
  ];

  return (
    <section className="py-16 md:py-20 bg-white border-t border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <Reveal direction="up">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
            <span className="text-xs font-black uppercase tracking-[0.2em] text-emerald-800">
              Oddiy va Tushunarli Jarayon
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              3 Qadamda Natijaga Chiqing
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Murakkab terminlar yo‘q. Platforma har bir qadamda sizga aniqlik va xavfsizlik beradi.
            </p>
          </div>
        </Reveal>

        {/* 3 Step Cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.step} direction="up" delay={idx * 100}>
                <div className="relative rounded-3xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8 hover:bg-white hover:shadow-xl transition hover:-translate-y-1 group h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${item.color} text-white shadow-md group-hover:scale-105 transition`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="text-3xl font-black font-mono text-slate-300 group-hover:text-slate-400 transition">
                        {item.step}
                      </span>
                    </div>

                    <h3 className="text-lg font-black text-slate-900 mb-2 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-slate-200/60 mt-6 flex items-center gap-1.5 text-xs font-bold text-slate-500">
                    <ShieldCheck className="h-4 w-4 text-emerald-600" />
                    <span>Xavfsiz va shaffof mexanizm</span>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* CTA Bar */}
        <Reveal direction="up" delay={300}>
          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={onOpenRegister}
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-700 px-8 py-4 text-sm font-black text-white hover:from-emerald-500 hover:to-teal-600 shadow-lg shadow-emerald-600/25 transition cursor-pointer"
            >
              <span>Hoziroq Boshlash (30 soniya)</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </Reveal>

      </div>
    </section>
  );
};
