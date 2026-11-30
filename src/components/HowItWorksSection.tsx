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
      title: 'Ro‘yxatdan O‘tish (30s)',
      desc: 'Telefon raqamingiz orqali oddiy SMS-kod bilan kabinet ochasiz. Hech qanday ortiqcha qog‘ozbozlik yo‘q.',
      icon: UserCheck,
      color: 'from-[#3fe0ff] to-[#3d95ff]',
    },
    {
      step: '02',
      title: 'Yo‘nalishni Tanlang',
      desc: 'Sarmoyangiz bo‘lsa — XF Master Fund orqali boshqaruvga bering. Treyder bo‘lsangiz — 100 000 so‘mlik saralash imtihonini topshiring.',
      icon: Compass,
      color: 'from-[#3d95ff] to-[#8b7cff]',
    },
    {
      step: '03',
      title: 'Foyda Oling & Yeching',
      desc: '50/50 sof daromad taqsimotini real vaqtda kabinetingizda kuzatasiz va istalgan paytda Uzcard/Humo kartangizga yechib olasiz.',
      icon: Wallet,
      color: 'from-amber-400 to-amber-600',
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-[#060a16] border-t border-[rgba(120,180,255,0.14)] relative overflow-hidden text-[#eaf2ff]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <Reveal direction="up">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
            <span className="ld-eyebrow">
              <span className="ld-live" />
              <span>ODDIY VA TUSHUNARLI JARAYON</span>
            </span>
            <h2 className="ld-h2">
              3 Qadamda <span className="ld-pri">Natijaga Chiqing</span>
            </h2>
            <p className="text-[#8fa2c6] text-sm sm:text-base font-sans">
              Murakkab terminlar yo‘q. Platforma har bir bosqichda sizga to‘liq shaffoflik va aniq hisobot beradi.
            </p>
          </div>
        </Reveal>

        {/* 3 Step Cards (From namuna-sayt .ld-steps) */}
        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.step} direction="up" delay={idx * 100}>
                <div className="ld-card h-full flex flex-col justify-between group">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${item.color} text-white shadow-lg group-hover:scale-105 transition`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="text-4xl font-black font-display text-[rgba(120,180,255,0.22)] group-hover:text-[#3fe0ff] transition">
                        {item.step}
                      </span>
                    </div>

                    <h3 className="ld-h3 !text-lg mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#8fa2c6] leading-relaxed font-sans">
                      {item.desc}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[rgba(120,180,255,0.14)] mt-6 flex items-center gap-1.5 text-xs font-mono font-bold text-[#3fe0ff]">
                    <ShieldCheck className="h-4 w-4" />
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
              className="ld-btn"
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
