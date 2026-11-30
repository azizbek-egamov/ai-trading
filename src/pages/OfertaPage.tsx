import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FileText,
  ShieldAlert,
  CheckCircle2,
  Clock
} from 'lucide-react';

export const OfertaPage: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#060a16] text-[#eaf2ff] pb-24 selection:bg-cyan-500/30 selection:text-white print:bg-white print:text-slate-900 oferta-print-root relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden print:hidden">
        <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl animate-pulse" />
        <div className="absolute top-1/2 -right-32 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute bottom-10 left-10 h-80 w-80 rounded-full bg-blue-600/10 blur-3xl" />
      </div>



      {/* Main Container */}
      <div className="relative z-10 mx-auto max-w-5xl px-4 pt-10 sm:px-6 lg:px-8 space-y-10">
        
        {/* ============================================================== */}
        {/* FAQAT QOG'OZGA CHOP ETILGANDA KO'RINUVCHI RASMIY BLANK BOSHI   */}
        {/* ============================================================== */}
        <div className="hidden print:block pb-6 mb-6 border-b-2 border-slate-900">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img src="/images/logo-white.png" alt="XORAZM FOREX" className="h-14 w-14 object-contain filter invert" />
              <div>
                <h2 className="text-2xl font-black uppercase text-slate-900 tracking-tight">XORAZM FOREX</h2>
                <p className="text-xs font-bold uppercase tracking-widest text-slate-700">Trading Academy & Investment Fund</p>
                <p className="text-[11px] text-slate-500 font-mono mt-0.5">Rasmiy Platforma: xorazmforex.uz | Tel: +998 97 560 06 00</p>
              </div>
            </div>
            <div className="text-right text-xs text-slate-700 font-mono leading-tight">
              <p><strong>Hujjat ID:</strong> XF-OFR-2026/01</p>
              <p><strong>Kuchga kirish:</strong> 24.11.2026</p>
              <p><strong>Holati:</strong> YURIDIK KUCHDA</p>
              <p><strong>Yurisdiksiya:</strong> O‘zbekiston Respublikasi</p>
            </div>
          </div>
        </div>

        {/* Page Hero Header */}
        <div className="rounded-3xl border border-white/10 bg-[#0c1427]/80 backdrop-blur-xl p-6 sm:p-10 shadow-2xl relative overflow-hidden print:border-none print:p-0 print:bg-transparent">
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-48 h-48 bg-cyan-500/10 rounded-full blur-2xl print:hidden pointer-events-none" />
          <div className="relative z-10 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-950/40 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-cyan-300 print:text-slate-900 print:border-slate-300">
              <FileText className="h-3.5 w-3.5 text-cyan-400 print:text-slate-900" />
              <span>Rasmiy Huquqiy Hujjat va Ommaviy Kelishuv</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight font-['Unbounded',sans-serif] print:text-slate-900">
              Ommaviy Oferta va Foydalanish Shartlari
            </h1>

            <p className="text-sm sm:text-base text-[#a3b8d8] max-w-3xl leading-relaxed print:text-slate-700">
              Xorazm Forex (XF CopyTrade & Prop-Trading) ekotizimida xizmatlardan foydalanish, investitsiya Units va dinamik NAV hisob-kitoblari, 50/50 daromad taqsimoti, 100 000 so‘mlik saralash imtihoni hamda moliyaviy xatarlar to‘g‘risida rasmiy ommaviy kelishuv.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-[#7e95b7] font-mono print:text-slate-600">
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-cyan-400 print:text-slate-600" />
                Hujjat tahriri: 2026-yil 24-noyabr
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
        <div className="rounded-2xl border border-white/10 bg-[#0c1427]/70 backdrop-blur-md p-4 print-hidden shadow-lg">
          <span className="text-xs font-bold uppercase tracking-wider text-[#a3b8d8] block mb-3 font-mono">
            Mundarija (Bo‘limlarga tezkor o‘tish):
          </span>
          <div className="flex flex-wrap gap-2 text-xs">
            <a href="#sec-1" className="rounded-xl border border-white/10 bg-[#080d1a] px-3 py-1.5 text-[#d6e3f8] hover:text-cyan-300 hover:border-cyan-500/40 transition">1. Loyihaning Maqsadi</a>
            <a href="#sec-2" className="rounded-xl border border-amber-500/40 bg-amber-950/30 px-3 py-1.5 text-amber-300 hover:bg-amber-900/40 transition">2. Xatarlar Ogohlantirishi</a>
            <a href="#sec-3" className="rounded-xl border border-white/10 bg-[#080d1a] px-3 py-1.5 text-[#d6e3f8] hover:text-cyan-300 hover:border-cyan-500/40 transition">3. MT5 Shaffofligi</a>
            <a href="#sec-4" className="rounded-xl border border-white/10 bg-[#080d1a] px-3 py-1.5 text-[#d6e3f8] hover:text-cyan-300 hover:border-cyan-500/40 transition">4. 50/50 Taqsimot & HWM</a>
            <a href="#sec-5" className="rounded-xl border border-white/10 bg-[#080d1a] px-3 py-1.5 text-[#d6e3f8] hover:text-cyan-300 hover:border-cyan-500/40 transition">5. Prop Imtihon Qoidalari</a>
            <a href="#sec-6" className="rounded-xl border border-white/10 bg-[#080d1a] px-3 py-1.5 text-[#d6e3f8] hover:text-cyan-300 hover:border-cyan-500/40 transition">6. P2P Depozit & Pul Yechish</a>
            <a href="#sec-7" className="rounded-xl border border-white/10 bg-[#080d1a] px-3 py-1.5 text-[#d6e3f8] hover:text-cyan-300 hover:border-cyan-500/40 transition">7. Hamkorlik (5%)</a>
            <a href="#sec-8" className="rounded-xl border border-white/10 bg-[#080d1a] px-3 py-1.5 text-[#d6e3f8] hover:text-cyan-300 hover:border-cyan-500/40 transition">8. Xavfsizlik & Fors-major</a>
          </div>
        </div>

        {/* Sections Content */}
        <div className="space-y-8 text-sm leading-relaxed text-[#c0d3ee] print:text-slate-800">
          
          {/* Section 1 */}
          <section id="sec-1" className="rounded-3xl border border-white/10 bg-[#0c1427]/80 backdrop-blur-xl p-6 sm:p-8 space-y-4 shadow-xl print:border-slate-300 print:bg-transparent">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-300 font-extrabold text-sm border border-cyan-500/30 print:text-slate-900 print:border-slate-400">
                1
              </span>
              <h2 className="text-xl font-bold text-white print:text-slate-900 font-['Unbounded',sans-serif]">Loyihaning Bosh Maqsadi va Mohiyati</h2>
            </div>
            <div className="space-y-3 text-[#a3b8d8] pl-0 sm:pl-11 print:text-slate-700">
              <p>
                <strong>1.1.</strong> Ushbu platformaning bosh maqsadi — O‘zbekiston va xalqaro miqyosda moliyaviy bozorlarga qiziquvchi yangi boshlovchilarning turli noqonuniy, firibgar (scam) va piramida loyihalarida adashib yurmasliklarini, sohani tushunib-tushunmas shaxsiy pullarini yo‘qotmasliklarini ta’minlashdir.
              </p>
              <p>
                <strong>1.2.</strong> Agar foydalanuvchida treyding sohasiga chinakam qiziqish bo‘lsayu, mustaqil savdo qilishni hali to‘liq o‘rganmagan bo‘lsa, Xorazm Forex servislarimiz orqali professional Master Account savdo jarayonlarida to‘liq shaffoflik va adolatli shartlar asosida ishtirok etishi mumkin.
              </p>
              <p>
                <strong>1.3.</strong> Loyiha har bir ishtirokchiga shaxsiy hisob-kitoblar, jonli MT5 auditi va erkin mablag‘ boshqaruvi imkoniyatini taqdim etadi.
              </p>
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
            <div className="space-y-3 text-[#fbd38d] pl-0 sm:pl-11 print:text-slate-700">
              <div className="rounded-2xl border border-amber-500/30 bg-[#0a1022]/80 p-4 shadow-inner print:border-slate-300 print:bg-transparent">
                <p className="text-amber-400 font-extrabold tracking-wide print:text-slate-900">
                  ⚠️ DIQQAT: FOYDA KAFOLATLANMAYDI!
                </p>
                <p className="text-xs sm:text-sm text-[#cbd5e1] mt-1 print:text-slate-600">
                  Xalqaro valyuta bozori (Forex), xom-ashyo va qimmatbaho metallar bozoridagi har qanday operatsiyalar yuqori darajadagi moliyaviy xatarlar (risklar) bilan bevosita bog‘liq.
                </p>
              </div>
              <p className="text-[#e2e8f0] print:text-slate-700">
                <strong>2.1.</strong> O‘tmishdagi ijobiy yoki yuqori rentabellik ko‘rsatkichlari kelajakda daromad bo‘lishini mutlaqo kafolatlamaydi. Bozor tebranishlari natijasida fond balansi pasayishi yoki zarar ko‘rishi mumkin.
              </p>
              <p className="text-[#e2e8f0] print:text-slate-700">
                <strong>2.2.</strong> Foydalanuvchi o‘zi kiritayotgan har bir so‘m yoki dollar mablag‘ining riskini to‘liq o‘z zimmasiga olgan holda platformaga qo‘shiladi. Hech qanday qat'iy belgilangan (foizli) daromad va'da qilinmaydi.
              </p>
              <p className="text-[#e2e8f0] print:text-slate-700">
                <strong>2.3.</strong> Ishtirokchiga faqatgina o‘zi yo‘qotishga qodir bo‘lgan, kundalik hayotiga xavf tug‘dirmaydigan erkin mablag‘lar bilan ishtirok etish qat'iy tavsiya etiladi.
              </p>
            </div>
          </section>

          {/* Section 3 */}
          <section id="sec-3" className="rounded-3xl border border-white/10 bg-[#0c1427]/80 backdrop-blur-xl p-6 sm:p-8 space-y-4 shadow-xl print:border-slate-300 print:bg-transparent">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-300 font-extrabold text-sm border border-cyan-500/30 print:text-slate-900">
                3
              </span>
              <h2 className="text-xl font-bold text-white print:text-slate-900 font-['Unbounded',sans-serif]">To‘liq Shaffoflik va MT5 Investor Paroli</h2>
            </div>
            <div className="space-y-3 text-[#a3b8d8] pl-0 sm:pl-11 print:text-slate-700">
              <p>
                <strong>3.1.</strong> Xorazm Forex platformasi «yopiq quti» rejimida ishlamaydi. Har bir ro‘yxatdan o‘tgan investor o‘z shaxsiy kabinetida ko‘rsatilgan <strong>Alpari MT5 Investor Paroli</strong> orqali Sardorbek Vaisovning savdo hisobiga ulanish va har bir ochilgan yoki yopilgan bitimni jonli nazorat qilish huquqiga ega.
              </p>
              <p>
                <strong>3.2.</strong> Sayt kabinetidagi har bir sessiya natijasi MT5 terminalidagi Deal Ticket raqamlari bilan 100% mutanosib bo‘ladi va idempotency qoidalariga asosan tekshirib boriladi.
              </p>
            </div>
          </section>

          {/* Section 4 */}
          <section id="sec-4" className="rounded-3xl border border-white/10 bg-[#0c1427]/80 backdrop-blur-xl p-6 sm:p-8 space-y-4 shadow-xl print:border-slate-300 print:bg-transparent">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300 font-extrabold text-sm border border-emerald-500/30 print:text-slate-900">
                4
              </span>
              <h2 className="text-xl font-bold text-white print:text-slate-900 font-['Unbounded',sans-serif]">Umumiy G‘azna Savdolari, NAV va 50/50 Daromad Taqsimoti</h2>
            </div>
            <div className="space-y-3 text-[#a3b8d8] pl-0 sm:pl-11 print:text-slate-700">
              <p>
                <strong>4.1.</strong> Umumiy g‘aznadagi savdolar hozirda to‘liq <strong>faol (aktiv)</strong>. Har qanday ro‘yxatdan o‘tgan ishtirokchi mablag‘ kiritishi mumkin. Kiritilgan summa joriy NAV (Net Asset Value) qiymati bo‘yicha <strong>Investment Units</strong>ga aylanadi.
              </p>
              <p>
                <strong>4.2. Adolatli NAV qoidasi:</strong> Yangi qo‘shilgan investorlar eski investorlarning avvalgi davrlarda ishlab topgan foydasiga sherik bo‘lmaydi. Har kim o‘z mablag‘i kiritilgan lahzadan boshlab o‘zgaruvchi natijalarda ishtirok etadi.
              </p>
              <p>
                <strong>4.3. 50/50 Taqsimot:</strong> Har bir ijobiy savdo sessiyasida ishlab topilgan sof foydaning <strong>50% qismi XF jamoasi va treyderiga</strong> boshqaruv komissiyasi sifatida, <strong>50% qismi esa barcha investorlar orasida</strong> ularning units ulushiga proporsional tarzda avtomatik taqsimlanadi.
              </p>
              <p>
                <strong>4.4. High Water Mark (HWM) Kafolati:</strong> Agar sessiyada zarar yuzaga kelsa, XF komissiyasi = 0$ bo‘ladi. Keyingi tiklanish davrida fond kapitali avvalgi cho‘qqisiga (HWM) yetmaguncha ishlab topilgan daromadning 100% qismi investorlar hisobiga o‘tadi (XF takroran komissiya olmaydi).
              </p>
            </div>
          </section>

          {/* Section 5 */}
          <section id="sec-5" className="rounded-3xl border border-white/10 bg-[#0c1427]/80 backdrop-blur-xl p-6 sm:p-8 space-y-4 shadow-xl print:border-slate-300 print:bg-transparent">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-500/20 text-amber-300 font-extrabold text-sm border border-amber-500/30 print:text-slate-900">
                5
              </span>
              <h2 className="text-xl font-bold text-white print:text-slate-900 font-['Unbounded',sans-serif]">100 000 so‘mlik Prop Saralash Imtihoni Qoidalari</h2>
            </div>
            <div className="space-y-3 text-[#a3b8d8] pl-0 sm:pl-11 print:text-slate-700">
              <p>
                <strong>5.1.</strong> O‘z savdo qobiliyatini sinab ko‘rmoqchi bo‘lgan iqtidorli treyderlar bir martalik 100 000 so‘m imtihon badalini to‘lab saralashdan o‘tishlari mumkin. To‘lov cheki admin tomonidan tasdiqlangach, foydalanuvchi kabinetiga $10,000 lik Alpari MT5 Demo login va paroli beriladi.
              </p>
              <p>
                <strong>5.2. Qoidalar va chegaralar:</strong>
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-[#cbd5e1] print:text-slate-600">
                <li><strong>Foyda maqsadi (Profit Target): +9%</strong> ($900 foyda qilib balansni $10,900 ga yetkazish) — Maqsadga erishilganda rasmiy XF Sertifikati beriladi va real savdo kapitali ajratiladi.</li>
                <li><strong>Kunlik maksimal zarar (Daily Drawdown): 4%</strong> ($400 dan ortiq bir kunlik yo‘qotish) — Imtihon bekor qilinadi (FAILED).</li>
                <li><strong>Umumiy maksimal zarar (Max Drawdown): 6%</strong> (Equity $9,400 dan pastga tushsa) — Imtihon bekor qilinadi (FAILED).</li>
              </ul>
              <p>
                <strong>5.3.</strong> 100 000 so‘mlik to‘lov badali qoidalar buzilgan yoki imtihondan o‘ta olinmagan taqdirda qaytarilmaydi (Non-refundable fee).
              </p>
            </div>
          </section>

          {/* Section 6 */}
          <section id="sec-6" className="rounded-3xl border border-white/10 bg-[#0c1427]/80 backdrop-blur-xl p-6 sm:p-8 space-y-4 shadow-xl print:border-slate-300 print:bg-transparent">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-purple-500/20 text-purple-300 font-extrabold text-sm border border-purple-500/30 print:text-slate-900">
                6
              </span>
              <h2 className="text-xl font-bold text-white print:text-slate-900 font-['Unbounded',sans-serif]">P2P Kassa, Depozit va Pul Yechish Tartibi</h2>
            </div>
            <div className="space-y-3 text-[#a3b8d8] pl-0 sm:pl-11 print:text-slate-700">
              <p>
                <strong>6.1. Depozit:</strong> Foydalanuvchi platformada ko‘rsatilgan rasmiy Uzcard/Humo kartasiga so‘mda to‘lov qilib, to‘lov chekini yuklaydi. Markaziy Bank (CBU) kursi bo‘yicha ekvivalent USD hisoblanadi va admin tasdiqlagach darhol hisobga o‘tadi.
              </p>
              <p>
                <strong>6.2. Pul yechish:</strong> Investor istalgan vaqtda shaxsiy kabinetidan pul yechish arizasini jo‘natishi mumkin. Barcha to‘lovlar investor ko‘rsatgan O‘zbekiston bank kartasiga milliy valyutada o‘tkazib beriladi.
              </p>
              <p>
                <strong>6.3.</strong> Ochiq pozitsiyalar mavjud bo‘lganda yoki bozor yopiq kunlarda (dam olish kunlari) tranzaksiyalar likvidlik imkoniyatiga qarab 1–3 ish kuni ichida amalga oshiriladi.
              </p>
            </div>
          </section>

          {/* Section 7 */}
          <section id="sec-7" className="rounded-3xl border border-white/10 bg-[#0c1427]/80 backdrop-blur-xl p-6 sm:p-8 space-y-4 shadow-xl print:border-slate-300 print:bg-transparent">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-rose-500/20 text-rose-300 font-extrabold text-sm border border-rose-500/30 print:text-slate-900">
                7
              </span>
              <h2 className="text-xl font-bold text-white print:text-slate-900 font-['Unbounded',sans-serif]">Hamkorlik (Referal) Dasturi Qoidalari (5%)</h2>
            </div>
            <div className="space-y-3 text-[#a3b8d8] pl-0 sm:pl-11 print:text-slate-700">
              <p>
                <strong>7.1.</strong> Har bir ro‘yxatdan o‘tgan investor o‘zining shaxsiy referal kodiga ega bo‘ladi.
              </p>
              <p>
                <strong>7.2.</strong> Siz taklif qilgan yangi investor platformada foyda bilan chiqqanida, uning <strong>ishlab topgan sof foydasidan 5% miqdorida</strong> sizning hisobingizga doimiy hamkorlik bonusi sifatida avtomatik o‘tkaziladi.
              </p>
              <p>
                <strong>7.3.</strong> Referal bonusi investorning asosiy kapitalidan emas, faqatgina ishlab topilgan daromaddan ushlanadi. Zararli sessiyalarda referal ulushi hisoblanmaydi.
              </p>
            </div>
          </section>

          {/* Section 8 */}
          <section id="sec-8" className="rounded-3xl border border-white/10 bg-[#0c1427]/80 backdrop-blur-xl p-6 sm:p-8 space-y-4 shadow-xl print:border-slate-300 print:bg-transparent">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-700 text-slate-300 font-extrabold text-sm border border-white/10 print:text-slate-900">
                8
              </span>
              <h2 className="text-xl font-bold text-white print:text-slate-900 font-['Unbounded',sans-serif]">Xavfsizlik, Fors-major va Nizolarni Hal Qilish</h2>
            </div>
            <div className="space-y-3 text-[#a3b8d8] pl-0 sm:pl-11 print:text-slate-700">
              <p>
                <strong>8.1.</strong> Foydalanuvchi o‘z hisobi login va paroli, telefon raqamiga keluvchi OTP kodlarini uchinchi shaxslarga bermaslik majburiyatini oladi.
              </p>
              <p>
                <strong>8.2.</strong> Xalqaro moliya bozorlaridagi kutilmagan favqulodda hodisalar (urush, qonunchilik o‘zgarishlari, bank tizimlari bloklanishi, brokerlik infratuzilmasidagi global uzilishlar) fors-major holatlari hisoblanadi.
              </p>
              <p>
                <strong>8.3.</strong> Barcha nizolar va tushunmovchiliklar muzokaralar orqali hamda O‘zbekiston Respublikasi amaldagi qonunchiligi doirasida hal qilinadi.
              </p>
            </div>
          </section>

        </div>

        {/* ============================================================== */}
        {/* FAQAT QOG'OZGA CHOP ETILGANDA KO'RINUVCHI RASMIY MUHR / IMZO   */}
        {/* ============================================================== */}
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
              <p className="font-bold uppercase tracking-wider mb-1">Foydalanuvchi / Investor:</p>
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
        <div className="rounded-3xl border border-white/10 bg-[#0c1427]/90 backdrop-blur-xl p-8 text-center space-y-4 shadow-2xl print-hidden">
          <h3 className="text-xl sm:text-2xl font-black text-white font-['Unbounded',sans-serif]">
            Shartlar bilan to‘liq tanishib chiqdingizmi?
          </h3>
          <p className="text-xs sm:text-sm text-[#a3b8d8] max-w-xl mx-auto">
            Platformada ro‘yxatdan o‘tish yoki depozit kiritish orqali siz yuqoridagi barcha qoidalar, 50/50 taqsimot mexanizmi va risk ogohlantirishlarini to‘liq qabul qilgan hisoblanasiz.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => navigate('/')}
              className="rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 text-xs font-bold text-white shadow-lg shadow-cyan-500/25 hover:from-cyan-400 hover:to-blue-500 transition cursor-pointer"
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
              className="rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 px-6 py-3 text-xs font-bold text-white transition cursor-pointer shadow-inner"
            >
              Hisob Ochish (Ro‘yxatdan O‘tish)
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
