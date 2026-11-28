import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FileText,
  ShieldAlert,
  CheckCircle2,
  ArrowLeft,
  Printer,
  Clock,
  ExternalLink
} from 'lucide-react';

export const OfertaPage: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 pb-20 selection:bg-emerald-100 selection:text-emerald-900 oferta-print-root">
      
      {/* Top Breadcrumb & Actions Bar (Chop etishda yashiriladi) */}
      <div className="border-b border-slate-200 bg-white/95 backdrop-blur-xl sticky top-20 z-30 print-hidden shadow-xs">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:border-slate-300 hover:text-slate-900 transition cursor-pointer group shadow-xs"
          >
            <ArrowLeft className="h-4 w-4 text-emerald-600 group-hover:-translate-x-0.5 transition-transform" />
            <span>Asosiy sahifaga qaytish</span>
          </button>

          <button
            onClick={handlePrint}
            className="flex items-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-2 text-xs font-bold text-emerald-800 hover:bg-emerald-100 transition cursor-pointer shadow-xs"
            title="Qog'ozga rasmiy hujjat sifatida chop etish"
          >
            <Printer className="h-4 w-4" />
            <span>Chop etish (Print)</span>
          </button>
        </div>
      </div>

      {/* Main Container */}
      <div className="mx-auto max-w-5xl px-4 pt-10 sm:px-6 lg:px-8 space-y-10">
        
        {/* ============================================================== */}
        {/* FAQAT QOG'OZGA CHOP ETILGANDA KO'RINUVCHI RASMIY BLANK BOSHI   */}
        {/* ============================================================== */}
        <div className="print-only pb-6 mb-6 border-b-2 border-slate-900">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img src="/images/logo.png" alt="XORAZM FOREX" className="h-14 w-14 object-contain" />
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
        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm relative overflow-hidden oferta-hero">
          <div className="relative z-10 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-black uppercase tracking-wider text-emerald-800 oferta-badge">
              <FileText className="h-3.5 w-3.5 text-emerald-600" />
              <span>Rasmiy Huquqiy Hujjat va Ommaviy Kelishuv</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
              Ommaviy Oferta va Foydalanish Shartlari
            </h1>

            <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
              Xorazm Forex (XF CopyTrade & Prop-Trading) ekotizimida xizmatlardan foydalanish, investitsiya Units va dinamik NAV hisob-kitoblari, 50/50 daromad taqsimoti, 100 000 so‘mlik saralash imtihoni hamda moliyaviy xatarlar to‘g‘risida rasmiy ommaviy kelishuv.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-slate-500 font-mono">
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-slate-400" />
                Hujjat tahriri: 2026-yil 24-noyabr
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5 text-emerald-700 font-bold">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                Kuchda: To‘liq aktiv
              </span>
              <span>•</span>
              <span>Yurisdiksiya: O‘zbekiston Respublikasi</span>
            </div>
          </div>
        </div>

        {/* Tezkor Mundarija (Chop etishda yashiriladi) */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 print-hidden shadow-xs">
          <span className="text-xs font-black uppercase tracking-wider text-slate-700 block mb-3">
            Mundarija (Bo‘limlarga tezkor o‘tish):
          </span>
          <div className="flex flex-wrap gap-2 text-xs">
            <a href="#sec-1" className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition">1. Loyihaning Maqsadi</a>
            <a href="#sec-2" className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-1.5 text-amber-800 hover:bg-amber-100 transition">2. Xatarlar Ogohlantirishi</a>
            <a href="#sec-3" className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition">3. MT5 Shaffofligi</a>
            <a href="#sec-4" className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition">4. 50/50 Taqsimot & HWM</a>
            <a href="#sec-5" className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition">5. Prop Imtihon Qoidalari</a>
            <a href="#sec-6" className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition">6. P2P Depozit & Pul Yechish</a>
            <a href="#sec-7" className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition">7. Hamkorlik (5%)</a>
            <a href="#sec-8" className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition">8. Xavfsizlik & Fors-major</a>
          </div>
        </div>

        {/* Sections Content */}
        <div className="space-y-8 text-sm leading-relaxed text-slate-700">
          
          {/* Section 1 */}
          <section id="sec-1" className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4 oferta-card shadow-xs">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800 font-black text-sm border border-emerald-200 oferta-badge">
                1
              </span>
              <h2 className="text-xl font-black text-slate-900">Loyihaning Bosh Maqsadi va Mohiyati</h2>
            </div>
            <div className="space-y-3 text-slate-600 pl-0 sm:pl-11">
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
          <section id="sec-2" className="rounded-3xl border border-amber-300 bg-amber-50/60 p-6 sm:p-8 space-y-4 oferta-card oferta-risk-card shadow-xs">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-100 text-amber-800 border border-amber-200">
                <ShieldAlert className="h-5 w-5 text-amber-700" />
              </div>
              <h2 className="text-xl font-black text-amber-800">Moliyaviy Xatarlar va Kafolatlar Yo‘qligi (Risk Warning)</h2>
            </div>
            <div className="space-y-3 text-slate-700 pl-0 sm:pl-11">
              <div className="rounded-2xl border border-amber-300 bg-white p-4 shadow-xs">
                <p className="text-amber-800 font-bold">
                  ⚠️ DIQQAT: FOYDA KAFOLATLANMAYDI!
                </p>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Xalqaro valyuta bozori (Forex), xom-ashyo va qimmatbaho metallar bozoridagi har qanday operatsiyalar yuqori darajadagi moliyaviy xatarlar (risklar) bilan bevosita bog‘liq.
                </p>
              </div>
              <p>
                <strong>2.1.</strong> O‘tmishdagi ijobiy yoki yuqori rentabellik ko‘rsatkichlari kelajakda daromad bo‘lishini mutlaqo kafolatlamaydi. Bozor tebranishlari natijasida fond balansi pasayishi yoki zarar ko‘rishi mumkin.
              </p>
              <p>
                <strong>2.2.</strong> Foydalanuvchi o‘zi kiritayotgan har bir so‘m yoki dollar mablag‘ining riskini to‘liq o‘z zimmasiga olgan holda platformaga qo‘shiladi. Hech qanday qat'iy belgilangan (foizli) daromad va'da qilinmaydi.
              </p>
              <p>
                <strong>2.3.</strong> Ishtirokchiga faqatgina o‘zi yo‘qotishga qodir bo‘lgan, kundalik hayotiga xavf tug‘dirmaydigan erkin mablag‘lar bilan ishtirok etish qat'iy tavsiya etiladi.
              </p>
            </div>
          </section>

          {/* Section 3 */}
          <section id="sec-3" className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4 oferta-card shadow-xs">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-cyan-100 text-cyan-800 font-black text-sm border border-cyan-200 oferta-badge">
                3
              </span>
              <h2 className="text-xl font-black text-slate-900">To‘liq Shaffoflik va MT5 Investor Paroli</h2>
            </div>
            <div className="space-y-3 text-slate-600 pl-0 sm:pl-11">
              <p>
                <strong>3.1.</strong> Xorazm Forex platformasi «yopiq quti» rejimida ishlamaydi. Har bir ro‘yxatdan o‘tgan investor o‘z shaxsiy kabinetida ko‘rsatilgan <strong>Alpari MT5 Investor Paroli</strong> orqali Sardorbek Vaisovning savdo hisobiga ulanish va har bir ochilgan yoki yopilgan bitimni jonli nazorat qilish huquqiga ega.
              </p>
              <p>
                <strong>3.2.</strong> Sayt kabinetidagi har bir sessiya natijasi MT5 terminalidagi Deal Ticket raqamlari bilan 100% mutanosib bo‘ladi va idempotency qoidalariga asosan tekshirib boriladi.
              </p>
            </div>
          </section>

          {/* Section 4 */}
          <section id="sec-4" className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4 oferta-card shadow-xs">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800 font-black text-sm border border-emerald-200 oferta-badge">
                4
              </span>
              <h2 className="text-xl font-black text-slate-900">Umumiy G‘azna Savdolari, NAV va 50/50 Daromad Taqsimoti</h2>
            </div>
            <div className="space-y-3 text-slate-600 pl-0 sm:pl-11">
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
          <section id="sec-5" className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4 oferta-card shadow-xs">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-100 text-amber-800 font-black text-sm border border-amber-200 oferta-badge">
                5
              </span>
              <h2 className="text-xl font-black text-slate-900">100 000 so‘mlik Prop Saralash Imtihoni Qoidalari</h2>
            </div>
            <div className="space-y-3 text-slate-600 pl-0 sm:pl-11">
              <p>
                <strong>5.1.</strong> O‘z savdo qobiliyatini sinab ko‘rmoqchi bo‘lgan iqtidorli treyderlar bir martalik 100 000 so‘m imtihon badalini to‘lab saralashdan o‘tishlari mumkin. To‘lov cheki admin tomonidan tasdiqlangach, foydalanuvchi kabinetiga $10,000 lik Alpari MT5 Demo login va paroli beriladi.
              </p>
              <p>
                <strong>5.2. Qoidalar va chegaralar:</strong>
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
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
          <section id="sec-6" className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4 oferta-card shadow-xs">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-purple-100 text-purple-800 font-black text-sm border border-purple-200 oferta-badge">
                6
              </span>
              <h2 className="text-xl font-black text-slate-900">P2P Kassa, Depozit va Pul Yechish Tartibi</h2>
            </div>
            <div className="space-y-3 text-slate-600 pl-0 sm:pl-11">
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
          <section id="sec-7" className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4 oferta-card shadow-xs">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-rose-100 text-rose-800 font-black text-sm border border-rose-200 oferta-badge">
                7
              </span>
              <h2 className="text-xl font-black text-slate-900">Hamkorlik (Referal) Dasturi Qoidalari (5%)</h2>
            </div>
            <div className="space-y-3 text-slate-600 pl-0 sm:pl-11">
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
          <section id="sec-8" className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4 oferta-card shadow-xs">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-200 text-slate-700 font-black text-sm border border-slate-300 oferta-badge">
                8
              </span>
              <h2 className="text-xl font-black text-slate-900">Xavfsizlik, Fors-major va Nizolarni Hal Qilish</h2>
            </div>
            <div className="space-y-3 text-slate-600 pl-0 sm:pl-11">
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
        <div className="print-only mt-10 pt-6 border-t-2 border-slate-900 break-inside-avoid">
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
        <div className="rounded-3xl border border-emerald-200 bg-white p-8 text-center space-y-4 shadow-sm print-hidden">
          <h3 className="text-xl font-black text-slate-900">
            Shartlar bilan to‘liq tanishib chiqdingizmi?
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto">
            Platformada ro‘yxatdan o‘tish yoki depozit kiritish orqali siz yuqoridagi barcha qoidalar, 50/50 taqsimot mexanizmi va risk ogohlantirishlarini to‘liq qabul qilgan hisoblanasiz.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => navigate('/')}
              className="rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 px-6 py-3 text-xs font-bold text-white shadow-sm hover:from-emerald-500 hover:to-teal-600 transition cursor-pointer"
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
              className="rounded-xl border border-slate-300 bg-white px-6 py-3 text-xs font-bold text-slate-800 hover:bg-slate-50 transition cursor-pointer shadow-xs"
            >
              Hisob Ochish (Ro‘yxatdan O‘tish)
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
