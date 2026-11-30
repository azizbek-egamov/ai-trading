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
    <div className="border-b border-[rgba(120,180,255,0.14)] bg-[#08101f]/92 backdrop-blur-xl sticky top-16 sm:top-20 z-30 transition-colors shadow-lg overflow-hidden text-[#eaf2ff]">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 py-2 sm:py-2.5">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2 sm:gap-2.5">
          
          {/* Left: Key Institutional Live Metrics */}
          <div className="flex items-center gap-3 sm:gap-5 overflow-x-auto no-scrollbar py-0.5 text-xs select-none">
            
            {/* AUM */}
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="ld-live" />
              <span className="text-[#8fa2c6] font-mono font-bold uppercase tracking-wider text-[11px]">G‘azna (AUM):</span>
              <strong className="text-[#3fe0ff] font-mono font-black text-sm">
                ${stats.total_aum_usd.toLocaleString('en-US', { maximumFractionDigits: 0 })}
              </strong>
            </div>

            <div className="h-3 w-px bg-[rgba(120,180,255,0.2)] shrink-0" />

            {/* Total Investors */}
            <div className="flex items-center gap-1.5 shrink-0">
              <Users className="h-3.5 w-3.5 text-[#3d95ff]" />
              <span className="text-[#8fa2c6] font-mono text-[11px]">Investorlar:</span>
              <strong className="text-white font-mono font-black text-sm">
                {stats.total_investors_count.toLocaleString()}
              </strong>
            </div>

            <div className="h-3 w-px bg-[rgba(120,180,255,0.2)] shrink-0 hidden sm:block" />

            {/* Certified Traders */}
            <div className="flex items-center gap-1.5 shrink-0 hidden sm:flex">
              <Award className="h-3.5 w-3.5 text-[#8b7cff]" />
              <span className="text-[#8fa2c6] font-mono text-[11px]">Treyderlar:</span>
              <strong className="text-[#8b7cff] font-mono font-black text-sm">
                {stats.total_traders_count} ta
              </strong>
            </div>

            <div className="h-3 w-px bg-[rgba(120,180,255,0.2)] shrink-0 hidden md:block" />

            {/* Payouts */}
            <div className="flex items-center gap-1.5 shrink-0 hidden md:flex">
              <DollarSign className="h-3.5 w-3.5 text-amber-400" />
              <span className="text-[#8fa2c6] font-mono text-[11px]">To‘langan:</span>
              <strong className="text-amber-300 font-mono font-black text-sm">
                ${stats.total_payout_usd.toLocaleString('en-US', { maximumFractionDigits: 0 })}
              </strong>
            </div>

            <div className="h-3 w-px bg-[rgba(120,180,255,0.2)] shrink-0 hidden lg:block" />

            {/* Monthly Return */}
            <div className="flex items-center gap-1.5 shrink-0 hidden lg:flex">
              <TrendingUp className="h-3.5 w-3.5 text-[#3fe0ff]" />
              <span className="text-[#8fa2c6] font-mono text-[11px]">O‘rtacha Oylik:</span>
              <span className="rounded-full bg-[#3fe0ff]/15 border border-[#3fe0ff]/30 px-2 py-0.5 text-[11px] font-mono font-black text-[#3fe0ff]">
                {stats.average_monthly_roi}
              </span>
            </div>

          </div>

          {/* Right: Live Dynamic Activity Event Stream */}
          <div className="flex items-center gap-2 text-xs shrink-0 bg-[#0e162c]/80 border border-[rgba(120,180,255,0.2)] rounded-xl px-3 py-1 text-[#eaf2ff]">
            <Activity className="h-3.5 w-3.5 text-[#3fe0ff] animate-pulse shrink-0" />
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#8fa2c6] shrink-0">
              Jonli Harakat:
            </span>
            {activeActivity ? (
              <div className="flex items-center gap-1.5 truncate max-w-[280px] sm:max-w-[340px]">
                <strong className="text-white font-bold">{activeActivity.name}</strong>
                <span className="text-[#8fa2c6] truncate">{activeActivity.action}</span>
                <span className="text-[10px] text-[#3fe0ff] font-mono font-bold shrink-0">
                  ⚡ hozir
                </span>
              </div>
            ) : (
              <span className="text-[#5e6f92] text-xs">Yangi investitsiyalar kutilmoqda...</span>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

