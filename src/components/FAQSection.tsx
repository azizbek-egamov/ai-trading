import React, { useState } from 'react';
import { Reveal } from './Reveal';
import { ChevronDown, HelpCircle, ShieldCheck } from 'lucide-react';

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
    <section className="py-16 md:py-20 bg-slate-50 border-t border-slate-200">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <Reveal direction="up">
          <div className="text-center space-y-3 mb-12">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-black uppercase tracking-wider text-emerald-800">
              <HelpCircle className="h-4 w-4 text-emerald-600" />
              <span>Ko‘p Beriladigan Savollar</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Barcha Savollaringizga Aniq Javoblar
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Platforma haqida eng muhim savol-javoblar bilan tanishing.
            </p>
          </div>
        </Reveal>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <Reveal key={idx} direction="up" delay={idx * 60}>
                <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-2xs transition">
                  <button
                    type="button"
                    onClick={() => toggle(idx)}
                    className="w-full flex items-center justify-between p-5 text-left text-sm font-black text-slate-900 hover:text-emerald-700 transition cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-slate-400 shrink-0 ml-3 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-emerald-600' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 animate-fade-in">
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
