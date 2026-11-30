import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { NAVHistoryPoint, TradeSession } from '../types';
import { Reveal } from './Reveal';
import { History, Activity } from 'lucide-react';

interface NAVChartSectionProps {
  navHistory: NAVHistoryPoint[];
  sessions: TradeSession[];
}

export const NAVChartSection: React.FC<NAVChartSectionProps> = ({ navHistory, sessions }) => {
  const chartData = (navHistory.length > 0 ? navHistory : [
    { recorded_at: '2026-11-20', nav: '1.0000' },
    { recorded_at: '2026-11-21', nav: '1.0058' }
  ]).map((pt, idx) => ({
    name: pt.recorded_at ? new Date(pt.recorded_at).toLocaleDateString('uz-UZ', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : `Nuqta ${idx+1}`,
    nav: parseFloat(pt.nav),
  }));

  return (
    <section className="relative py-16 md:py-24 border-t border-[rgba(120,180,255,0.12)]">
      {/* Background radial glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(61,149,255,0.06)_0%,transparent_75%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <Reveal direction="up" delay={0}>
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="ld-badge inline-flex items-center gap-2 font-mono text-xs">
              <Activity className="h-3.5 w-3.5 text-[#3fe0ff]" />
              <span>Shaffof Matematik Model</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight font-display">
              Investment Units va NAV O‘sish Grafigi
            </h2>
            <p className="text-[#8fa2c6] text-base sm:text-lg font-sans">
              Master Account savdolaridan olingan har bir dollar to‘g‘ridan-to‘g‘ri NAV narxini oshiradi.
              Hech qanday eski foyda yangi investorlarga adolatsiz berilmaydi.
            </p>
          </div>
        </Reveal>

        {/* Interactive Chart Container */}
        <Reveal direction="up" delay={120}>
          <div className="mt-12 ld-card !rounded-3xl !p-6 sm:!p-8 shadow-2xl relative overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[rgba(120,180,255,0.15)]">
              <div>
                <span className="text-xs font-bold uppercase text-[#8fa2c6] tracking-wider font-mono">
                  NAV Dinamikasi (USD)
                </span>
                <div className="flex items-center gap-3 mt-1.5">
                  <span className="text-3xl sm:text-4xl font-bold text-white font-mono">
                    ${chartData[chartData.length - 1]?.nav.toFixed(4) || '1.0058'}
                  </span>
                  <span className="rounded-full bg-emerald-500/15 border border-emerald-400/30 px-3 py-0.5 text-xs font-mono font-bold text-emerald-300">
                    Faol o‘sish
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 text-xs text-[#8fa2c6] font-mono">
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#3fe0ff] shadow-[0_0_8px_#3fe0ff]" />
                  NAV Trayektoriyasi
                </span>
                <span>•</span>
                <span>Baza: $1.0000 USD</span>
              </div>
            </div>

            {/* Recharts Area */}
            <div className="h-[280px] sm:h-[360px] w-full pt-6">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="navGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3fe0ff" stopOpacity={0.35}/>
                      <stop offset="95%" stopColor="#3fe0ff" stopOpacity={0.0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" stroke="#5e6f92" fontSize={11} tickLine={false} fontFamily="JetBrains Mono, monospace" />
                  <YAxis
                    stroke="#5e6f92"
                    fontSize={11}
                    domain={['dataMin - 0.005', 'dataMax + 0.005']}
                    tickFormatter={(val) => `$${val.toFixed(3)}`}
                    tickLine={false}
                    fontFamily="JetBrains Mono, monospace"
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0c162e',
                      borderColor: 'rgba(120,180,255,0.25)',
                      borderRadius: '1rem',
                      color: '#ffffff',
                      boxShadow: '0 15px 35px rgba(0, 0, 0, 0.6)',
                      fontFamily: 'JetBrains Mono, monospace'
                    }}
                    formatter={(value: any) => [`$${Number(value).toFixed(4)} USD`, 'NAV Narxi']}
                  />
                  <Area
                    type="monotone"
                    dataKey="nav"
                    stroke="#3fe0ff"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#navGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Reveal>

        {/* Recent Trade Sessions Table */}
        <Reveal direction="up" delay={180}>
          <div className="mt-12 ld-card !rounded-3xl !p-6 sm:!p-8 shadow-2xl relative overflow-hidden">
            <div className="flex items-center justify-between pb-6 border-b border-[rgba(120,180,255,0.15)]">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#3d95ff]/15 border border-[#3d95ff]/35 text-[#3fe0ff]">
                  <History className="h-5 w-5" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white font-display">
                  So‘nggi Savdo Sessiyalari Natijalari
                </h3>
              </div>
              <span className="text-xs font-mono text-[#8fa2c6]">
                50/50 Avtomatik taqsimot
              </span>
            </div>

            <div className="overflow-x-auto mt-4">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[rgba(120,180,255,0.12)] text-xs font-mono font-bold uppercase text-[#8fa2c6]">
                    <th className="py-3 px-4">Sessiya ID</th>
                    <th className="py-3 px-4">Model</th>
                    <th className="py-3 px-4">Yalpi Foyda</th>
                    <th className="py-3 px-4">XF Ulushi (50%)</th>
                    <th className="py-3 px-4 text-emerald-400">Investorlar (50%)</th>
                    <th className="py-3 px-4">NAV Natijasi</th>
                    <th className="py-3 px-4">Sana</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[rgba(120,180,255,0.08)] font-sans">
                  {sessions.length > 0 ? (
                    sessions.map((sess) => (
                      <tr key={sess.id} className="hover:bg-[#101b38]/50 transition">
                        <td className="py-3.5 px-4 font-mono font-bold text-white">
                          {sess.session_id}
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="rounded bg-[#3d95ff]/15 border border-[#3d95ff]/30 px-2 py-0.5 text-xs text-[#3fe0ff] font-mono font-bold">
                            {sess.trader_type === 'XF' ? 'XF Master' : 'Treyder'}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 font-bold text-white font-mono">
                          +${parseFloat(sess.gross_profit_usd).toFixed(2)}
                        </td>
                        <td className="py-3.5 px-4 font-mono text-[#8fa2c6]">
                          ${parseFloat(sess.xf_share_usd).toFixed(2)}
                        </td>
                        <td className="py-3.5 px-4 font-bold text-emerald-400 font-mono">
                          +${parseFloat(sess.investors_share_usd).toFixed(2)}
                        </td>
                        <td className="py-3.5 px-4 font-mono text-[#3fe0ff] font-bold">
                          ${parseFloat(sess.nav_after).toFixed(4)}
                        </td>
                        <td className="py-3.5 px-4 text-xs text-[#5e6f92] font-mono">
                          {new Date(sess.created_at).toLocaleDateString('uz-UZ')}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={7} className="py-8 text-center text-[#5e6f92] font-sans">
                        Hozircha ochiq sessiyalar mavjud emas.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
};
