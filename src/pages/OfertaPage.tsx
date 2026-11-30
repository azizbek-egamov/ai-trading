import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FileText,
  ShieldAlert,
  CheckCircle2,
  Clock,
  ArrowRight,
  TrendingUp,
  Coins,
  Radio,
  BookOpen,
  Users
} from 'lucide-react';

export const OfertaPage: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#06070a] text-[#e5e7eb] pb-24 selection:bg-[#ff2a44]/30 selection:text-white print:bg-white print:text-slate-900 oferta-print-root relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden print:hidden">
        <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-[#ff2a44]/10 blur-3xl animate-pulse" />
        <div className="absolute top-1/2 -right-32 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute bottom-10 left-10 h-80 w-80 rounded-full bg-[#ff2a44]/8 blur-3xl" />
      </div>

      {/* Main Container */}
      <div className="relative z-10 mx-auto max-w-5xl px-4 pt-10 sm:px-6 lg:px-8 space-y-10">
        
        {/* Printable Official Blank Header (hidden on web, visible only when printed) */}
        <div className="hidden print:block pb-6 mb-6 border-b-2 border-slate-900">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img src="/images/logo-white.png" alt="XF AI" className="h-14 w-14 object-contain filter invert" />
              <div>
                <h2 className="text-2xl font-black uppercase text-slate-900 tracking-tight font-['Unbounded',sans-serif]">
                  XF AI by XORAZM FOREX
                </h2>
                <p className="text-xs font-bold uppercase tracking-widest text-slate-700">
                  Trading Academy & Algorithmic Investment Ecosystem
                </p>
                <p className="text-[11px] text-slate-500 font-mono mt-0.5">
                  Rasmiy Platforma: ai.xorazmforex.uz | Tel: +998 97 560 06 00
                </p>
              </div>
            </div>
            <div className="text-right text-xs text-slate-700 font-mono leading-tight">
              <p><strong>Hujjat ID:</strong> XF-AI-OFR-2026/01</p>
              <p><strong>Kuchga kirish:</strong> 2026-yil</p>
              <p><strong>Holati:</strong> YURIDIK KUCHDA</p>
              <p><strong>Yurisdiksiya:</strong> O‘zbekiston Respublikasi</p>
            </div>
          </div>
        </div>

        {/* Page Hero Header */}
        <div className="rounded-3xl border border-[rgba(255,42,68,0.25)] bg-[#0d0f15]/90 backdrop-blur-xl p-6 sm:p-10 shadow-2xl relative overflow-hidden print:border-none print:p-0 print:bg-transparent">
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-48 h-48 bg-[#ff2a44]/10 rounded-full blur-2xl print:hidden pointer-events-none" />
          <div className="relative z-10 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#ff2a44]/35 bg-[#ff2a44]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#ff596f] print:text-slate-900 print:border-slate-300">
              <FileText className="h-3.5 w-3.5 text-[#ff2a44] print:text-slate-900" />
              <span>Rasmiy Huquqiy Hujjat va Ommaviy Oferta</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight font-['Unbounded',sans-serif] print:text-slate-900">
              Ommaviy Oferta va Foydalanish Shartlari
            </h1>

            <p className="text-sm sm:text-base text-[#9ca3af] max-w-3xl leading-relaxed print:text-slate-700 font-sans">
              XF AI (by XORAZM FOREX) ekotizimida sun'iy intellekt va algoritmik savdo xizmatlaridan foydalanish, umumiy savdo g‘aznasiga sarmoya kiritish, 50/50 daromad taqsimoti, treyderlar uchun 100 000 so‘mlik signallar va video ta'lim obunasi hamda moliyaviy xatarlar to‘g‘risida rasmiy ommaviy kelishuv.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-[#9ca3af] font-mono print:text-slate-600">
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#ff2a44] print:text-slate-600" />
                Hujjat tahriri: 2026-yil
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5 text-emerald-400 font-bold print:text-slate-900">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                Kuchda: To‘liq aktiv
              </span>
              <span>•</span>
              <span>Yurisdiksiya: O‘zbekiston Respublikasi</span>
            </div>
          </div>
        </div>

        {/* Tezkor Mundarija (Chop etishda yashiriladi) */}
        <div className="rounded-2xl border border-white/10 bg-[#0d0f15]/80 backdrop-blur-md p-4 print-hidden shadow-lg">
          <span className="text-xs font-bold uppercase tracking-wider text-[#9ca3af] block mb-3 font-mono">
            Mundarija (Bo‘limlarga tezkor o‘tish):
          </span>
          <div className="flex flex-wrap gap-2 text-xs">
            <a href="#sec-1" className="rounded-xl border border-white/10 bg-[#090b10] px-3 py-1.5 text-[#e5e7eb] hover:text-[#ff2a44] hover:border-[#ff2a44]/50 transition">1. Loyihaning Maqsadi</a>
            <a href="#sec-2" className="rounded-xl border border-amber-500/40 bg-amber-950/30 px-3 py-1.5 text-amber-300 hover:bg-amber-900/40 transition">2. Xatarlar Ogohlantirishi</a>
            <a href="#sec-3" className="rounded-xl border border-white/10 bg-[#090b10] px-3 py-1.5 text-[#e5e7eb] hover:text-[#ff2a44] hover:border-[#ff2a44]/50 transition">3. Shaffoflik & Natijalar Nazorati</a>
            <a href="#sec-4" className="rounded-xl border border-white/10 bg-[#090b10] px-3 py-1.5 text-[#e5e7eb] hover:text-[#ff2a44] hover:border-[#ff2a44]/50 transition">4. 50/50 Daromad Taqsimoti</a>
            <a href="#sec-5" className="rounded-xl border border-white/10 bg-[#090b10] px-3 py-1.5 text-[#e5e7eb] hover:text-[#ff2a44] hover:border-[#ff2a44]/50 transition">5. Signallar & Ta'lim (100 000 UZS)</a>
            <a href="#sec-6" className="rounded-xl border border-white/10 bg-[#090b10] px-3 py-1.5 text-[#e5e7eb] hover:text-[#ff2a44] hover:border-[#ff2a44]/50 transition">6. Sarmoya & Pul Yechish (Har Juma)</a>
            <a href="#sec-7" className="rounded-xl border border-white/10 bg-[#090b10] px-3 py-1.5 text-[#e5e7eb] hover:text-[#ff2a44] hover:border-[#ff2a44]/50 transition">7. Do'stlarni Taklif Qilish (5%)</a>
            <a href="#sec-8" className="rounded-xl border border-white/10 bg-[#090b10] px-3 py-1.5 text-[#e5e7eb] hover:text-[#ff2a44] hover:border-[#ff2a44]/50 transition">8. Xavfsizlik & Fors-major</a>
          </div>
        </div>

        {/* Sections Content */}
        <div className="space-y-8 text-sm leading-relaxed text-[#d1d5db] print:text-slate-800">
          
          {/* Section 1 */}
          <section id="sec-1" className="rounded-3xl border border-[rgba(255,42,68,0.2)] bg-[#0d0f15]/90 backdrop-blur-xl p-6 sm:p-8 space-y-4 shadow-xl print:border-slate-300 print:bg-transparent">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#ff2a44]/15 text-[#ff2a44] font-extrabold text-sm border border-[#ff2a44]/30 print:text-slate-900 print:border-slate-400">
                1
              </span>
              <h2 className="text-xl font-bold text-white print:text-slate-900 font-['Unbounded',sans-serif]">Loyihaning Bosh Maqsadi va Mohiyati</h2>
            </div>
            <div className="space-y-3 text-[#9ca3af] pl-0 sm:pl-11 print:text-slate-700 font-sans">
              <p>
                <strong>1.1.</strong> Ushbu platformaning bosh maqsadi — xalqaro moliya bozorlariga (Forex, oltin, xom-ashyo) qiziquvchi har bir foydalanuvchiga sun'iy intellekt (AI) va algoritmik tahlillar yordamida oddiy, shaffof va qulay muhit yaratishdir. Yangi boshlovchilarning turli firibgar (scam) va piramida sxemalarida adashib mablag‘ yo‘qotishlarining oldini olish asosiy burchimizdir.
              </p>
              <p>
                <strong>1.2.</strong> Platformada 2 ta aniq va lo‘nda yo‘nalish mavjud:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-[#e5e7eb]">
                <li><strong>Investorman yo‘nalishi:</strong> Sarmoya kiritib, umumiy savdolar foydasidan passiv ulush olish (50/50 taqsimot, haftalik juma to‘lovlari).</li>
                <li><strong>Treyderman yo‘nalishi:</strong> Atigi 100 000 so‘m obuna to‘lab, 10 kun davomida professional savdo signallari va video darsliklardan cheksiz foydalanish.</li>
              </ul>
            </div>
          </section>

          {/* Section 2: CRITICAL RISK WARNING */}
          <section id="sec-2" className="rounded-3xl border border-amber-500/40 bg-amber-950/20 backdrop-blur-xl p-6 sm:p-8 space-y-4 shadow-xl print:border-slate-400 print:bg-transparent">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30 print:text-slate-900">
                <ShieldAlert className="h-5 w-5 text-amber-400 print:text-slate-900" />
              </div>
              <h2 className="text-xl font-bold text-amber-300 print:text-slate-900 font-['Unbounded',sans-serif]">Moliyaviy Xatarlar va Kafolatlar Yo‘qligi (Risk Warning)</h2>
            </div>
            <div className="space-y-3 text-[#fbd38d] pl-0 sm:pl-11 print:text-slate-700 font-sans">
              <div className="rounded-2xl border border-amber-500/30 bg-[#090b10] p-4 shadow-inner print:border-slate-300 print:bg-transparent">
                <p className="text-amber-400 font-extrabold tracking-wide print:text-slate-900">
                  ⚠️ DIQQAT: FOYDA KAFOLATLANMAYDI!
                </p>
                <p className="text-xs sm:text-sm text-[#cbd5e1] mt-1 print:text-slate-600">
                  Xalqaro valyuta bozori (Forex), xom-ashyo va qimmatbaho metallar bozoridagi har qanday operatsiyalar yuqori darajadagi moliyaviy xatarlar (risklar) bilan bevosita bog‘liq.
                </p>
              </div>
              <p className="text-[#e2e8f0] print:text-slate-700">
                <strong>2.1.</strong> O‘tmishdagi ijobiy yoki yuqori rentabellik ko‘rsatkichlari kelajakda daromad bo‘lishini mutlaqo kafolatlamaydi. Bozor tebranishlari sababli foyda yoki zarar yuzaga kelishi mumkin.
              </p>
              <p className="text-[#e2e8f0] print:text-slate-700">
                <strong>2.2.</strong> Foydalanuvchi o‘zi kiritayotgan har bir mablag‘ riskini to‘liq o‘z zimmasiga olgan holda platformadan foydalanadi. Hech qanday qat'iy belgilangan (foizli) noqonuniy daromad va'da qilinmaydi.
              </p>
              <p className="text-[#e2e8f0] print:text-slate-700">
                <strong>2.3.</strong> Ishtirokchiga faqatgina o‘zi yo‘qotishga qodir bo‘lgan, kundalik hayotiga xavf tug‘dirmaydigan erkin mablag‘lar bilan ishtirok etish qat'iy tavsiya etiladi.
              </p>
            </div>
          </section>

          {/* Section 3 */}
          <section id="sec-3" className="rounded-3xl border border-[rgba(255,42,68,0.2)] bg-[#0d0f15]/90 backdrop-blur-xl p-6 sm:p-8 space-y-4 shadow-xl print:border-slate-300 print:bg-transparent">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#ff2a44]/15 text-[#ff2a44] font-extrabold text-sm border border-[#ff2a44]/30 print:text-slate-900">
                3
              </span>
              <h2 className="text-xl font-bold text-white print:text-slate-900 font-['Unbounded',sans-serif]">To‘liq Shaffoflik va Natijalar Nazorati</h2>
            </div>
            <div className="space-y-3 text-[#9ca3af] pl-0 sm:pl-11 print:text-slate-700 font-sans">
              <p>
                <strong>3.1.</strong> XF AI platformasi to‘liq ochiqlik va shaffoflik asosida ishlaydi. Har bir ro‘yxatdan o‘tgan ishtirokchi o‘z shaxsiy kabinetida joriy balans, umumiy savdolar natijasi, kunlik va haftalik daromadlarni real vaqtda kuzatib borish imkoniyatiga ega.
              </p>
              <p>
                <strong>3.2.</strong> Platformada amalga oshirilgan har bir tranzaksiya, depozit, pul yechish va daromad taqsimoti shaxsiy kabinetdagi «Operatsiyalar» bo‘limida qayd etiladi.
              </p>
            </div>
          </section>

          {/* Section 4 */}
          <section id="sec-4" className="rounded-3xl border border-[rgba(255,42,68,0.2)] bg-[#0d0f15]/90 backdrop-blur-xl p-6 sm:p-8 space-y-4 shadow-xl print:border-slate-300 print:bg-transparent">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300 font-extrabold text-sm border border-emerald-500/30 print:text-slate-900">
                4
              </span>
              <h2 className="text-xl font-bold text-white print:text-slate-900 font-['Unbounded',sans-serif]">Umumiy G‘azna Savdolari va 50/50 Daromad Taqsimoti</h2>
            </div>
            <div className="space-y-3 text-[#9ca3af] pl-0 sm:pl-11 print:text-slate-700 font-sans">
              <p>
                <strong>4.1.</strong> Investor tomonidan kiritilgan barcha mablag‘lar umumiy savdo g‘aznasiga birlashtiriladi va professional algoritmik savdolarda ishtirok etadi.
              </p>
              <p>
                <strong>4.2. 50/50 Foyda Taqsimoti:</strong> Amalga oshirilgan barcha ijobiy savdolardan olingan sof foydaning <strong>50% qismi platforma boshqaruv komissiyasi</strong> sifatida olinadi, qolgan <strong>50% qismi esa barcha investorlar o‘rtasida</strong> ularning kiritgan mablag‘ ulushiga proporsional tarzda taqsimlanadi.
              </p>
              <p>
                <strong>4.3.</strong> Treyder zarar qilgan yoki savdo bo‘lmagan davrlarda hech qanday qo‘shimcha komissiya olinmaydi. Foyda faqat ijobiy natijaga erishilgandagina taqsimlanadi.
              </p>
            </div>
          </section>

          {/* Section 5 */}
          <section id="sec-5" className="rounded-3xl border border-[rgba(255,42,68,0.2)] bg-[#0d0f15]/90 backdrop-blur-xl p-6 sm:p-8 space-y-4 shadow-xl print:border-slate-300 print:bg-transparent">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#ff2a44]/20 text-[#ff596f] font-extrabold text-sm border border-[#ff2a44]/35 print:text-slate-900">
                5
              </span>
              <h2 className="text-xl font-bold text-white print:text-slate-900 font-['Unbounded',sans-serif]">100 000 so‘mlik Signallar va Ta'lim Obunasi Qoidalari</h2>
            </div>
            <div className="space-y-3 text-[#9ca3af] pl-0 sm:pl-11 print:text-slate-700 font-sans">
              <p>
                <strong>5.1.</strong> Mustaqil savdo qilmoqchi bo‘lgan treyderlar bir martalik <strong>100 000 so‘m</strong> to‘lov badali orqali 10 kunlik to‘liq obunaga ega bo‘ladilar.
              </p>
              <p>
                <strong>5.2. Obuna tarkibi:</strong>
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-[#e5e7eb]">
                <li>Kunlik jonli savdo signallari (XAUUSD oltin, Forex asosiy juftliklar bo‘yicha aniq TP/SL nuqtalari).</li>
                <li>Treyding asoslari, texnik tahlil, strategiyalar va risk menejmenti bo‘yicha to‘liq video darsliklar.</li>
                <li>Shaxsiy kabinet va statistik tahlillar.</li>
              </ul>
              <p>
                <strong>5.3.</strong> 100 000 so‘mlik obuna badali xizmatdan foydalanish davri boshlangandan so‘ng qaytarilmaydi (Non-refundable service fee).
              </p>
            </div>
          </section>

          {/* Section 6 */}
          <section id="sec-6" className="rounded-3xl border border-[rgba(255,42,68,0.2)] bg-[#0d0f15]/90 backdrop-blur-xl p-6 sm:p-8 space-y-4 shadow-xl print:border-slate-300 print:bg-transparent">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-purple-500/20 text-purple-300 font-extrabold text-sm border border-purple-500/30 print:text-slate-900">
                6
              </span>
              <h2 className="text-xl font-bold text-white print:text-slate-900 font-['Unbounded',sans-serif]">Sarmoya Kiritish va Pul Yechish Tartibi (Har Juma)</h2>
            </div>
            <div className="space-y-3 text-[#9ca3af] pl-0 sm:pl-11 print:text-slate-700 font-sans">
              <p>
                <strong>6.1. Sarmoya Kiritish:</strong> Foydalanuvchi platformada ko‘rsatilgan rasmiy Uzcard/Humo kartasiga so‘mda to‘lov qilib, to‘lov chekini yuklaydi. Markaziy Bank (CBU) kursi bo‘yicha ekvivalent USD hisoblanadi va admin tasdiqlagach darhol hisobga tushadi.
              </p>
              <p>
                <strong>6.2. Pul Yechish:</strong> Investor ishlab topgan daromadlarini <strong>har haftaning juma kunida</strong> shaxsiy kabinet orqali bank kartasiga yechib olish arizasini jo‘natishi mumkin. Barcha to‘lovlar investor ko‘rsatgan O‘zbekiston bank kartasiga milliy valyutada o‘tkazib beriladi.
              </p>
              <p>
                <strong>6.3.</strong> Xavfsizlik maqsadida arizalar tartib bo‘yicha tekshirilib, 1 ish kuni ichida amalga oshiriladi.
              </p>
            </div>
          </section>

          {/* Section 7 */}
          <section id="sec-7" className="rounded-3xl border border-[rgba(255,42,68,0.2)] bg-[#0d0f15]/90 backdrop-blur-xl p-6 sm:p-8 space-y-4 shadow-xl print:border-slate-300 print:bg-transparent">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#ff2a44]/20 text-[#ff596f] font-extrabold text-sm border border-[#ff2a44]/35 print:text-slate-900">
                7
              </span>
              <h2 className="text-xl font-bold text-white print:text-slate-900 font-['Unbounded',sans-serif]">Do‘stlarni Taklif Qilish (Referal) Dasturi (5% Ulush)</h2>
            </div>
            <div className="space-y-3 text-[#9ca3af] pl-0 sm:pl-11 print:text-slate-700 font-sans">
              <p>
                <strong>7.1.</strong> Har bir ro‘yxatdan o‘tgan foydalanuvchi o‘zining shaxsiy referal ssilkasi va kodiga ega bo‘ladi.
              </p>
              <p>
                <strong>7.2.</strong> Siz taklif qilgan yangi do‘stingiz yoki investor platformada foyda bilan chiqqanida, uning <strong>ishlab topgan sof foydasidan 5% miqdorida</strong> sizning hisobingizga doimiy hamkorlik bonusi sifatida avtomatik o‘tkaziladi.
              </p>
              <p>
                <strong>7.3.</strong> Referal bonusi do‘stingizning asosiy kapitalidan emas, faqatgina ishlab topilgan daromaddan beriladi.
              </p>
            </div>
          </section>

          {/* Section 8 */}
          <section id="sec-8" className="rounded-3xl border border-[rgba(255,42,68,0.2)] bg-[#0d0f15]/90 backdrop-blur-xl p-6 sm:p-8 space-y-4 shadow-xl print:border-slate-300 print:bg-transparent">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-700 text-slate-300 font-extrabold text-sm border border-white/10 print:text-slate-900">
                8
              </span>
              <h2 className="text-xl font-bold text-white print:text-slate-900 font-['Unbounded',sans-serif]">Xavfsizlik, Fors-major va Nizolarni Hal Qilish</h2>
            </div>
            <div className="space-y-3 text-[#9ca3af] pl-0 sm:pl-11 print:text-slate-700 font-sans">
              <p>
                <strong>8.1.</strong> Foydalanuvchi o‘z hisobi login va parolini uchinchi shaxslarga bermaslik majburiyatini oladi.
              </p>
              <p>
                <strong>8.2.</strong> Xalqaro moliya bozorlaridagi favqulodda hodisalar (global iqtisodiy krizislar, bank tizimlari uzilishlari, brokerlik infratuzilmasidagi global nosozliklar) fors-major holatlari hisoblanadi.
              </p>
              <p>
                <strong>8.3.</strong> Barcha nizolar va tushunmovchiliklar o‘zaro muzokaralar orqali hamda O‘zbekiston Respublikasi amaldagi qonunchiligi doirasida hal qilinadi.
              </p>
            </div>
          </section>

        </div>

        {/* Printable Official Seal & Signature (hidden on web, visible only when printed) */}
        <div className="hidden print:block mt-10 pt-6 border-t-2 border-slate-900 break-inside-avoid">
          <div className="grid grid-cols-2 gap-8 text-xs text-slate-900">
            <div>
              <p className="font-bold uppercase tracking-wider mb-1">Xizmat ko‘rsatuvchi ma'muriyat:</p>
              <p className="font-semibold text-sm">«XORAZM FOREX» Ekotizimi</p>
              <p className="text-slate-600 mt-1">Bosh boshqaruvchi: Sardorbek Vaisov</p>
              <div className="mt-10 pt-2 border-t border-slate-400 w-48 text-center text-[10px] text-slate-600 font-mono">
                (Imzo va M.O‘. muhr o‘rni)
              </div>
            </div>
            <div>
              <p className="font-bold uppercase tracking-wider mb-1">Foydalanuvchi / Ishtirokchi:</p>
              <p className="text-slate-700 leading-relaxed">
                Platformada ro‘yxatdan o‘tish va mazkur ofertani qabul qilish orqali foydalanuvchi barcha shartlarni to‘liq tasdiqlagan va elektron imzolagan hisoblanadi.
              </p>
              <p className="font-mono text-[11px] text-slate-600 mt-3">
                Asos: O‘zbekiston Respublikasi FK 367-370-moddalari
              </p>
            </div>
          </div>
        </div>

        {/* Bottom CTA Acceptance Card (Chop etishda yashiriladi) */}
        <div className="rounded-3xl border border-[rgba(255,42,68,0.25)] bg-[#0d0f15]/95 backdrop-blur-xl p-8 text-center space-y-4 shadow-2xl print-hidden">
          <h3 className="text-xl sm:text-2xl font-black text-white font-['Unbounded',sans-serif]">
            Shartlar bilan to‘liq tanishib chiqdingizmi?
          </h3>
          <p className="text-xs sm:text-sm text-[#9ca3af] max-w-xl mx-auto font-sans leading-relaxed">
            Platformada ro‘yxatdan o‘tish, sarmoya kiritish yoki signallardan foydalanish orqali siz yuqoridagi barcha shartlarni to‘liq qabul qilgan hisoblanasiz.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => navigate('/')}
              className="rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 px-6 py-3 text-xs font-bold text-white transition cursor-pointer shadow-inner"
            >
              Asosiy Sahifaga O‘tish
            </button>
            <button
              onClick={() => {
                navigate('/');
                setTimeout(() => {
                  window.dispatchEvent(new CustomEvent('open-auth-modal', { detail: 'register' }));
                }, 100);
              }}
              className="rounded-xl bg-gradient-to-r from-[#ff2a44] to-[#d60029] hover:from-[#ff4158] hover:to-[#ff2a44] px-6 py-3 text-xs font-bold text-white shadow-lg shadow-[#ff2a44]/30 transition cursor-pointer flex items-center gap-2"
            >
              <span>Hisob Ochish (Ro‘yxatdan O‘tish)</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
