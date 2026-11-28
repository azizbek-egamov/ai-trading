import React, { useState, useEffect } from 'react';
import { InvestmentPool, LiveStats, LiveActivityItem } from '../types';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Reveal } from './Reveal';
import { InvestmentCalculator } from './InvestmentCalculator';
import {
  TrendingUp,
  ShieldCheck,
  Zap,
  ArrowRight,
  Send,
  Users,
  Coins,
  DollarSign,
  PieChart,
  Award,
  Sparkles,
  Lock,
  Cpu,
  BookOpen,
  Radio
} from 'lucide-react';

interface HeroSectionProps {
  pool: InvestmentPool | null;
  onOpenOnboarding: () => void;
  onOpenDeposit: () => void;
  onGoToProp: () => void;
  onGoToMarketplace: () => void;
  onGoToSignals?: () => void;
  onGoToAcademy?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  pool,
  onOpenOnboarding,
  onOpenDeposit,
  onGoToProp,
  onGoToMarketplace,
  onGoToSignals,
  onGoToAcademy,
}) => {
  const { isAuthenticated } = useAuth();
  const currentNav = pool ? parseFloat(pool.current_nav) : 1.0058;
  const equityUsd = pool ? parseFloat(pool.total_equity_usd) : 6035;
  const investorsCount = pool?.total_investors_count || 14;

  // Platform live statistics
  const [liveStats, setLiveStats] = useState<LiveStats>({
    total_aum_usd: 1255065,
    total_investors_count: 1425,
    total_traders_count: 30,
    total_payout_usd: 384200,
    average_monthly_roi: '+14.8%',
    active_rounds_count: 3,
  });
  const [activities, setActivities] = useState<LiveActivityItem[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    api.get('/invest/live-stats/')
      .then((res) => {
        if (res.data) setLiveStats(res.data);
      })
      .catch(() => {});

    api.get('/invest/live-activity/')
      .then((res) => {
        if (Array.isArray(res.data) && res.data.length > 0) {
          setActivities(res.data);
        }
      })
      .catch(() => {});

    const interval = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % 10);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  const activeActivity = activities.length > 0 ? activities[currentIdx % activities.length] : null;

  return (
    <section className="relative overflow-hidden pt-8 pb-16 md:pt-12 md:pb-24 bg-slate-50">
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 h-[550px] w-[1100px] rounded-full bg-gradient-to-b from-emerald-500/15 via-teal-100/40 to-transparent blur-3xl -z-10" />
      <div className="pointer-events-none absolute right-0 top-32 h-80 w-80 rounded-full bg-amber-500/10 blur-3xl -z-10" />
      <div className="pointer-events-none absolute left-10 top-96 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl -z-10" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Main 2-Column Hero Grid */}
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          
          {/* Left Column: Clear Value Pitch */}
          <div className="lg:col-span-7 space-y-6">
            
            <Reveal direction="up" delay={60}>
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-300 bg-white/90 px-3 sm:px-4 py-1.5 sm:py-2 text-[10px] sm:text-xs font-black uppercase tracking-wider sm:tracking-[0.2em] text-emerald-800 shadow-2xs backdrop-blur-md max-w-full">
                <Cpu className="h-3.5 w-3.5 text-emerald-600 animate-pulse shrink-0" />
                <span className="truncate">AI Algoritmlar & Avtomatlashtirilgan Forex Ekotizimi</span>
              </div>
            </Reveal>

            <Reveal direction="up" delay={130}>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-[-0.03em] text-slate-900 leading-[1.12]">
                Sun’iy intellekt bilan savdo qiling!{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-600 to-amber-600">
                  Forex savdolarini to’liq avtomatlashtiring
                </span>
              </h1>
            </Reveal>

            <Reveal direction="up" delay={200}>
              <p className="max-w-2xl text-sm sm:text-base lg:text-lg leading-relaxed text-slate-600">
                Puli borlar uchun <strong className="text-emerald-700">XF Master Fund</strong> orqali professional boshqaruv va 50/50 shaffof foyda, o‘rganuvchilar uchun <strong className="text-blue-700">bepul signallar va video darsliklar</strong>, iqtidorli treyderlar uchun esa atigi <strong className="text-amber-700">100 000 so‘mlik saralash imtihoni</strong> orqali $10 000 lik real kapital!
              </p>
            </Reveal>

            {/* Telegram Lead Pill */}
            <Reveal direction="up" delay={260} className="pt-1">
              <a
                href="https://t.me/xorazmforex"
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-sky-200 bg-white p-3 sm:p-3.5 text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:border-sky-400 max-w-full"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600 group-hover:scale-105 transition">
                    <Send className="h-5 w-5" />
                  </span>
                  <div className="text-left min-w-0">
                    <span className="block text-[10px] font-black uppercase tracking-wider text-sky-700">
                      🎁 Rasmiy Telegram Hamjamiyat
                    </span>
                    <span className="block text-xs sm:text-sm font-black text-slate-900 truncate">
                      Jonli savdo hisobotlari va bepul signallar
                    </span>
                  </div>
                </div>
                <span className="shrink-0 self-start sm:self-auto rounded-full bg-sky-500 text-white px-3 py-1 text-[10px] font-black uppercase shadow-xs">
                  Kanalga ulanish
                </span>
              </a>
            </Reveal>

            {/* 3 Audience Action Cards - Ketma-ket silliq animatsiya */}
            <div className="grid sm:grid-cols-3 gap-3.5 pt-2">
              
              {/* Card 1: Puli borlar uchun (Investor) */}
              <Reveal direction="up" delay={320}>
                <button
                  type="button"
                  onClick={onOpenDeposit}
                  className="w-full h-full group relative flex flex-col justify-between rounded-2xl border-2 border-emerald-500/50 bg-white p-4 text-left transition hover:border-emerald-600 hover:-translate-y-1 shadow-sm hover:shadow-md cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="rounded-lg bg-emerald-50 px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-emerald-800">
                        Puli Borlarga
                      </span>
                      <TrendingUp className="h-4 w-4 text-emerald-600 group-hover:scale-110 transition" />
                    </div>
                    <strong className="block text-sm font-black text-slate-900 leading-snug">
                      Sarmoyani Boshqaruvga Berish
                    </strong>
                    <span className="block text-[11px] text-slate-600 mt-1">
                      Bizga topshiring — Dinamik NAV, shaffof savdo va 50/50 sof daromad taqsimoti.
                    </span>
                  </div>
                  <div className="mt-3 flex items-center gap-1 text-[11px] font-black text-emerald-700">
                    <span>Depozit qilish</span>
                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition" />
                  </div>
                </button>
              </Reveal>

              {/* Card 2: Treyderlar va O'rganuvchilar uchun */}
              <Reveal direction="up" delay={390}>
                <button
                  type="button"
                  onClick={() => {
                    if (onGoToSignals) onGoToSignals();
                    else if (onGoToAcademy) onGoToAcademy();
                    else onGoToMarketplace();
                  }}
                  className="w-full h-full group relative flex flex-col justify-between rounded-2xl border-2 border-blue-500/50 bg-white p-4 text-left transition hover:border-blue-600 hover:-translate-y-1 shadow-sm hover:shadow-md cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-1.5">
                        <span className="rounded-lg bg-blue-50 px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-blue-800">
                          Treyderlarga
                        </span>
                        {!isAuthenticated && (
                          <Lock className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                        )}
                      </div>
                      <Radio className="h-4 w-4 text-blue-600 group-hover:scale-110 transition" />
                    </div>
                    <strong className="block text-sm font-black text-slate-900 leading-snug">
                      Signallar & Darsliklar
                    </strong>
                    <span className="block text-[11px] text-slate-600 mt-1">
                      Telegram kanalimizda bepul signallar, tahlillar va noldan ta'lim darslari.
                    </span>
                  </div>
                  <div className="mt-3 flex items-center gap-1 text-[11px] font-black text-blue-700">
                    <span>Signallarni ko‘rish</span>
                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition" />
                  </div>
                </button>
              </Reveal>

              {/* Card 3: Iqtidorlilar uchun (Prop Imtihon) */}
              <Reveal direction="up" delay={460}>
                <button
                  type="button"
                  onClick={onGoToProp}
                  className="w-full h-full group relative flex flex-col justify-between rounded-2xl border-2 border-amber-500/50 bg-white p-4 text-left transition hover:border-amber-600 hover:-translate-y-1 shadow-sm hover:shadow-md cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-1.5">
                        <span className="rounded-lg bg-amber-50 px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-amber-900">
                          Kapital Keraklarga
                        </span>
                        {!isAuthenticated && (
                          <Lock className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                        )}
                      </div>
                      <Zap className="h-4 w-4 text-amber-500 group-hover:scale-110 transition" />
                    </div>
                    <strong className="block text-sm font-black text-slate-900 leading-snug">
                      100 000 so‘mlik Imtihon
                    </strong>
                    <span className="block text-[11px] text-slate-600 mt-1">
                      Imtihondan o‘ting — natijasi zo‘rlarga $10 000 lik real kapital beramiz!
                    </span>
                  </div>
                  <div className="mt-3 flex items-center gap-1 text-[11px] font-black text-amber-800">
                    <span>Imtihon topshirish</span>
                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition" />
                  </div>
                </button>
              </Reveal>

            </div>

            {/* Institutional Trust Badges */}
            <Reveal direction="up" delay={530} className="grid grid-cols-2 sm:grid-cols-3 gap-3 border-t border-slate-200 pt-6">
              {[
                "MT5 Real-vaqt Investor Paroli",
                "Savdo davrida qulflangan g‘azna",
                "Uzcard & Humo P2P Tranzaksiyalar"
              ].map((text) => (
                <div key={text} className="flex items-center gap-2 text-xs font-bold text-slate-700">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{text}</span>
                </div>
              ))}
            </Reveal>

          </div>

          {/* Right Column: Visual Interactive Live Terminal & Live Stats */}
          <div className="lg:col-span-5">
            <Reveal direction="up" delay={280}>
              <div className="relative rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xl overflow-hidden">
                
                {/* Top glow */}
                <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl" />

                {/* Card Header */}
                <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-3 w-3 rounded-full bg-emerald-500 animate-ping" />
                    <span className="text-xs font-black uppercase tracking-wider text-slate-700">
                      XF Master Fund Tahlili
                    </span>
                  </div>
                  <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-black text-emerald-700">
                    🟢 Jonli Sessiya
                  </span>
                </div>

                {/* Big NAV Metric */}
                <div className="space-y-1 mb-6">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Joriy Indeks / NAV Qiymati:
                  </span>
                  <div className="flex items-baseline gap-3">
                    <span className="text-4xl sm:text-5xl font-black font-mono text-slate-900 tracking-tight">
                      ${currentNav.toFixed(4)}
                    </span>
                    <span className="text-base font-black font-mono text-emerald-600">
                      +{((currentNav - 1.0) * 100).toFixed(2)}%
                    </span>
                  </div>
                </div>

                {/* 2 Stats Mini Grid */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <span className="text-[10px] font-bold uppercase text-slate-500 block mb-1">
                      Faol Jamg‘arma:
                    </span>
                    <strong className="text-lg font-black font-mono text-slate-900">
                      ${equityUsd.toLocaleString()}
                    </strong>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <span className="text-[10px] font-bold uppercase text-slate-500 block mb-1">
                      Hamkor Investorlar:
                    </span>
                    <strong className="text-lg font-black font-mono text-slate-900">
                      {investorsCount} nafar
                    </strong>
                  </div>
                </div>

                {/* Multi-Allocation Visual Preview */}
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 space-y-3 mb-6">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-800 flex items-center gap-1.5">
                      <PieChart className="h-4 w-4 text-emerald-600" />
                      50/50 Taqsimot Qoidasi:
                    </span>
                    <span className="font-mono text-emerald-700 font-bold">100% Shaffof</span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    Ishlangan foydaning teng yarmi (50%) sizga to‘lanadi, qolgan 50% XF fondiga ajratiladi. Zarar bo‘lsa — komissiya 0%!
                  </p>
                </div>

                {/* Calculator Toggle / Primary Action Button */}
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={onOpenDeposit}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-700 py-3.5 text-sm font-black text-white hover:from-emerald-500 hover:to-teal-600 transition shadow-lg shadow-emerald-600/20 cursor-pointer"
                  >
                    <DollarSign className="h-4 w-4" />
                    <span>Sarmoyani Boshlash (P2P Depozit)</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={onOpenOnboarding}
                    className="w-full inline-flex items-center justify-center gap-1.5 py-2 text-xs font-bold text-slate-600 hover:text-emerald-700 transition cursor-pointer"
                  >
                    <span>Platforma qanday ishlaydi? Onboardingni ko‘rish</span>
                  </button>
                </div>

              </div>
            </Reveal>
          </div>

        </div>

        {/* Real-time Institutional Live Statistics Showcase Banner */}
        <Reveal direction="up" delay={420}>
          <div className="mt-8 sm:mt-12 rounded-3xl border border-slate-200/90 bg-white p-4 sm:p-6 lg:p-8 shadow-xl relative overflow-hidden">
            {/* Top highlight bar */}
            <div className="pointer-events-none absolute left-0 top-0 h-1.5 w-full bg-gradient-to-r from-emerald-500 via-teal-500 to-sky-500" />
            
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100 pb-5 mb-6">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-emerald-800">
                  <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 animate-ping" />
                  <span>XF Ekotizimining Jonli Statistikasi</span>
                </div>
                <h3 className="text-base sm:text-lg lg:text-xl font-black text-slate-900 tracking-tight mt-0.5">
                  Shaffof Raqamlar va Real-Vaqt Natijalar
                </h3>
              </div>

              {/* Rotating live activity badge */}
              <div className="inline-flex items-center gap-2 sm:gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50/70 px-3 sm:px-4 py-2 text-xs text-slate-800 shadow-2xs max-w-full flex-wrap sm:flex-nowrap">
                <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                <span className="font-bold uppercase text-[10px] text-emerald-700 shrink-0">Jonli Harakat:</span>
                <span className="font-black text-slate-900 shrink-0">{activeActivity ? activeActivity.name : 'Shahnoza R.'}</span>
                <span className="text-emerald-700 font-bold font-mono truncate">
                  {activeActivity ? activeActivity.action : '+$15.38 sof foyda oldi'}
                </span>
                <span className="rounded-md bg-emerald-200/70 px-1.5 py-0.5 text-[9px] font-black text-emerald-900 uppercase shrink-0">
                  ⚡ Hozir
                </span>
              </div>
            </div>

            {/* 4 Big Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
              {/* 1. G'azna (AUM) */}
              <div className="rounded-2xl border border-emerald-200/80 bg-gradient-to-br from-emerald-50/50 to-white p-4 sm:p-5 shadow-2xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-black uppercase tracking-wider text-emerald-800">
                    G‘azna (AUM)
                  </span>
                  <span className="rounded-lg bg-emerald-100 p-1.5 text-emerald-700">
                    <Coins className="h-4 w-4" />
                  </span>
                </div>
                <div className="text-xl sm:text-2xl lg:text-3xl font-black font-mono text-emerald-800 tracking-tight truncate">
                  ${liveStats.total_aum_usd.toLocaleString('en-US', { maximumFractionDigits: 0 })}
                </div>
                <span className="text-[11px] text-slate-500 block mt-1 font-medium">
                  Boshqaruvdagi faol kapital
                </span>
              </div>

              {/* 2. Investorlar */}
              <div className="rounded-2xl border border-sky-200/80 bg-gradient-to-br from-sky-50/50 to-white p-4 sm:p-5 shadow-2xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-black uppercase tracking-wider text-sky-800">
                    Investorlar
                  </span>
                  <span className="rounded-lg bg-sky-100 p-1.5 text-sky-700">
                    <Users className="h-4 w-4" />
                  </span>
                </div>
                <div className="text-xl sm:text-2xl lg:text-3xl font-black font-mono text-sky-900 tracking-tight truncate">
                  {liveStats.total_investors_count.toLocaleString()} nafar
                </div>
                <span className="text-[11px] text-slate-500 block mt-1 font-medium">
                  Aktiv hamkor investorlar
                </span>
              </div>

              {/* 3. Treyderlar */}
              <div className="rounded-2xl border border-amber-200/80 bg-gradient-to-br from-amber-50/50 to-white p-4 sm:p-5 shadow-2xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-black uppercase tracking-wider text-amber-800">
                    Treyderlar
                  </span>
                  <span className="rounded-lg bg-amber-100 p-1.5 text-amber-700">
                    <Award className="h-4 w-4" />
                  </span>
                </div>
                <div className="text-xl sm:text-2xl lg:text-3xl font-black font-mono text-amber-900 tracking-tight truncate">
                  {liveStats.total_traders_count} ta
                </div>
                <span className="text-[11px] text-slate-500 block mt-1 font-medium">
                  Saralangan MT5 treyderlari
                </span>
              </div>

              {/* 4. To'langan Foyda */}
              <div className="rounded-2xl border border-teal-200/80 bg-gradient-to-br from-teal-50/50 to-white p-4 sm:p-5 shadow-2xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-black uppercase tracking-wider text-teal-800">
                    To‘langan Foyda
                  </span>
                  <span className="rounded-lg bg-teal-100 p-1.5 text-teal-700">
                    <DollarSign className="h-4 w-4" />
                  </span>
                </div>
                <div className="text-xl sm:text-2xl lg:text-3xl font-black font-mono text-teal-900 tracking-tight truncate">
                  ${liveStats.total_payout_usd.toLocaleString('en-US', { maximumFractionDigits: 0 })}
                </div>
                <span className="text-[11px] text-slate-500 block mt-1 font-medium">
                  50/50 shaffof to‘lovlar
                </span>
              </div>
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
};
