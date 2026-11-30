import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

interface HowItWorksSectionProps {
  onOpenRegister: () => void;
}

export const HowItWorksSection: React.FC<HowItWorksSectionProps> = ({ onOpenRegister }) => {
  const steps = [
    {
      num: 1,
      title: "Ro'yxatdan o'ting",
      desc: "1 daqiqada",
    },
    {
      num: 2,
      title: "Yo'nalishni tanlang",
      desc: "Treyder yoki investor",
    },
    {
      num: 3,
      title: "To'lovni amalga oshiring",
      desc: "100 000 UZS yoki sarmoya",
    },
    {
      num: 4,
      title: "Platformadan foydalanishni boshlang",
      desc: "Signallar, darslik yoki daromad",
    },
  ];

  return (
    <section id="how-it-works" className="relative py-12 sm:py-16 bg-[#06070a] text-white">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-10">
        
        {/* Banner Container matching Mockup */}
        <div className="rounded-3xl border border-[rgba(255,42,68,0.25)] bg-[#0d0f15]/90 backdrop-blur-xl p-5 sm:p-7 shadow-2xl">
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            
            {/* Title on the left */}
            <div className="shrink-0">
              <span className="text-xl sm:text-2xl font-black font-['Unbounded',sans-serif] text-white flex items-center gap-2">
                Qanday ishlaydi?
              </span>
            </div>

            {/* 4 Steps Row */}
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-center">
              {steps.map((s, idx) => (
                <div key={s.num} className="flex items-center gap-3">
                  <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#ff2a44] to-[#d60029] text-white font-mono font-black text-sm shrink-0 shadow-md shadow-[#ff2a44]/30">
                    {s.num}
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-xs sm:text-sm font-bold text-white block leading-tight font-sans">
                      {s.title}
                    </span>
                    <span className="text-[11px] text-[#9ca3af] block leading-tight font-mono mt-0.5">
                      {s.desc}
                    </span>
                  </div>
                  {idx < steps.length - 1 && (
                    <ArrowRight className="hidden lg:block h-4 w-4 text-[#ff2a44]/50 shrink-0 mx-1" />
                  )}
                </div>
              ))}
            </div>

            {/* Quick Action Button */}
            <div className="shrink-0 text-center lg:text-right">
              <button
                type="button"
                onClick={onOpenRegister}
                className="rounded-full bg-gradient-to-r from-[#ff2a44] to-[#d60029] hover:from-[#ff4158] hover:to-[#ff2a44] px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-[#ff2a44]/30 transition-all cursor-pointer inline-flex items-center gap-1.5"
              >
                <span>Boshlash</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
