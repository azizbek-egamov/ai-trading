import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { LeaderboardUser } from '../types';
import { Crown, Medal, Trophy, TrendingUp } from 'lucide-react';

export const LeaderboardSection: React.FC = () => {
  const [tab, setTab] = useState<'capital' | 'profit'>('capital');
  const [data, setData] = useState<{ by_capital: LeaderboardUser[]; by_profit?: LeaderboardUser[]; by_xp: LeaderboardUser[] }>({
    by_capital: [],
    by_profit: [],
    by_xp: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/users/leaderboard/')
      .then((res) => {
        if (res.data) setData(res.data);
      })
      .catch((err) => console.error("Leaderboard load error:", err))
      .finally(() => setLoading(false));
  }, []);

  const rawList = tab === 'capital'
    ? (data.by_capital || [])
    : (data.by_profit && data.by_profit.length > 0 ? data.by_profit : (data.by_capital || []));

  const rows = rawList.map((u) => {
    const dep = parseFloat(u.total_deposited_usd || u.current_value_usd || '0');
    const prof = parseFloat(u.total_profit_earned_usd || '0');
    const roi = parseFloat(u.roi_percent || '0');
    return {
      id: u.id,
      name: u.full_name,
      deposit: `$${dep.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      profit: `${prof >= 0 ? '+' : '-'}$${Math.abs(prof).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      roi: `${roi >= 0 ? '+' : ''}${roi.toFixed(2)}%`,
    };
  });

  const getRankBadge = (idx: number) => {
    if (idx === 0) return <Crown className="h-5 w-5 text-amber-400 drop-shadow-[0_0_10px_rgba(245,158,11,0.6)]" />;
    if (idx === 1) return <Medal className="h-5 w-5 text-slate-300 drop-shadow-[0_0_8px_rgba(203,213,225,0.4)]" />;
    if (idx === 2) return <Medal className="h-5 w-5 text-amber-600 drop-shadow-[0_0_8px_rgba(217,119,6,0.4)]" />;
    return <span className="font-mono text-xs font-bold text-[#9ca3af]">#{idx + 1}</span>;
  };

  return (
    <section id="leaderboard" className="relative py-14 sm:py-20 bg-[#06070a] text-white">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-10">
        
        {/* Top Header & Tabs matching Mockup */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#ff2a44]/15 border border-[#ff2a44]/30 text-[#ff2a44] shadow-[0_0_20px_rgba(255,42,68,0.2)]">
              <Trophy className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-black font-['Unbounded',sans-serif] text-white">
                Top Investorlar
              </h2>
              <p className="text-xs sm:text-sm text-[#9ca3af] font-sans">
                Platformadagi eng faol investorlar va treyderlar reytingi
              </p>
            </div>
          </div>

          {/* 2 Tabs matching Mockup */}
          <div className="inline-flex rounded-2xl border border-white/10 bg-[#0d0f15] p-1.5 shadow-inner">
            <button
              type="button"
              onClick={() => setTab('capital')}
              className={`px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                tab === 'capital'
                  ? 'bg-gradient-to-r from-[#ff2a44] to-[#d60029] text-white shadow-md shadow-[#ff2a44]/30'
                  : 'text-[#9ca3af] hover:text-white'
              }`}
            >
              Eng ko'p mablag' kiritganlar
            </button>
            <button
              type="button"
              onClick={() => setTab('profit')}
              className={`px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                tab === 'profit'
                  ? 'bg-gradient-to-r from-[#ff2a44] to-[#d60029] text-white shadow-md shadow-[#ff2a44]/30'
                  : 'text-[#9ca3af] hover:text-white'
              }`}
            >
              Eng ko'p daromad qilganlar
            </button>
          </div>
        </div>

        {/* Table Container */}
        <div className="rounded-3xl border border-[rgba(255,42,68,0.22)] bg-[#0d0f15]/90 backdrop-blur-xl overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.02] text-[11px] font-mono uppercase tracking-wider text-[#9ca3af]">
                  <th className="py-4 px-4 sm:px-6 w-16">#</th>
                  <th className="py-4 px-4 sm:px-6">Investor</th>
                  <th className="py-4 px-4 sm:px-6">Kiritilgan mablag'</th>
                  <th className="py-4 px-4 sm:px-6">Umumiy daromad</th>
                  <th className="py-4 px-4 sm:px-6 text-right">Natija</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-xs sm:text-sm">
                {rows.length > 0 ? (
                  rows.map((row, idx) => (
                    <tr
                      key={row.id}
                      className="hover:bg-white/[0.04] transition group"
                    >
                      <td className="py-4 px-4 sm:px-6 font-mono font-bold">
                        <div className="flex items-center">
                          {getRankBadge(idx)}
                        </div>
                      </td>
                      <td className="py-4 px-4 sm:px-6 font-semibold text-white">
                        <span className="font-['Unbounded',sans-serif] text-xs sm:text-sm">
                          {row.name}
                        </span>
                      </td>
                      <td className="py-4 px-4 sm:px-6 font-mono font-bold text-white">
                        {row.deposit}
                      </td>
                      <td className="py-4 px-4 sm:px-6 font-mono font-bold text-emerald-400">
                        {row.profit}
                      </td>
                      <td className="py-4 px-4 sm:px-6 text-right font-mono">
                        <span className="inline-block rounded-full bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 text-xs font-bold text-emerald-400 shadow-sm">
                          {row.roi}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="py-10 text-center text-xs font-mono text-[#9ca3af]">
                      {loading ? "Yuklanmoqda..." : "Hozircha reytingda faol investorlar mavjud emas."}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </section>
  );
};
