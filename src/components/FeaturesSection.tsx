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
      color: "text-[#3fe0ff] bg-[#3d95ff]/15 border-[#3d95ff]/30",
      title: "MT5 Real-vaqt Shaffofligi",
      desc: "Hech qanday yashirin narsa yo‘q. Sizga Alpari MT5 hisobining Investor Paroli beriladi. Har bir ochilgan bitim va foydani to‘g‘ridan-to‘g‘ri telefoningizdagi MT5 ilovasida kuzatasiz.",
      tags: ["Alpari MT5", "Investor Paroli", "Jonli Deal", "Zero Delay"]
    },
    {
      icon: PieChart,
      color: "text-[#3d95ff] bg-[#3d95ff]/15 border-[#3d95ff]/30",
      title: "Multi-Taqsimot (Diversifikatsiya)",
      desc: "Barcha tuxumlarni bitta savatga solmang. Mablag‘ingizni bir nechta sertifikatlangan treyderlar o‘rtasida oson taqsimlang (masalan: $100 Sardorga, $200 Azizbekka)."
    },
    {
      icon: Lock,
      color: "text-amber-400 bg-amber-400/15 border-amber-400/30",
      title: "Savdo Davrida Qulflangan G‘azna",
      desc: "Treyder savdoni boshlaganida yig‘ilgan mablag‘ qulflanadi. Bu treyderning marjasini xavfdan asraydi. Sessiya yopilishi bilanoq barcha foydalar darhol taqsimlanadi."
    },
    {
      icon: TrendingUp,
      color: "text-[#3fe0ff] bg-[#3fe0ff]/15 border-[#3fe0ff]/30",
      title: "Faqat Foydadan Komissiya (HWM)",
      desc: "Agar treyder zarar qilsa yoki foyda chiqarmasa — 0% komissiya ushlanadi. High Water Mark tufayli treyder faqat sizga sof daromad keltirganidagina ulush oladi."
    },
    {
      icon: CreditCard,
      color: "text-[#8b7cff] bg-[#8b7cff]/15 border-[#8b7cff]/30",
      title: "Uzcard & Humo P2P Tizimi",
      desc: "O‘zbekiston milliy kartalari orqali to‘g‘ridan-to‘g‘ri hisobni to‘ldirish va daromadni yechib olish. So‘rovlar tezkor va shaffof tasdiqlanadi."
    },
    {
      icon: Zap,
      color: "text-amber-400 bg-amber-400/15 border-amber-400/30",
      title: "100 000 so‘mga $10 000 Kapital",
      desc: "Iqtidorli treyderlar o‘z cho‘ntagini xavf ostiga qo‘ymaydi. Atigi 100 000 so‘mlik saralash imtihonidan o‘tib, kompaniya kapitalini boshqarish imkoniyati."
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-[#060a16] border-t border-[rgba(120,180,255,0.14)] relative overflow-hidden text-[#eaf2ff]">
      {/* Background radial glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[radial-gradient(ellipse,rgba(40,110,255,0.12)_0%,transparent_70%)] -z-10" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <Reveal direction="up">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="ld-eyebrow">
              <span className="ld-live" />
              <span>NEGA AYNAN XORAZM FOREX?</span>
            </span>
            <h2 className="ld-h2">
              Kapital Boshqaruvining <span className="ld-pri">Kiber Standarti</span>
            </h2>
            <p className="text-[#8fa2c6] text-base sm:text-lg font-sans">
              Shubhali va’dalar emas, balki aniq raqamlar, MT5 nazorati va adolatli foyda taqsimoti tizimi.
            </p>
          </div>
        </Reveal>

        <div className="ld-bento mt-12">
          {features.map((f, i) => {
            const Icon = f.icon;
            const isWide = i === 0;
            return (
              <Reveal key={i} direction="up" delay={i * 80} className={isWide ? "lg:col-span-2" : ""}>
                <div className={`ld-card h-full flex flex-col justify-between ${isWide ? "!p-7 sm:!p-9" : "!p-6 sm:!p-7"}`}>
                  <div className="space-y-3.5">
                    <div className={`inline-flex p-3 rounded-2xl border ${f.color}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="ld-h3 !text-xl">
                      {f.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#8fa2c6] font-sans">
                      {f.desc}
                    </p>
                  </div>

                  {/* Feature Tags for the Wide Card */}
                  {f.tags && (
                    <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-[rgba(120,180,255,0.14)] mt-4">
                      {f.tags.map((tag) => (
                        <span key={tag} className="ld-badge !text-[10px] !py-0.5 !px-2.5">
                          {tag}
                        </span>
                      ))}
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
