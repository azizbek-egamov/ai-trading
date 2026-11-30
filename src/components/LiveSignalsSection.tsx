import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Reveal } from './Reveal';
import {
  Radio,
  Send,
  ExternalLink,
  Copy,
  Check
} from 'lucide-react';

interface TradingSignal {
  id: number;
  pair: string;
  action: 'BUY' | 'SELL' | 'BUY_LIMIT' | 'SELL_LIMIT';
  action_display: string;
  timeframe: string;
  entry_price: string;
  stop_loss: string;
  take_profit_1: string;
  take_profit_2: string | null;
  take_profit_3: string | null;
  risk_reward: string;
  status: 'ACTIVE' | 'TP1_HIT' | 'TP2_HIT' | 'TP3_HIT' | 'SL_HIT' | 'CLOSED' | 'CANCELLED';
  status_display: string;
  pips_result: number;
  notes: string;
  telegram_channel: string;
  created_at: string;
}

interface SignalStats {
  total_signals: number;
  active_signals: number;
  wins: number;
  losses: number;
  win_rate: number;
  total_pips: number;
}

export const LiveSignalsSection: React.FC = () => {
  const [signals, setSignals] = useState<TradingSignal[]>([]);
  const [stats, setStats] = useState<SignalStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'ALL' | 'ACTIVE' | 'WINS'>('ALL');
  const [copiedId, setCopiedId] = useState<number | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [resSignals, resStats] = await Promise.all([
          api.get('/signals/'),
          api.get('/signals/stats/'),
        ]);
        setSignals(resSignals.data.results || resSignals.data || []);
        setStats(resStats.data);
      } catch (err) {
        console.error('Signallarni yuklashda xatolik:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleCopySignal = (sig: TradingSignal) => {
    const text = `${sig.pair} ${sig.action} @ ${sig.entry_price}\nSL: ${sig.stop_loss}\nTP1: ${sig.take_profit_1}\nManba: @xorazmforex`;
    navigator.clipboard.writeText(text);
    setCopiedId(sig.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const filteredSignals = signals.filter((s) => {
    if (filter === 'ACTIVE') return s.status === 'ACTIVE';
    if (filter === 'WINS') return ['TP1_HIT', 'TP2_HIT', 'TP3_HIT', 'CLOSED'].includes(s.status);
    return true;
  });

  return (
    <section className="relative py-16 md:py-24 border-t border-[rgba(120,180,255,0.12)]" id="signals">
      {/* Background ambient light */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl h-[450px] bg-[radial-gradient(ellipse_at_center,rgba(61,149,255,0.06)_0%,transparent_75%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header with Title and Telegram Channel Callout */}
        <Reveal direction="up">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="ld-badge inline-flex items-center gap-2 font-mono text-xs mb-3">
                <Radio className="h-3.5 w-3.5 text-[#3fe0ff] animate-pulse" />
                <span>Jonli Savdo Signallari & Tahlillar</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight font-display">
                Forex Bozorida{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3fe0ff] to-[#3d95ff]">
                  Aniq va Bepul Signallar
                </span>
              </h2>
              <p className="max-w-2xl text-[#8fa2c6] text-sm sm:text-base mt-2 font-sans">
                Admin va professional treyderlarimiz ochayotgan har bir bitim bevosita Telegram kanalimizga va saytimizga real vaqtda joylab boriladi.
              </p>
            </div>

            {/* Telegram Lead Button */}
            <div className="shrink-0 w-full sm:w-auto">
              <a
                href="https://t.me/xorazmforex"
                target="_blank"
                rel="noreferrer"
                className="ld-btn group flex sm:inline-flex items-center justify-center gap-3 text-xs sm:text-sm font-sans"
              >
                <Send className="h-4 w-4 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition shrink-0" />
                <span className="truncate">Telegram Kanalga Ulanish (@xorazmforex)</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" />
              </a>
            </div>
          </div>
        </Reveal>

        {/* Stats Strip */}
        {stats && (
          <Reveal direction="up" delay={80}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="ld-card !rounded-2xl !p-4">
                <span className="text-[11px] font-mono font-bold uppercase text-[#8fa2c6] block mb-1">
                  Jami Signallar:
                </span>
                <div className="text-2xl font-bold font-mono text-white">
                  {stats.total_signals} ta
                </div>
                <span className="text-[10px] text-[#5e6f92] mt-1 block font-mono">Tarixiy hisobot</span>
              </div>

              <div className="ld-card !rounded-2xl !p-4 border-[#3fe0ff]/30">
                <span className="text-[11px] font-mono font-bold uppercase text-[#3fe0ff] block mb-1">
                  Faol Signallar:
                </span>
                <div className="text-2xl font-bold font-mono text-[#3fe0ff]">
                  {stats.active_signals} ta
                </div>
                <span className="text-[10px] text-[#8fa2c6] mt-1 block font-mono">Bozorda ochiq</span>
              </div>

              <div className="ld-card !rounded-2xl !p-4 border-emerald-400/30">
                <span className="text-[11px] font-mono font-bold uppercase text-emerald-400 block mb-1">
                  Yutuq Aniqligi:
                </span>
                <div className="text-2xl font-bold font-mono text-emerald-400">
                  {stats.win_rate}%
                </div>
                <span className="text-[10px] text-emerald-400/80 mt-1 block font-mono">
                  {stats.wins} yutuq / {stats.losses} zarar
                </span>
              </div>

              <div className="ld-card !rounded-2xl !p-4 border-amber-400/30">
                <span className="text-[11px] font-mono font-bold uppercase text-amber-300 block mb-1">
                  Jami Punktlar:
                </span>
                <div className="text-2xl font-bold font-mono text-amber-300">
                  {stats.total_pips > 0 ? `+${stats.total_pips}` : stats.total_pips} Pips
                </div>
                <span className="text-[10px] text-amber-300/80 mt-1 block font-mono">
                  Sof foyda punktlari
                </span>
              </div>
            </div>
          </Reveal>
        )}

        {/* Filter Navigation Tabs */}
        <Reveal direction="up" delay={120}>
          <div className="flex items-center gap-2 mb-6 border-b border-[rgba(120,180,255,0.12)] pb-3">
            <button
              onClick={() => setFilter('ALL')}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition cursor-pointer ${
                filter === 'ALL'
                  ? 'bg-[#3d95ff] text-white shadow-[0_0_15px_rgba(61,149,255,0.4)]'
                  : 'text-[#8fa2c6] hover:text-white hover:bg-[#101b38]'
              }`}
            >
              Barcha Signallar ({signals.length})
            </button>
            <button
              onClick={() => setFilter('ACTIVE')}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition cursor-pointer flex items-center gap-1.5 ${
                filter === 'ACTIVE'
                  ? 'bg-[#3fe0ff] text-slate-950 font-bold shadow-[0_0_15px_rgba(63,224,255,0.4)]'
                  : 'text-[#8fa2c6] hover:text-[#3fe0ff] hover:bg-[#101b38]'
              }`}
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
              <span>Faol Signallar</span>
            </button>
            <button
              onClick={() => setFilter('WINS')}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition cursor-pointer ${
                filter === 'WINS'
                  ? 'bg-emerald-500 text-white shadow-[0_0_15px_rgba(16,185,129,0.4)]'
                  : 'text-[#8fa2c6] hover:text-emerald-400 hover:bg-[#101b38]'
              }`}
            >
              Yutuqlar (TP Urilganlar)
            </button>
          </div>
        </Reveal>

        {/* Signals Grid */}
        <Reveal direction="up" delay={160}>
          {loading ? (
            <div className="p-12 text-center text-xs font-mono text-[#8fa2c6]">
              Signallar yuklanmoqda...
            </div>
          ) : filteredSignals.length === 0 ? (
            <div className="p-12 text-center ld-card !rounded-3xl">
              <Radio className="mx-auto h-10 w-10 text-[#5e6f92] mb-3" />
              <h4 className="text-sm font-bold text-white font-display">Ushbu toifada signallar topilmadi</h4>
              <p className="text-xs text-[#8fa2c6] mt-1 font-sans">
                Yangi signallar e'lon qilinishi bilan shu yerda paydo bo‘ladi.
              </p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredSignals.map((sig) => {
                const isBuy = sig.action.includes('BUY');
                const isHit = ['TP1_HIT', 'TP2_HIT', 'TP3_HIT', 'CLOSED'].includes(sig.status);

                return (
                  <div
                    key={sig.id}
                    className="ld-card !rounded-3xl !p-5 flex flex-col justify-between hover:border-[#3fe0ff]/50 transition hover:-translate-y-0.5 group"
                  >
                    <div>
                      {/* Top Header: Pair, Action Badge, Time */}
                      <div className="flex items-center justify-between border-b border-[rgba(120,180,255,0.12)] pb-3 mb-3">
                        <div className="flex items-center gap-2">
                          <strong className="text-lg font-bold text-white font-mono tracking-tight">
                            {sig.pair}
                          </strong>
                          <span
                            className={`rounded-lg px-2 py-0.5 text-[10px] font-mono font-bold uppercase border ${
                              isBuy
                                ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30'
                                : 'bg-rose-500/15 text-rose-300 border-rose-400/30'
                            }`}
                          >
                            {sig.action} ({sig.timeframe})
                          </span>
                        </div>

                        {sig.status === 'ACTIVE' ? (
                          <span className="rounded-full bg-[#3d95ff]/15 border border-[#3d95ff]/35 px-2 py-0.5 text-[10px] font-mono font-bold text-[#3fe0ff] flex items-center gap-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#3fe0ff] animate-ping" />
                            Ochiq
                          </span>
                        ) : (
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-mono font-bold border ${
                              isHit
                                ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30'
                                : 'bg-rose-500/15 text-rose-300 border-rose-400/30'
                            }`}
                          >
                            {sig.status_display}
                          </span>
                        )}
                      </div>

                      {/* Prices Box */}
                      <div className="space-y-2 rounded-2xl bg-[#080e1e]/85 p-3.5 border border-[rgba(120,180,255,0.12)] font-mono text-xs mb-3">
                        <div className="flex justify-between items-center text-[#8fa2c6]">
                          <span className="text-[11px] uppercase font-mono">
                            Kirish (Entry):
                          </span>
                          <strong className="text-white">{sig.entry_price}</strong>
                        </div>

                        <div className="flex justify-between items-center text-rose-400">
                          <span className="text-[11px] uppercase font-mono">
                            Stop Loss (SL):
                          </span>
                          <strong className="text-rose-300">{sig.stop_loss}</strong>
                        </div>

                        <div className="flex justify-between items-center text-emerald-400">
                          <span className="text-[11px] uppercase font-mono">
                            Take Profit 1:
                          </span>
                          <strong className="text-emerald-300">{sig.take_profit_1}</strong>
                        </div>

                        {sig.take_profit_2 && (
                          <div className="flex justify-between items-center text-emerald-400">
                            <span className="text-[11px] uppercase font-mono">
                              Take Profit 2:
                            </span>
                            <strong className="text-emerald-300">{sig.take_profit_2}</strong>
                          </div>
                        )}
                      </div>

                      {sig.notes && (
                        <p className="text-xs text-[#8fa2c6] italic mb-4 leading-relaxed line-clamp-2 font-sans">
                          "{sig.notes}"
                        </p>
                      )}
                    </div>

                    {/* Bottom Actions */}
                    <div className="border-t border-[rgba(120,180,255,0.12)] pt-3 flex items-center justify-between">
                      <span className="text-[10px] text-[#8fa2c6] font-mono">
                        R:R <strong className="text-white">{sig.risk_reward}</strong>
                        {sig.pips_result !== 0 && (
                          <span className={`ml-2 font-bold font-mono ${sig.pips_result > 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                            {sig.pips_result > 0 ? `+${sig.pips_result}` : sig.pips_result} pips
                          </span>
                        )}
                      </span>

                      <button
                        onClick={() => handleCopySignal(sig)}
                        className="ld-btn2 !py-1.5 !px-3 inline-flex items-center gap-1.5 text-xs font-mono font-bold cursor-pointer"
                      >
                        {copiedId === sig.id ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-400" />
                            <span className="text-emerald-300">Nusxalandi!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5 text-[#8fa2c6]" />
                            <span>Nusxalash</span>
                          </>
                        )}
                      </button>
                    </div>

                  </div>
                );
              })}
            </div>
          )}
        </Reveal>

      </div>
    </section>
  );
};
