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
  onOpenOnboarding: (role?: 'INVESTOR' | 'TRADER') => void;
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
    <section className="relative overflow-hidden pt-8 pb-16 md:pt-14 md:pb-24 bg-[#060a16] text-[#eaf2ff]">
      {/* 1. Cyber Ambient Light Pool (1200px glowing radial orb from namuna-sayt) */}
      <div className="ld-pool" aria-hidden="true" />
      
      {/* 2. Floating Luminous Motes (Micro-particles drifting upwards) */}
      <span className="ld-mote" style={{ left: '10%', animationDuration: '22s', animationDelay: '-2s' }} aria-hidden="true" />
      <span className="ld-mote" style={{ left: '25%', animationDuration: '28s', animationDelay: '-11s' }} aria-hidden="true" />
      <span className="ld-mote" style={{ left: '45%', animationDuration: '20s', animationDelay: '-5s' }} aria-hidden="true" />
      <span className="ld-mote" style={{ left: '68%', animationDuration: '26s', animationDelay: '-14s' }} aria-hidden="true" />
      <span className="ld-mote" style={{ left: '85%', animationDuration: '19s', animationDelay: '-8s' }} aria-hidden="true" />

      {/* Cybernetic Grid Overlay */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(120,180,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(120,180,255,0.04)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] -z-10" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-10">
        
        {/* Main 2-Column Hero Grid */}
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          
          {/* Left Column: Clear Value Pitch */}
          <div className="lg:col-span-7 space-y-6">
            
            <Reveal direction="up" delay={60}>
              <div className="ld-eyebrow">
                <span className="ld-live" />
                <span>ALPARI MT5 MASTER FUND · DINAMIK NAV & HIGH WATER MARK</span>
              </div>
            </Reveal>

            <Reveal direction="up" delay={130}>
              <h1 className="ld-h1">
                Sarmoyangizni <span className="ld-pri">professional boshqaruvga</span> bering yoki $10 000 kapital oling
              </h1>
            </Reveal>

            <Reveal direction="up" delay={200}>
              <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-[#8fa2c6] font-sans">
                Oddiy va shaffof: investorlar uchun 50/50 oylik passiv daromad taqsimoti, treyderlar uchun esa 100 000 so‘mlik saralash imtihoni orqali $10 000 lik real savdo hisobi!
              </p>
            </Reveal>

            {/* 2 Mega Action Choice Cards: Investor vs Trader */}
            <Reveal direction="up" delay={260}>
              <div className="grid sm:grid-cols-2 gap-4 pt-1">
                
                {/* Card 1: INVESTOR */}
                <div className="relative group rounded-3xl border-2 border-[#3fe0ff]/40 bg-gradient-to-br from-[#0a152e] to-[#070e20] p-5 sm:p-6 text-left transition hover:border-[#3fe0ff] hover:shadow-[0_0_35px_rgba(63,224,255,0.25)] flex flex-col justify-between">
                  <div className="absolute top-0 right-0 -mt-6 -mr-6 w-28 h-28 bg-[#3fe0ff]/15 rounded-full blur-2xl pointer-events-none" />
                  <div>
                    <div className="flex items-center justify-between mb-3 gap-2">
                      <span className="whitespace-nowrap shrink-0 rounded-full bg-emerald-500/20 border border-emerald-400/40 px-3 py-1 text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-300">
                        💰 Passiv Daromad
                      </span>
                      <TrendingUp className="h-6 w-6 text-[#3fe0ff] shrink-0" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-black text-white font-['Unbounded',sans-serif] whitespace-nowrap">
                      Men Investorman
                    </h3>
                    <p className="text-xs sm:text-sm text-[#8fa2c6] mt-2 leading-relaxed font-sans">
                      Erkin mablag‘ingizni ishonchli treyderlar nazoratiga bering va har oy 50/50 shaffof daromad oling.
                    </p>
                    
                    <div className="my-4 rounded-2xl bg-[#060a16]/80 p-3 border border-white/10 space-y-1.5 font-mono text-xs">
                      <div className="flex justify-between items-center text-[#8fa2c6]">
                        <span>Kutilayotgan daromad:</span>
                        <span className="font-bold text-emerald-400">~12% - 15% / oy</span>
                      </div>
                      <div className="flex justify-between items-center text-[#8fa2c6]">
                        <span>Boshlang‘ich summa:</span>
                        <span className="font-bold text-white font-mono">$50 dan boshlab</span>
                      </div>
                      <div className="flex justify-between items-center text-[#8fa2c6]">
                        <span>To‘lov usullari:</span>
                        <span className="text-[#3fe0ff]">Uzcard · Humo · USDT</span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenOnboarding('INVESTOR')}
                    className="w-full mt-2 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 py-3.5 px-5 text-sm font-bold text-white shadow-lg shadow-cyan-500/25 transition cursor-pointer flex items-center justify-center gap-2 font-sans group-hover:scale-[1.02]"
                  >
                    <DollarSign className="h-5 w-5" />
                    <span>Sarmoya Kiritish (Depozit)</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>

                {/* Card 2: TRADER */}
                <div className="relative group rounded-3xl border-2 border-amber-400/40 bg-gradient-to-br from-[#1a1528] to-[#0c0d1c] p-5 sm:p-6 text-left transition hover:border-amber-400 hover:shadow-[0_0_35px_rgba(245,158,11,0.22)] flex flex-col justify-between">
                  <div className="absolute top-0 right-0 -mt-6 -mr-6 w-28 h-28 bg-amber-500/15 rounded-full blur-2xl pointer-events-none" />
                  <div>
                    <div className="flex items-center justify-between mb-3 gap-2">
                      <span className="whitespace-nowrap shrink-0 rounded-full bg-amber-400/20 border border-amber-400/40 px-3 py-1 text-[11px] font-mono font-bold uppercase tracking-wider text-amber-300">
                        ⚡ Kapital Boshqaruvi
                      </span>
                      <Zap className="h-6 w-6 text-amber-400 shrink-0" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-black text-white font-['Unbounded',sans-serif] whitespace-nowrap">
                      Men Treyderman
                    </h3>
                    <p className="text-xs sm:text-sm text-[#8fa2c6] mt-2 leading-relaxed font-sans">
                      O‘z mablag‘ingizni xavfga qo‘ymasdan, 100 000 so‘mga imtihon topshirib $10 000 real hisob oling.
                    </p>
                    
                    <div className="my-4 rounded-2xl bg-[#060a16]/80 p-3 border border-white/10 space-y-1.5 font-mono text-xs">
                      <div className="flex justify-between items-center text-[#8fa2c6]">
                        <span>Boshqaruv hisobi:</span>
                        <span className="font-bold text-amber-300">$10 000 real kapital</span>
                      </div>
                      <div className="flex justify-between items-center text-[#8fa2c6]">
                        <span>Imtihon narxi:</span>
                        <span className="font-bold text-white">100 000 so‘m (bir martalik)</span>
                      </div>
                      <div className="flex justify-between items-center text-[#8fa2c6]">
                        <span>Foyda ulushi:</span>
                        <span className="text-emerald-400 font-bold">80% treyderga beriladi</span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenOnboarding('TRADER')}
                    className="w-full mt-2 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 py-3.5 px-5 text-sm font-bold text-slate-950 shadow-lg shadow-amber-500/25 transition cursor-pointer flex items-center justify-center gap-2 font-sans group-hover:scale-[1.02]"
                  >
                    <Zap className="h-5 w-5 fill-current" />
                    <span>100k Imtihonni Boshlash</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>

              </div>
            </Reveal>

            {/* Quick Helper Sub-links */}
            <Reveal direction="up" delay={320}>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <a
                  href="https://t.me/xorazmforex"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 px-4 py-2 text-xs font-semibold text-[#8fa2c6] hover:text-white transition"
                >
                  <Send className="h-4 w-4 text-[#3fe0ff]" />
                  <span>Rasmiy Telegram Hamjamiyat (@xorazmforex)</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    if (onGoToSignals) onGoToSignals();
                    else onGoToMarketplace();
                  }}
                  className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#8b7cff] hover:text-white transition cursor-pointer"
                >
                  <Radio className="h-4 w-4" />
                  <span>Jonli Signallar va Natijalar ➔</span>
                </button>
              </div>
            </Reveal>

            {/* Institutional Trust Badges */}
            <Reveal direction="up" delay={530} className="grid grid-cols-2 sm:grid-cols-3 gap-3 border-t border-[rgba(120,180,255,0.15)] pt-6">
              {[
                "MT5 Real-vaqt Investor Paroli",
                "Savdo davrida qulflangan g‘azna",
                "Uzcard & Humo P2P Tranzaksiyalar"
              ].map((text) => (
                <div key={text} className="flex items-center gap-2 text-xs font-bold text-[#8fa2c6]">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#3fe0ff]" />
                  <span>{text}</span>
                </div>
              ))}
            </Reveal>

          </div>

          {/* Right Column: Cybernetic HUD Trading Terminal (Inspired by namuna-sayt) */}
          <div className="lg:col-span-5 relative">
            <Reveal direction="up" delay={280}>
              <div className="relative">
                
                {/* 1. Rotating Cybernetic HUD Rings (Multi-tier SVG from namuna-sayt) */}
                <div className="pointer-events-none absolute -inset-6 sm:-inset-10 flex items-center justify-center -z-10 overflow-visible opacity-60">
                  <svg className="w-[420px] h-[420px] sm:w-[500px] sm:h-[500px]" viewBox="0 0 400 400" aria-hidden="true">
                    {/* Ring 1: Outer Slow Orbit */}
                    <g className="ld-spin-slow" style={{ transformOrigin: 'center' }}>
                      <circle cx="200" cy="200" r="186" fill="none" stroke="rgba(79,157,255,0.25)" strokeWidth="1.5" strokeDasharray="3 9" />
                      <circle cx="200" cy="14" r="3" fill="#3fe0ff" filter="drop-shadow(0 0 6px #3fe0ff)" />
                    </g>
                    {/* Ring 2: Reverse Mid Orbit with Technical Arcs */}
                    <g className="ld-spin-rev" style={{ transformOrigin: 'center' }}>
                      <circle cx="200" cy="200" r="168" fill="none" stroke="rgba(63,224,255,0.35)" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="90 30 40 30 70 50" />
                    </g>
                    {/* Ring 3: Fast Neon Cyan Pulse Arc */}
                    <g className="ld-spin-fast" style={{ transformOrigin: 'center' }}>
                      <circle cx="200" cy="200" r="152" fill="none" stroke="#3fe0ff" strokeWidth="3" strokeLinecap="round" strokeDasharray="60 500" filter="drop-shadow(0 0 8px #3fe0ff)" />
                    </g>
                    {/* Center Reference Ticks */}
                    <path d="M200 12V24M388 200H376M200 388V376M12 200H24" stroke="rgba(120,180,255,0.4)" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </div>

                {/* 2. Frosted Cyber Glass Card */}
                <div className="ld-card !p-6 sm:!p-8 !rounded-3xl shadow-[0_20px_60px_rgba(4,8,18,0.85)] border-[rgba(120,180,255,0.25)]">
                  
                  {/* Card Header with Live Beacon */}
                  <div className="flex items-center justify-between border-b border-[rgba(120,180,255,0.15)] pb-4 mb-5">
                    <div className="flex items-center gap-2.5">
                      <span className="ld-live" />
                      <span className="text-xs font-mono font-bold uppercase tracking-wider text-white">
                        XF Master Fund Tahlili
                      </span>
                    </div>
                    <span className="ld-badge !text-[10px] !py-0.5 !px-2.5">
                      🟢 Jonli Sessiya
                    </span>
                  </div>

                  {/* Big NAV Metric with Neon Glow */}
                  <div className="space-y-1 mb-5">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#8fa2c6] block">
                      Joriy Indeks / Dinamik NAV:
                    </span>
                    <div className="flex items-baseline gap-3">
                      <span className="text-4xl sm:text-5xl font-black font-mono text-white tracking-tight drop-shadow-[0_0_16px_rgba(63,224,255,0.4)]">
                        ${currentNav.toFixed(4)}
                      </span>
                      <span className="text-base font-black font-mono text-[#3fe0ff]">
                        +{((currentNav - 1.0) * 100).toFixed(2)}%
                      </span>
                    </div>
                  </div>

                  {/* 2 Stats Mini Grid */}
                  <div className="grid grid-cols-2 gap-3 mb-5">
                    <div className="rounded-2xl border border-[rgba(120,180,255,0.15)] bg-[#08101f]/70 p-3.5">
                      <span className="text-[10px] font-mono font-bold uppercase text-[#8fa2c6] block mb-1">
                        Faol Jamg‘arma:
                      </span>
                      <strong className="text-lg font-black font-mono text-white">
                        ${equityUsd.toLocaleString()}
                      </strong>
                    </div>
                    <div className="rounded-2xl border border-[rgba(120,180,255,0.15)] bg-[#08101f]/70 p-3.5">
                      <span className="text-[10px] font-mono font-bold uppercase text-[#8fa2c6] block mb-1">
                        Hamkor Investorlar:
                      </span>
                      <strong className="text-lg font-black font-mono text-white">
                        {investorsCount} nafar
                      </strong>
                    </div>
                  </div>

                  {/* 50/50 & High Water Mark Rule Box */}
                  <div className="rounded-2xl border border-[rgba(61,149,255,0.3)] bg-[#3d95ff]/10 p-3.5 space-y-2 mb-5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-white flex items-center gap-1.5 font-sans">
                        <PieChart className="h-4 w-4 text-[#3fe0ff]" />
                        50/50 Shaffof Taqsimot:
                      </span>
                      <span className="font-mono text-[#3fe0ff] font-bold text-[11px]">HWM Himoyalangan</span>
                    </div>
                    <p className="text-[11px] text-[#8fa2c6] leading-snug font-sans">
                      Sof foydaning 50% investorga to‘lanadi. Zarar bo‘lsa — XF komissiyasi 0%! Qayta tiklanmaguncha haq olinmaydi.
                    </p>
                  </div>

                  {/* Action Button */}
                  <button
                    type="button"
                    onClick={onOpenDeposit}
                    className="ld-btn !w-full !min-h-12 !text-sm cursor-pointer"
                  >
                    <DollarSign className="h-4 w-4" />
                    <span>Sarmoyani Boshlash (P2P Depozit)</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenOnboarding()}
                    className="w-full text-center mt-3 text-xs font-bold text-[#8fa2c6] hover:text-[#3fe0ff] transition cursor-pointer"
                  >
                    Platforma qanday ishlaydi? Onboardingni ko‘rish
                  </button>

                </div>

                {/* 3. Floating Live Dialogue Bubble (From namuna-sayt) */}
                <div className="mt-3.5 ld-bubble flex items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="ld-live" />
                    <span className="font-mono font-bold text-[#3fe0ff] text-[11px] uppercase tracking-wider shrink-0">
                      MT5 FEED
                    </span>
                    <span className="text-[#8fa2c6] truncate text-[11px] font-sans">
                      {activeActivity 
                        ? `${activeActivity.name} · ${activeActivity.type === 'DEPOSIT' ? 'Depozit +' : 'Foyda +'}$${activeActivity.amount_usd}`
                        : 'Alpari MT5 Master Account jonli sinxronlandi · NAV: $1.0193'}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-[#5e6f92] shrink-0">
                    LIVE
                  </span>
                </div>

              </div>
            </Reveal>
          </div>

        </div>

        {/* Real-time Institutional Live Statistics Showcase Banner (Frosted Cyber Glass Matrix) */}
        <Reveal direction="up" delay={420}>
          <div className="mt-8 sm:mt-12 ld-card !p-5 sm:!p-7 !rounded-3xl relative overflow-hidden shadow-2xl">
            {/* Top highlight bar */}
            <div className="pointer-events-none absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-[#3fe0ff] via-[#3d95ff] to-[#8b7cff]" />
            
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[rgba(120,180,255,0.15)] pb-5 mb-6">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#3fe0ff]">
                  <span className="ld-live" />
                  <span>XF Ekotizimining Jonli Statistikasi</span>
                </div>
                <h3 className="ld-h3 !text-lg sm:!text-xl tracking-tight mt-1">
                  Shaffof Raqamlar va Real-Vaqt Natijalar
                </h3>
              </div>

              {/* Rotating live activity badge */}
              <div className="inline-flex items-center gap-2 sm:gap-2.5 rounded-2xl border border-[rgba(63,224,255,0.25)] bg-[#08101f]/80 px-3.5 sm:px-4 py-2 text-xs text-[#eaf2ff] shadow-sm max-w-full flex-wrap sm:flex-nowrap">
                <span className="ld-live" />
                <span className="font-mono text-[10px] text-[#3fe0ff] uppercase shrink-0">Jonli Harakat:</span>
                <span className="font-bold text-white shrink-0">{activeActivity ? activeActivity.name : 'Shahnoza R.'}</span>
                <span className="text-[#3fe0ff] font-bold font-mono truncate">
                  {activeActivity ? activeActivity.action : '+$15.38 sof foyda oldi'}
                </span>
                <span className="rounded-md bg-[#3fe0ff]/20 text-[#3fe0ff] border border-[#3fe0ff]/40 px-1.5 py-0.5 text-[9px] font-mono font-black uppercase shrink-0">
                  ⚡ Hozir
                </span>
              </div>
            </div>

            {/* 4 Big Stat Cards (Bento Matrix) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
              {/* 1. G'azna (AUM) */}
              <div className="rounded-2xl border border-[rgba(120,180,255,0.18)] bg-[#08101f]/70 p-4 sm:p-5 transition hover:border-[#3fe0ff]/50">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#3fe0ff]">
                    G‘azna (AUM)
                  </span>
                  <span className="rounded-lg bg-[#3d95ff]/15 p-1.5 text-[#3fe0ff]">
                    <Coins className="h-4 w-4" />
                  </span>
                </div>
                <div className="text-xl sm:text-2xl lg:text-3xl font-black font-mono text-white tracking-tight truncate">
                  ${liveStats.total_aum_usd.toLocaleString('en-US', { maximumFractionDigits: 0 })}
                </div>
                <span className="text-[11px] text-[#8fa2c6] block mt-1 font-sans">
                  Boshqaruvdagi faol kapital
                </span>
              </div>

              {/* 2. Investorlar */}
              <div className="rounded-2xl border border-[rgba(120,180,255,0.18)] bg-[#08101f]/70 p-4 sm:p-5 transition hover:border-[#3d95ff]/50">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#3d95ff]">
                    Investorlar
                  </span>
                  <span className="rounded-lg bg-[#3d95ff]/15 p-1.5 text-[#3d95ff]">
                    <Users className="h-4 w-4" />
                  </span>
                </div>
                <div className="text-xl sm:text-2xl lg:text-3xl font-black font-mono text-white tracking-tight truncate">
                  {liveStats.total_investors_count.toLocaleString()} nafar
                </div>
                <span className="text-[11px] text-[#8fa2c6] block mt-1 font-sans">
                  Aktiv hamkor investorlar
                </span>
              </div>

              {/* 3. Treyderlar */}
              <div className="rounded-2xl border border-[rgba(120,180,255,0.18)] bg-[#08101f]/70 p-4 sm:p-5 transition hover:border-[#8b7cff]/50">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#8b7cff]">
                    Treyderlar
                  </span>
                  <span className="rounded-lg bg-[#8b7cff]/15 p-1.5 text-[#8b7cff]">
                    <Award className="h-4 w-4" />
                  </span>
                </div>
                <div className="text-xl sm:text-2xl lg:text-3xl font-black font-mono text-white tracking-tight truncate">
                  {liveStats.total_traders_count} ta
                </div>
                <span className="text-[11px] text-[#8fa2c6] block mt-1 font-sans">
                  Saralangan MT5 treyderlari
                </span>
              </div>

              {/* 4. To'langan Foyda */}
              <div className="rounded-2xl border border-[rgba(245,158,11,0.22)] bg-[#08101f]/70 p-4 sm:p-5 transition hover:border-amber-400/50">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-amber-400">
                    To‘langan Foyda
                  </span>
                  <span className="rounded-lg bg-amber-400/15 p-1.5 text-amber-400">
                    <DollarSign className="h-4 w-4" />
                  </span>
                </div>
                <div className="text-xl sm:text-2xl lg:text-3xl font-black font-mono text-white tracking-tight truncate">
                  ${liveStats.total_payout_usd.toLocaleString('en-US', { maximumFractionDigits: 0 })}
                </div>
                <span className="text-[11px] text-[#8fa2c6] block mt-1 font-sans">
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
