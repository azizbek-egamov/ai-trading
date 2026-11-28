import React from 'react';
import { Reveal } from './Reveal';
import {
  ShieldCheck,
  PieChart,
  Lock,
  TrendingUp,
  CreditCard,
  Zap
} from 'lucide-react';

export const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: ShieldCheck,
      color: "text-emerald-700 bg-emerald-50 border-emerald-200",
      title: "MT5 Real-vaqt Shaffofligi",
      desc: "Hech qanday yashirin narsa yo‘q. Sizga Alpari MT5 hisobining Investor Paroli beriladi. Har bir ochilgan bitim va foydani to‘g‘ridan-to‘g‘ri telefoningizdagi MT5 ilovasida kuzatasiz."
    },
    {
      icon: PieChart,
      color: "text-blue-700 bg-blue-50 border-blue-200",
      title: "Multi-Taqsimot (Diversifikatsiya)",
      desc: "Barcha tuxumlarni bitta savatga solmang. Mablag‘ingizni bir nechta sertifikatlangan treyderlar o‘rtasida oson taqsimlang (masalan: $100 Sardorga, $200 Azizbekka)."
    },
    {
      icon: Lock,
      color: "text-amber-700 bg-amber-50 border-amber-200",
      title: "Savdo Davrida Qulflangan G‘azna",
      desc: "Treyder savdoni boshlaganida yig‘ilgan mablag‘ qulflanadi. Bu treyderning marjasini xavfdan asraydi. Sessiya yopilishi bilanoq barcha foydalar darhol taqsimlanadi."
    },
    {
      icon: TrendingUp,
      color: "text-teal-700 bg-teal-50 border-teal-200",
      title: "Faqat Foydadan Komissiya",
      desc: "Agar treyder zarar qilsa yoki foyda chiqarmasa — 0% komissiya ushlanadi. Treyder faqat sizga sof daromad keltirganidagina o‘z ulushini oladi."
    },
    {
      icon: CreditCard,
      color: "text-purple-700 bg-purple-50 border-purple-200",
      title: "Uzcard & Humo P2P Tizimi",
      desc: "O‘zbekiston milliy kartalari orqali to‘g‘ridan-to‘g‘ri hisobni to‘ldirish va daromadni yechib olish. So‘rovlar tezkor va shaffof tasdiqlanadi."
    },
    {
      icon: Zap,
      color: "text-rose-700 bg-rose-50 border-rose-200",
      title: "100 000 so‘mga $10 000 Kapital",
      desc: "Iqtidorli treyderlar o‘z cho‘ntagini xavf ostiga qo‘ymaydi. Atigi 100 000 so‘mlik saralash imtihonidan o‘tib, kompaniya kapitalini boshqarish imkoniyati."
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-white border-t border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <Reveal direction="up">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-black uppercase tracking-[0.2em] text-emerald-700">
              Nega Aynan Xorazm Forex?
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
              Kapital Boshqaruvining Zamonaviy Standarti
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              Shubhali va’dalar emas, balki aniq raqamlar, MT5 nazorati va adolatli foyda taqsimoti tizimi.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-12">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <Reveal key={i} direction="up" delay={i * 80}>
                <div
                  className="rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8 hover:border-emerald-300 hover:bg-white hover:shadow-md transition duration-300 space-y-4 h-full shadow-2xs"
                >
                  <div className={`inline-flex p-3 rounded-2xl border ${f.color}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-black text-slate-900">
                    {f.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {f.desc}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

      </div>
    </section>
  );
};
