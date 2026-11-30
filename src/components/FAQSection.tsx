import React, { useState } from 'react';
import { Reveal } from './Reveal';
import { ChevronDown, HelpCircle } from 'lucide-react';

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "Puli bor investor sifatida qanday kafolat va shaffoflik olaman?",
      a: "Siz kiritgan har bir depozit Dinamik NAV bo‘yicha units (ulushlar)ga aylanadi. Barcha savdolar Alpari MT5 Live hisobida o‘tkaziladi va har bir investorga shaxsiy MT5 Investor Paroli taqdim etiladi — o‘z telefoningizdagi MT5 ilovasida har bir ochilgan bitimni real vaqtda kuzatasiz. Zarar bo‘lsa komissiya 0%, faqat ishlangan sof foydaning 50% ulushini bo‘lishasiz."
    },
    {
      q: "100 000 so‘mlik saralash imtihonidan o‘tganimdan so‘ng nima bo‘ladi?",
      a: "100 000 so‘m to‘lab chek yuklaganingizdan so‘ng, admin tasdiqlaydi va kabinetingizga Alpari MT5 Demo hisob (login, parol, server) chiqadi. 9% targetni qoidalarni buzmasdan bajarganingizda, sizga XF fondidan $10 000 lik real kapital ochib beriladi va ishlagan foydangizdan 70-80% naqd ulush olasiz!"
    },
    {
      q: "Telegram kanaldagi signallar va video darslar haqiqatan ham bepulmi?",
      a: "Ha, mutlaqo bepul! Adminimiz har kuni bozor tahlili, kirish nuqtalari, Stop Loss va Take Profit ko‘rsatilgan signallarni Telegram kanalimizda va saytimizda e’lon qilib boradi. Shuningdek, noldan o‘rganuvchilar uchun Akademiya darsliklari ham ochiq."
    },
    {
      q: "Mablag‘imni va foydani qanday qilib Uzcard / Humo kartaga yechaman?",
      a: "Shaxsiy kabinetingizdagi «Pul yechish» tugmasini bosib, karta raqamingizni kiritasiz. So‘rov qisqa vaqt ichida Markaziy bankning rasmiy kursi bo‘yicha so‘mda to‘g‘ridan-to‘g‘ri kartangizga o‘tkazib beriladi."
    }
  ];

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="relative py-16 md:py-24 border-t border-[rgba(120,180,255,0.12)]">
      {/* Background ambient light */}
      <div className="pointer-events-none absolute left-1/2 bottom-0 -translate-x-1/2 w-full max-w-5xl h-[300px] bg-[radial-gradient(ellipse_at_bottom,rgba(61,149,255,0.06)_0%,transparent_70%)]" />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <Reveal direction="up">
          <div className="text-center space-y-3.5 mb-14">
            <div className="ld-badge inline-flex items-center gap-2 font-mono text-xs">
              <HelpCircle className="h-4 w-4 text-[#3fe0ff]" />
              <span>Ko‘p Beriladigan Savollar</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight font-display">
              Barcha Savollaringizga Aniq Javoblar
            </h2>
            <p className="text-[#8fa2c6] text-sm sm:text-base font-sans">
              Platforma arxitekturasi va shaffoflik tamoyillari haqida eng muhim ma'lumotlar.
            </p>
          </div>
        </Reveal>

        {/* Accordion */}
        <div className="space-y-3.5">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <Reveal key={idx} direction="up" delay={idx * 60}>
                <div className={`ld-card !p-0 !rounded-2xl overflow-hidden transition-all duration-300 ${
                  isOpen ? 'border-[#3fe0ff]/50 shadow-[0_10px_30px_rgba(61,149,255,0.15)]' : 'border-[rgba(120,180,255,0.14)]'
                }`}>
                  <button
                    type="button"
                    onClick={() => toggle(idx)}
                    className="w-full flex items-center justify-between p-5 sm:p-6 text-left text-sm sm:text-base font-bold text-white hover:text-[#3fe0ff] transition cursor-pointer font-sans"
                  >
                    <span>{faq.q}</span>
                    <div className={`flex h-8 w-8 items-center justify-center rounded-full bg-[#101c38] text-[#8fa2c6] shrink-0 ml-4 transition-all duration-300 ${
                      isOpen ? 'rotate-180 bg-[#3d95ff]/25 text-[#3fe0ff]' : ''
                    }`}>
                      <ChevronDown className="h-4 w-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-[#8fa2c6] leading-relaxed border-t border-[rgba(120,180,255,0.12)] bg-[#070d1e]/50 animate-fade-in font-sans">
                      {faq.a}
                    </div>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>

      </div>
    </section>
  );
};
