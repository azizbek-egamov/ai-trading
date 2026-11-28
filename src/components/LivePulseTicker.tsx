import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { LiveStats, LiveActivityItem } from '../types';
import {
  TrendingUp,
  Users,
  Award,
  DollarSign,
  ShieldCheck,
  Zap,
  ArrowUpRight,
  Activity
} from 'lucide-react';

export const LivePulseTicker: React.FC = () => {
  const [stats, setStats] = useState<LiveStats>({
    total_aum_usd: 1248650,
    total_investors_count: 1420,
    total_traders_count: 28,
    total_payout_usd: 384200,
    average_monthly_roi: '+14.8%',
    active_rounds_count: 3,
  });

  const [activities, setActivities] = useState<LiveActivityItem[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    // Fetch live stats
    api.get('/invest/live-stats/')
      .then((res) => {
        if (res.data) setStats(res.data);
      })
      .catch(() => {});

    // Fetch live activities
    api.get('/invest/live-activity/')
      .then((res) => {
        if (Array.isArray(res.data) && res.data.length > 0) {
          setActivities(res.data);
        }
      })
      .catch(() => {});

    // Rotate through activities every 4.5 seconds
    const interval = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % 10);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  const activeActivity = activities.length > 0 ? activities[currentIdx % activities.length] : null;

  return (
    <div className="border-b border-slate-200 bg-white/95 backdrop-blur-md sticky top-16 sm:top-20 z-30 transition-colors shadow-sm overflow-hidden">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 py-2 sm:py-2.5">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2 sm:gap-2.5">
          
          {/* Left: Key Institutional Live Metrics */}
          <div className="flex items-center gap-3 sm:gap-5 overflow-x-auto no-scrollbar py-0.5 text-xs select-none">
            
            {/* AUM */}
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-slate-500 font-semibold uppercase tracking-wider text-[11px]">G‘azna (AUM):</span>
              <strong className="text-emerald-600 font-mono font-black text-sm">
                ${stats.total_aum_usd.toLocaleString('en-US', { maximumFractionDigits: 0 })}
              </strong>
            </div>

            <div className="h-3 w-px bg-slate-200 shrink-0" />

            {/* Total Investors */}
            <div className="flex items-center gap-1.5 shrink-0">
              <Users className="h-3.5 w-3.5 text-blue-500" />
              <span className="text-slate-500 font-semibold text-[11px]">Investorlar:</span>
              <strong className="text-slate-900 font-mono font-black text-sm">
                {stats.total_investors_count.toLocaleString()}
              </strong>
            </div>

            <div className="h-3 w-px bg-slate-200 shrink-0 hidden sm:block" />

            {/* Certified Traders */}
            <div className="flex items-center gap-1.5 shrink-0 hidden sm:flex">
              <Award className="h-3.5 w-3.5 text-amber-500" />
              <span className="text-slate-500 font-semibold text-[11px]">Treyderlar:</span>
              <strong className="text-amber-600 font-mono font-black text-sm">
                {stats.total_traders_count} ta
              </strong>
            </div>

            <div className="h-3 w-px bg-slate-200 shrink-0 hidden md:block" />

            {/* Payouts */}
            <div className="flex items-center gap-1.5 shrink-0 hidden md:flex">
              <DollarSign className="h-3.5 w-3.5 text-emerald-600" />
              <span className="text-slate-500 font-semibold text-[11px]">To‘langan Foyda:</span>
              <strong className="text-slate-700 font-mono font-black text-sm">
                ${stats.total_payout_usd.toLocaleString('en-US', { maximumFractionDigits: 0 })}
              </strong>
            </div>

            <div className="h-3 w-px bg-slate-200 shrink-0 hidden lg:block" />

            {/* Monthly Return */}
            <div className="flex items-center gap-1.5 shrink-0 hidden lg:flex">
              <TrendingUp className="h-3.5 w-3.5 text-emerald-600" />
              <span className="text-slate-500 font-semibold text-[11px]">O‘rtacha Oylik:</span>
              <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[11px] font-black text-emerald-700">
                {stats.average_monthly_roi}
              </span>
            </div>

          </div>

          {/* Right: Live Dynamic Activity Event Stream */}
          <div className="flex items-center gap-2 text-xs shrink-0 bg-slate-50 border border-slate-200 rounded-xl px-3 py-1">
            <Activity className="h-3.5 w-3.5 text-emerald-600 animate-pulse shrink-0" />
            <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 shrink-0">
              Jonli Harakat:
            </span>
            {activeActivity ? (
              <div className="flex items-center gap-1.5 truncate max-w-[280px] sm:max-w-[340px]">
                <strong className="text-slate-900 font-bold">{activeActivity.name}</strong>
                <span className="text-slate-600 truncate">{activeActivity.action}</span>
                <span className="text-[10px] text-emerald-600 font-mono font-bold shrink-0">
                  ⚡ hozir
                </span>
              </div>
            ) : (
              <span className="text-slate-400 text-xs">Yangi investitsiyalar kutilmoqda...</span>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

