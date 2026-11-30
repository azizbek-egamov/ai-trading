import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "XF AI qanday ishlaydi?",
      a: "Sun'iy intellekt bozor holatini 24/7 rejimida chuqur tahlil qiladi va eng yuqori ehtimolli savdo imkoniyatlarini aniqlaydi. Treyderlar aniq signallardan foydalanib mustaqil savdo qiladi, investorlar esa mablag'ini umumiy savdo g'aznasiga yo'naltirib passiv daromad oladi."
    },
    {
      q: "Treyderlar uchun 100 000 so'mlik to'lov nima beradi?",
      a: "Har 10 kunga 100 000 so'mlik to'lov orqali siz kunlik eksklyuziv savdo signallariga (XAUUSD, Forex), professional video darsliklarga va shaxsiy tahliliy kabinetga to'liq kirish huquqini olasiz."
    },
    {
      q: "Investor sifatida qanday daromad olaman?",
      a: "Siz kiritgan sarmoya umumiy g'aznaga qo'shiladi. Professional AI algoritmlarimiz boshqaruvidagi savdolardan kuniga o'rtacha $50 – $150 daromad taqsimlanadi. Barcha natijalar kabinetingizda real vaqtda ko'rsatiladi."
    },
    {
      q: "Pulni qachon va qanday yechib olish mumkin?",
      a: "Mablag'ingiz va yig'ilgan daromadni haftaning har juma kuni o'zingizning Uzcard yoki Humo kartangizga so'rov orqali to'g'ridan-to'g'ri yechib olishingiz mumkin."
    },
    {
      q: "Do'stlarni taklif etish (Referal) qanday ishlaydi?",
      a: "Kabinetingizdagi shaxsiy taklif havolasi orqali do'stlaringizni taklif qiling. Har bir taklif etilgan do'stingiz platformada ishlagan sof daromadidan sizga 5% doimiy ulush avtomatik tarzda to'lanadi!"
    }
  ];

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="relative py-14 sm:py-20 bg-[#06070a] border-t border-white/10 text-white">
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 bottom-0 -translate-x-1/2 w-full max-w-4xl h-[250px] bg-[radial-gradient(ellipse_at_bottom,rgba(255,42,68,0.08)_0%,transparent_70%)]" />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 z-10">
        
        {/* Title */}
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(255,42,68,0.3)] bg-[#12141c] px-3.5 py-1 text-xs font-mono font-semibold text-[#ff596f]">
            <HelpCircle className="h-3.5 w-3.5 text-[#ff2a44]" />
            <span>Ko'p Beriladigan Savollar</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black font-['Unbounded',sans-serif] text-white tracking-tight">
            Barcha Savollaringizga Aniq Javoblar
          </h2>
          <p className="text-xs sm:text-sm text-[#9ca3af] font-sans">
            Oddiy, shaffof va hech qanday yashirin shartlarsiz.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-3.5">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden bg-[#0d0f15]/90 backdrop-blur-xl ${
                  isOpen
                    ? 'border-[#ff2a44]/60 shadow-[0_4px_25px_rgba(255,42,68,0.15)]'
                    : 'border-white/10 hover:border-white/20'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="w-full flex items-center justify-between p-5 text-left text-xs sm:text-sm font-bold text-white hover:text-[#ff596f] transition cursor-pointer font-sans"
                >
                  <span>{faq.q}</span>
                  <div
                    className={`flex h-7 w-7 items-center justify-center rounded-full bg-white/5 text-[#9ca3af] shrink-0 ml-3 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 bg-[#ff2a44]/20 text-[#ff2a44]' : ''
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#9ca3af] leading-relaxed border-t border-white/5 font-sans animate-fade-in">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
