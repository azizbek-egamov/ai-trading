import React from 'react';
import { Reveal } from './Reveal';
import {
  ShieldCheck,
  TrendingUp,
  CreditCard,
  Zap,
  Radio,
  BookOpen
} from 'lucide-react';

export const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: ShieldCheck,
      color: "text-[#ff2a44] bg-[#ff2a44]/15 border-[#ff2a44]/30",
      title: "Real-vaqt Shaffofligi",
      desc: "Hech qanday yashirin narsa yo‘q. Shaxsiy kabinetingizda har bir bitim, kunlik va haftalik daromadlarni to‘g‘ridan-to‘g‘ri kuzatasiz.",
      tags: ["Shaffoflik", "Jonli Natijalar", "Zero Delay"]
    },
    {
      icon: TrendingUp,
      color: "text-emerald-400 bg-emerald-500/15 border-emerald-500/30",
      title: "50/50 Sof Daromad Taqsimoti",
      desc: "Faqatgina savdolar ijobiy natija berganida sof foydadan 50% komissiya olinadi, qolgan 50% esa to‘liq investorlar balansiga tushadi."
    },
    {
      icon: CreditCard,
      color: "text-[#ff596f] bg-[#ff2a44]/15 border-[#ff2a44]/30",
      title: "Uzcard & Humo To‘lovlari",
      desc: "O‘zbekiston milliy kartalari orqali to‘g‘ridan-to‘g‘ri hisobni to‘ldirish va har juma kuni daromadni bank kartangizga yechib olish."
    },
    {
      icon: Radio,
      color: "text-[#ff2a44] bg-[#ff2a44]/15 border-[#ff2a44]/30",
      title: "Jonli Savdo Signallari",
      desc: "Kunlik XAUUSD va Forex signallari orqali aniq Stop Loss va Take Profit nuqtalarini qo‘llab mustaqil foyda olish imkoniyati."
    },
    {
      icon: BookOpen,
      color: "text-purple-400 bg-purple-500/15 border-purple-500/30",
      title: "Video Ta'lim Kurslari",
      desc: "Noldan professional darajagacha bo‘lgan amaliy video darsliklar: bozor qoidalari, texnik tahlil, strategiya va risk menejmenti."
    },
    {
      icon: Zap,
      color: "text-amber-400 bg-amber-400/15 border-amber-400/30",
      title: "5% Doimiy Hamkorlik Bonusi",
      desc: "Do‘stlaringizni taklif qiling va ularning ishlab topgan sof foydasidan doimiy 5% ulushni o‘z hisobingizga qabul qilib boring."
    }
  ];

  return (
    <section className="py-14 sm:py-20 bg-[#06070a] border-t border-white/10 relative overflow-hidden text-white">
      {/* Background radial glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[radial-gradient(ellipse,rgba(255,42,68,0.08)_0%,transparent_70%)] -z-10" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <Reveal direction="up">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
            <span className="inline-block text-xs font-mono font-bold uppercase tracking-widest text-[#ff2a44]">
              // Afzalliklar //
            </span>
            <h2 className="text-2xl sm:text-4xl font-black font-['Unbounded',sans-serif] text-white tracking-tight">
              Nega aynan XF AI?
            </h2>
            <p className="text-xs sm:text-sm text-[#9ca3af] font-sans">
              Shaffof, ishonchli va zamonaviy moliyaviy texnologiyalar ekotizimi
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <Reveal key={idx} direction="up" delay={idx * 50}>
                <div className="h-full rounded-2xl border border-[rgba(255,42,68,0.2)] bg-[#0d0f15]/90 backdrop-blur-xl p-5 sm:p-6 flex flex-col justify-between shadow-lg hover:border-[#ff2a44]/50 transition duration-300">
                  <div>
                    <div className={`flex h-11 w-11 items-center justify-center rounded-xl border mb-4 ${feat.color}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold font-['Unbounded',sans-serif] text-white mb-2">
                      {feat.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#9ca3af] leading-relaxed font-sans">
                      {feat.desc}
                    </p>
                  </div>
                  {feat.tags && (
                    <div className="flex flex-wrap gap-1.5 pt-4 mt-4 border-t border-white/10">
                      {feat.tags.map((tag, tIdx) => (
                        <span key={tIdx} className="rounded-md bg-white/5 px-2 py-0.5 text-[10px] font-mono text-[#9ca3af]">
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
