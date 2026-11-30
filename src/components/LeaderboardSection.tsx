import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { LeaderboardUser } from '../types';
import { Reveal } from './Reveal';
import { Crown, Medal, Sparkles, DollarSign } from 'lucide-react';

export const LeaderboardSection: React.FC = () => {
  const [tab, setTab] = useState<'capital' | 'xp'>('capital');
  const [data, setData] = useState<{ by_capital: LeaderboardUser[]; by_xp: LeaderboardUser[] }>({
    by_capital: [],
    by_xp: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/users/leaderboard/')
      .then((res) => {
        setData(res.data);
      })
      .catch((err) => console.error("Leaderboard load error:", err))
      .finally(() => setLoading(false));
  }, []);

  const list = tab === 'capital' ? data.by_capital : data.by_xp;

  const getRankBadge = (idx: number) => {
    if (idx === 0) return <Crown className="h-5 w-5 text-amber-400 drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]" />;
    if (idx === 1) return <Medal className="h-5 w-5 text-slate-300 drop-shadow-[0_0_8px_rgba(203,213,225,0.4)]" />;
    if (idx === 2) return <Medal className="h-5 w-5 text-amber-600 drop-shadow-[0_0_8px_rgba(217,119,6,0.4)]" />;
    return <span className="font-mono text-xs font-bold text-[#7e95b7]">#{idx + 1}</span>;
  };

  return (
    <section id="leaderboard-section" className="py-16 md:py-24 bg-transparent border-t border-white/10 relative">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <Reveal direction="up">
          <div className="text-center space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400 font-mono">
              Reyting va Gamifikatsiya
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight font-['Unbounded',sans-serif]">
              Xorazm Forex TOP Ishtirokchilari
            </h2>
            <p className="text-[#8fa2c6] text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              Eng yirik portfel egalari va faollik uchun XP ballar to‘plagan yetakchilar ro‘yxati.
            </p>

            {/* Tab Switcher */}
            <div className="inline-flex rounded-2xl border border-white/10 bg-[#080d1a] p-1.5 mt-4 shadow-inner">
              <button
                onClick={() => setTab('capital')}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                  tab === 'capital'
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25 font-black'
                    : 'text-[#8fa2c6] hover:text-white'
                }`}
              >
                <DollarSign className="h-4 w-4" />
                TOP Kapital Egalari
              </button>
              <button
                onClick={() => setTab('xp')}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                  tab === 'xp'
                    ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 shadow-lg shadow-amber-500/25 font-black'
                    : 'text-[#8fa2c6] hover:text-white'
                }`}
              >
                <Sparkles className="h-4 w-4" />
                TOP XP Ballar
              </button>
            </div>
          </div>
        </Reveal>

        {/* Table / List */}
        <Reveal direction="up" delay={120}>
          <div className="mt-10 rounded-3xl border border-white/10 bg-[#0c1427]/85 backdrop-blur-xl p-4 sm:p-6 shadow-2xl">
            {loading ? (
              <div className="py-12 text-center text-[#7e95b7] font-mono text-xs">Yuklanmoqda...</div>
            ) : list.length > 0 ? (
              <div className="divide-y divide-white/5">
                {list.map((u, idx) => (
                  <div
                    key={u.id}
                    className="flex items-center justify-between py-3.5 px-4 hover:bg-white/[0.04] rounded-2xl transition"
                  >
                    <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1 mr-2">
                      <div className="flex h-8 w-8 items-center justify-center shrink-0">
                        {getRankBadge(idx)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="font-bold text-sm text-white block truncate font-['Unbounded',sans-serif]">
                          {u.full_name}
                        </span>
                        <span className="text-[11px] font-semibold text-[#7e95b7] block truncate font-mono">
                          {u.role === 'ADMIN' ? 'XF Jamoasi' : 'Investor'}
                        </span>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      {tab === 'capital' ? (
                        <div>
                          <span className="block font-black font-mono text-base text-emerald-400">
                            ${parseFloat(u.current_value_usd).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                          </span>
                          <span className="text-[11px] text-[#7e95b7] font-mono">
                            {parseFloat(u.units).toFixed(2)} Units
                          </span>
                        </div>
                      ) : (
                        <div>
                          <span className="block font-black font-mono text-base text-amber-400">
                            {u.xp_points} XP
                          </span>
                          <span className="text-[10px] text-[#7e95b7] uppercase font-bold tracking-wider font-mono">
                            Daraja: Faol
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-10 text-center text-[#7e95b7] font-mono text-xs">
                Ishtirokchilar topilmadi.
              </div>
            )}
          </div>
        </Reveal>

      </div>
    </section>
  );
};
