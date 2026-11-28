import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Reveal } from './Reveal';
import {
  Radio,
  Send,
  TrendingUp,
  TrendingDown,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Sparkles,
  ExternalLink,
  ShieldCheck,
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
    <section className="py-16 md:py-24 bg-gradient-to-b from-white via-slate-50/50 to-white border-t border-slate-200" id="signals">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header with Title and Telegram Channel Callout */}
        <Reveal direction="up">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3.5 py-1 text-xs font-black uppercase tracking-wider text-sky-800 mb-3">
                <Radio className="h-3.5 w-3.5 text-sky-600 animate-pulse" />
                <span>Jonli Savdo Signallari & Tahlillar</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                Forex Bozorida{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-blue-700">
                  Aniq va Bepul Signallar
                </span>
              </h2>
              <p className="max-w-2xl text-slate-600 text-sm sm:text-base mt-2">
                Admin va professional treyderlarimiz ochayotgan har bir bitim bevosita Telegram kanalimizga va saytimizga real vaqtda joylab boriladi.
              </p>
            </div>

            {/* Telegram Lead Button */}
            <div className="shrink-0 w-full sm:w-auto">
              <a
                href="https://t.me/xorazmforex"
                target="_blank"
                rel="noreferrer"
                className="group flex sm:inline-flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 px-4 sm:px-5 py-3 text-xs sm:text-sm font-black text-white hover:from-sky-400 hover:to-blue-500 shadow-md shadow-sky-500/25 transition cursor-pointer text-center max-w-full"
              >
                <Send className="h-4 w-4 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition shrink-0" />
                <span className="truncate">Telegram Kanalga Ulanish (@xorazmforex)</span>
                <ExternalLink className="h-3.5 w-3.5 text-sky-200 shrink-0" />
              </a>
            </div>
          </div>
        </Reveal>

        {/* Stats Strip */}
        {stats && (
          <Reveal direction="up" delay={80}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
                <span className="text-[11px] font-bold uppercase text-slate-600 block mb-1">
                  Jami Signallar:
                </span>
                <div className="text-2xl font-black font-mono text-slate-900">
                  {stats.total_signals} ta
                </div>
                <span className="text-[10px] text-slate-600 mt-1 block">Tarixiy hisobot</span>
              </div>

              <div className="rounded-2xl border border-sky-200 bg-sky-50/50 p-4 shadow-2xs">
                <span className="text-[11px] font-bold uppercase text-sky-800 block mb-1">
                  Faol Signallar:
                </span>
                <div className="text-2xl font-black font-mono text-sky-800">
                  {stats.active_signals} ta
                </div>
                <span className="text-[10px] text-sky-700 mt-1 block font-medium">Bozorda ochiq</span>
              </div>

              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 shadow-2xs">
                <span className="text-[11px] font-bold uppercase text-emerald-800 block mb-1">
                  Yutuq Aniqligi:
                </span>
                <div className="text-2xl font-black font-mono text-emerald-800">
                  {stats.win_rate}%
                </div>
                <span className="text-[10px] text-emerald-700 mt-1 block font-medium">
                  {stats.wins} yutuq / {stats.losses} zarar
                </span>
              </div>

              <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-4 shadow-2xs">
                <span className="text-[11px] font-bold uppercase text-amber-800 block mb-1">
                  Jami Punktlar:
                </span>
                <div className="text-2xl font-black font-mono text-amber-800">
                  {stats.total_pips > 0 ? `+${stats.total_pips}` : stats.total_pips} Pips
                </div>
                <span className="text-[10px] text-amber-700 mt-1 block font-medium">
                  Sof foyda punktlari
                </span>
              </div>
            </div>
          </Reveal>
        )}

        {/* Filter Navigation Tabs */}
        <Reveal direction="up" delay={120}>
          <div className="flex items-center gap-2 mb-6 border-b border-slate-200/80 pb-3">
            <button
              onClick={() => setFilter('ALL')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                filter === 'ALL'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              Barcha Signallar ({signals.length})
            </button>
            <button
              onClick={() => setFilter('ACTIVE')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1.5 ${
                filter === 'ACTIVE'
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-sky-700 hover:bg-sky-50'
              }`}
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
              <span>Faol Signallar</span>
            </button>
            <button
              onClick={() => setFilter('WINS')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                filter === 'WINS'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-emerald-700 hover:bg-emerald-50'
              }`}
            >
              Yutuqlar (TP Urilganlar)
            </button>
          </div>
        </Reveal>

        {/* Signals Grid */}
        <Reveal direction="up" delay={160}>
          {loading ? (
            <div className="p-12 text-center text-xs font-bold text-slate-600">
              Signallar yuklanmoqda...
            </div>
          ) : filteredSignals.length === 0 ? (
            <div className="p-12 text-center rounded-3xl border border-slate-200 bg-white">
              <Radio className="mx-auto h-10 w-10 text-slate-300 mb-3" />
              <h4 className="text-sm font-bold text-slate-800">Ushbu toifada signallar topilmadi</h4>
              <p className="text-xs text-slate-600 mt-1">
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
                    className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-5 shadow-xs hover:shadow-md transition hover:-translate-y-0.5 group"
                  >
                    <div>
                      {/* Top Header: Pair, Action Badge, Time */}
                      <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3">
                        <div className="flex items-center gap-2">
                          <strong className="text-lg font-black text-slate-900 font-mono tracking-tight">
                            {sig.pair}
                          </strong>
                          <span
                            className={`rounded-lg px-2 py-0.5 text-[10px] font-black uppercase font-mono border ${
                              isBuy
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                : 'bg-rose-50 text-rose-700 border-rose-200'
                            }`}
                          >
                            {sig.action} ({sig.timeframe})
                          </span>
                        </div>

                        {sig.status === 'ACTIVE' ? (
                          <span className="rounded-full bg-sky-50 border border-sky-200 px-2 py-0.5 text-[10px] font-black text-sky-700 flex items-center gap-1">
                            <span className="h-1.5 w-1.5 rounded-full bg-sky-500 animate-ping" />
                            Ochiq
                          </span>
                        ) : (
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-black border ${
                              isHit
                                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                : 'bg-rose-50 text-rose-800 border-rose-200'
                            }`}
                          >
                            {sig.status_display}
                          </span>
                        )}
                      </div>

                      {/* Prices Box */}
                      <div className="space-y-2 rounded-2xl bg-slate-50/80 p-3.5 border border-slate-200/60 font-mono text-xs mb-3">
                        <div className="flex justify-between items-center text-slate-600">
                          <span className="text-[11px] uppercase font-sans font-bold text-slate-600">
                            Kirish (Entry):
                          </span>
                          <strong className="text-slate-900">{sig.entry_price}</strong>
                        </div>

                        <div className="flex justify-between items-center text-rose-600">
                          <span className="text-[11px] uppercase font-sans font-bold text-rose-700">
                            Stop Loss (SL):
                          </span>
                          <strong className="text-rose-800">{sig.stop_loss}</strong>
                        </div>

                        <div className="flex justify-between items-center text-emerald-700">
                          <span className="text-[11px] uppercase font-sans font-bold text-emerald-800">
                            Take Profit 1:
                          </span>
                          <strong className="text-emerald-800">{sig.take_profit_1}</strong>
                        </div>

                        {sig.take_profit_2 && (
                          <div className="flex justify-between items-center text-emerald-800">
                            <span className="text-[11px] uppercase font-sans font-bold text-emerald-900">
                              Take Profit 2:
                            </span>
                            <strong>{sig.take_profit_2}</strong>
                          </div>
                        )}
                      </div>

                      {/* Notes / R:R */}
                      {sig.notes && (
                        <p className="text-xs text-slate-600 italic mb-4 leading-relaxed line-clamp-2">
                          "{sig.notes}"
                        </p>
                      )}
                    </div>

                    {/* Bottom Actions */}
                    <div className="border-t border-slate-100 pt-3 flex items-center justify-between">
                      <span className="text-[10px] text-slate-600 font-medium">
                        R:R <strong className="text-slate-700">{sig.risk_reward}</strong>
                        {sig.pips_result !== 0 && (
                          <span className={`ml-2 font-black font-mono ${sig.pips_result > 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
                            {sig.pips_result > 0 ? `+${sig.pips_result}` : sig.pips_result} pips
                          </span>
                        )}
                      </span>

                      <button
                        onClick={() => handleCopySignal(sig)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
                      >
                        {copiedId === sig.id ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-600" />
                            <span className="text-emerald-700 font-black">Nusxalandi!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5 text-slate-400" />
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
