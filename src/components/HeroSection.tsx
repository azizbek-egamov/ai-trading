import React, { useState, useEffect } from 'react';
import { InvestmentPool, LiveStats } from '../types';
import { api } from '../services/api';
import {
  TrendingUp,
  Coins,
  Users,
  Activity,
  ArrowRight,
  Play,
  Sparkles,
  Bot
} from 'lucide-react';

interface HeroSectionProps {
  pool: InvestmentPool | null;
  onOpenOnboarding: (role?: 'INVESTOR' | 'TRADER') => void;
  onOpenDeposit: () => void;
  onGoToProp?: () => void;
  onGoToMarketplace?: () => void;
  onGoToSignals?: () => void;
  onGoToAcademy?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  pool,
  onOpenOnboarding,
  onOpenDeposit,
}) => {
  const [liveStats, setLiveStats] = useState<LiveStats>({
    total_aum_usd: 0,
    total_investors_count: 0,
    total_traders_count: 0,
    total_payout_usd: 0,
    average_monthly_roi: '+14.8%',
    active_rounds_count: 1,
  });

  useEffect(() => {
    api.get('/invest/live-stats/')
      .then((res) => {
        if (res.data) setLiveStats(res.data);
      })
      .catch(() => {});
  }, []);

  const totalAum = pool ? parseFloat(pool.total_equity_usd) : (liveStats.total_aum_usd || 0);
  const activeInvestors = pool ? pool.total_investors_count : (liveStats.total_investors_count || 0);
  const todayProfit = liveStats.today_profit_usd ?? 0;
  const totalTrades = liveStats.total_trades_count ?? 0;

  const scrollToHowItWorks = () => {
    const el = document.getElementById('how-it-works');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="asosiy" className="relative overflow-hidden pt-8 pb-12 md:pt-14 md:pb-18 bg-[#06070a] text-white">
      {/* Background Red Ambient Glow Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#ff2a44]/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-10 right-10 w-[400px] h-[400px] bg-[#ff2a44]/10 rounded-full blur-[120px] pointer-events-none" />
      
      {/* Subtle Grid */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,42,68,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,42,68,0.03)_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] -z-10" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-10">
        
        {/* Top 2-Column Hero: Headline + Cyber Bull visual */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          
          {/* Left Column: Headline and Call-to-actions */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* 1. Tag: 🤖 Sun'iy intellekt asosida */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(255,42,68,0.35)] bg-[#12141c]/90 px-3.5 py-1.5 shadow-[0_0_15px_rgba(255,42,68,0.15)]">
              <Bot className="h-4 w-4 text-[#ff2a44]" />
              <span className="text-xs font-mono font-semibold tracking-wide text-white">
                Sun'iy intellekt asosida
              </span>
            </div>

            {/* 2. Main Title */}
            <h1 className="text-3xl sm:text-5xl lg:text-5xl xl:text-6xl font-black font-['Unbounded',sans-serif] tracking-tight text-white leading-[1.15]">
              Forex savdolarini <br />
              <span className="bg-gradient-to-r from-[#ff475f] via-[#ff2a44] to-[#ff6b81] bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(255,42,68,0.5)]">
                AI bilan soddalashtiring
              </span> <br />
              va avtomatlashtiring
            </h1>

            {/* 3. Subtitle */}
            <p className="max-w-xl text-sm sm:text-base text-[#9ca3af] leading-relaxed font-sans">
              Tahlil, signal, ta'lim va kapital boshqaruvi — barchasi bir platformada.
            </p>

            {/* 4. Action Buttons matching Mockup + Direct AI Chat */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
              <button
                type="button"
                onClick={() => onOpenOnboarding()}
                className="rounded-full bg-gradient-to-r from-[#ff2a44] to-[#d60029] hover:from-[#ff4158] hover:to-[#ff2a44] px-6 sm:px-7 py-3.5 text-sm sm:text-base font-bold text-white shadow-[0_0_30px_rgba(255,42,68,0.45)] transition-all hover:scale-105 active:scale-95 cursor-pointer flex items-center gap-2 font-sans"
              >
                <span>AI ni ishlatish</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href="https://t.me/xorazmforexadminAI_bot"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#12141c]/90 hover:bg-[#1a2338] border border-cyan-500/40 hover:border-cyan-400 px-5 sm:px-6 py-3.5 text-sm sm:text-base font-bold text-cyan-300 hover:text-white transition-all shadow-[0_0_20px_rgba(6,182,212,0.2)] hover:scale-105 active:scale-95 cursor-pointer flex items-center gap-2 font-sans"
              >
                <Bot className="h-4 w-4 text-cyan-400" />
                <span>AI bilan Gaplashish</span>
              </a>

              <button
                type="button"
                onClick={scrollToHowItWorks}
                className="rounded-full bg-[#12141c]/90 hover:bg-[#1a1e2b] border border-white/10 hover:border-[rgba(255,42,68,0.35)] px-5 py-3.5 text-sm font-semibold text-white/90 hover:text-white transition-all cursor-pointer flex items-center gap-2"
              >
                <Play className="h-3.5 w-3.5 fill-current text-white/80" />
                <span>Qanday ishlaydi?</span>
              </button>
            </div>
          </div>

          {/* Right Column: 3D Cyber Bull Visual */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="relative w-full max-w-lg aspect-[4/3] rounded-3xl overflow-hidden border border-[rgba(255,42,68,0.3)] bg-gradient-to-b from-[#141722]/80 to-[#090b10] shadow-[0_0_50px_rgba(255,42,68,0.2)] group">
              <img
                src="/images/cyber-bull.png"
                alt="XF AI Cyber Bull"
                className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#06070a] via-transparent to-transparent opacity-60" />
              <div className="absolute inset-0 bg-radial-gradient from-transparent to-[#06070a]/40" />
              
              {/* Floating Badge */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between p-3 rounded-2xl bg-[#0d0f15]/85 border border-[rgba(255,42,68,0.25)] backdrop-blur-md">
                <div className="flex items-center gap-2">
                  <div className="h-2.5 w-2.5 rounded-full bg-[#ff2a44] animate-pulse" />
                  <span className="text-xs font-mono font-bold text-white uppercase">XF AI Algo Engine</span>
                </div>
                <span className="text-xs font-mono font-bold text-emerald-400">Online 24/7</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom 4 Quick Stats Cards Grid (matching mockup) */}
        <div id="quick-stats" className="mt-12 sm:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          
          {/* Stat 1: Boshqaruvdagi summa */}
          <div className="rounded-2xl border border-[rgba(255,42,68,0.2)] bg-[#0d0f15]/90 backdrop-blur-xl p-4 sm:p-5 shadow-lg transition hover:border-[#ff2a44]/50 hover:shadow-[0_0_25px_rgba(255,42,68,0.15)] flex items-center gap-3.5">
            <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-[#ff2a44]/15 text-[#ff2a44] border border-[#ff2a44]/30 shrink-0">
              <Coins className="h-5 w-5 sm:h-6 sm:w-6" />
            </div>
            <div className="min-w-0">
              <span className="block text-[11px] sm:text-xs text-[#9ca3af] font-sans truncate">
                Boshqaruvdagi summa
              </span>
              <span className="text-base sm:text-xl font-black font-['Unbounded',sans-serif] text-white truncate block">
                ${totalAum.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>
          </div>

          {/* Stat 2: Bugungi daromad */}
          <div className="rounded-2xl border border-[rgba(255,42,68,0.2)] bg-[#0d0f15]/90 backdrop-blur-xl p-4 sm:p-5 shadow-lg transition hover:border-[#ff2a44]/50 hover:shadow-[0_0_25px_rgba(255,42,68,0.15)] flex items-center gap-3.5">
            <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 shrink-0">
              <TrendingUp className="h-5 w-5 sm:h-6 sm:w-6" />
            </div>
            <div className="min-w-0">
              <span className="block text-[11px] sm:text-xs text-[#9ca3af] font-sans truncate">
                Bugungi daromad
              </span>
              <span className="text-base sm:text-xl font-black font-['Unbounded',sans-serif] text-emerald-400 truncate block">
                {todayProfit > 0 ? `+$${todayProfit.toFixed(2)}` : todayProfit < 0 ? `-$${Math.abs(todayProfit).toFixed(2)}` : '$0.00'}
              </span>
            </div>
          </div>

          {/* Stat 3: Faol investorlar */}
          <div className="rounded-2xl border border-[rgba(255,42,68,0.2)] bg-[#0d0f15]/90 backdrop-blur-xl p-4 sm:p-5 shadow-lg transition hover:border-[#ff2a44]/50 hover:shadow-[0_0_25px_rgba(255,42,68,0.15)] flex items-center gap-3.5">
            <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-[#ff2a44]/15 text-[#ff2a44] border border-[#ff2a44]/30 shrink-0">
              <Users className="h-5 w-5 sm:h-6 sm:w-6" />
            </div>
            <div className="min-w-0">
              <span className="block text-[11px] sm:text-xs text-[#9ca3af] font-sans truncate">
                Faol investorlar
              </span>
              <span className="text-base sm:text-xl font-black font-['Unbounded',sans-serif] text-white truncate block">
                {activeInvestors || 0}
              </span>
            </div>
          </div>

          {/* Stat 4: Umumiy savdolar */}
          <div className="rounded-2xl border border-[rgba(255,42,68,0.2)] bg-[#0d0f15]/90 backdrop-blur-xl p-4 sm:p-5 shadow-lg transition hover:border-[#ff2a44]/50 hover:shadow-[0_0_25px_rgba(255,42,68,0.15)] flex items-center gap-3.5">
            <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-purple-500/15 text-purple-400 border border-purple-500/30 shrink-0">
              <Activity className="h-5 w-5 sm:h-6 sm:w-6" />
            </div>
            <div className="min-w-0">
              <span className="block text-[11px] sm:text-xs text-[#9ca3af] font-sans truncate">
                Umumiy savdolar
              </span>
              <span className="text-base sm:text-xl font-black font-['Unbounded',sans-serif] text-white truncate block">
                {totalTrades}
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
