import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Reveal } from './Reveal';
import {
  Radio,
  Send,
  ExternalLink,
  Copy,
  Check,
  TrendingUp,
  Zap,
  ArrowRight,
  CandlestickChart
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

const DEFAULT_SIGNALS: TradingSignal[] = [
  {
    id: 1,
    pair: 'XAUUSD',
    action: 'BUY',
    action_display: 'BUY',
    timeframe: 'M15',
    entry_price: '4040.00',
    stop_loss: '4048.00',
    take_profit_1: '4062.00',
    take_profit_2: '4075.00',
    take_profit_3: null,
    risk_reward: '1:2.5',
    status: 'ACTIVE',
    status_display: 'Faol',
    pips_result: 145,
    notes: 'Oltin bo‘yicha yuqori impulsli xarid',
    telegram_channel: '@xorazmforex',
    created_at: 'Bugun, 11:24',
  },
  {
    id: 2,
    pair: 'XAUUSD',
    action: 'SELL',
    action_display: 'SELL',
    timeframe: 'H1',
    entry_price: '4056.00',
    stop_loss: '4062.00',
    take_profit_1: '4038.00',
    take_profit_2: null,
    take_profit_3: null,
    risk_reward: '1:3.0',
    status: 'TP1_HIT',
    status_display: 'TP Urildi',
    pips_result: 138,
    notes: 'Zona qarshiligidan qaytish',
    telegram_channel: '@xorazmforex',
    created_at: 'Bugun, 09:15',
  },
  {
    id: 3,
    pair: 'XAUUSD',
    action: 'BUY',
    action_display: 'BUY',
    timeframe: 'M30',
    entry_price: '4001.00',
    stop_loss: '4004.00',
    take_profit_1: '4021.00',
    take_profit_2: null,
    take_profit_3: null,
    risk_reward: '1:2.0',
    status: 'CLOSED',
    status_display: 'Foyda bilan yopildi',
    pips_result: 160,
    notes: 'Likvidlik olinishi ortidan impuls',
    telegram_channel: '@xorazmforex',
    created_at: 'Kecha, 17:40',
  },
  {
    id: 4,
    pair: 'EURUSD',
    action: 'BUY',
    action_display: 'BUY',
    timeframe: 'H1',
    entry_price: '1.0850',
    stop_loss: '1.0815',
    take_profit_1: '1.0920',
    take_profit_2: null,
    take_profit_3: null,
    risk_reward: '1:2.0',
    status: 'ACTIVE',
    status_display: 'Faol',
    pips_result: 70,
    notes: 'Trend yo‘nalishida kirish',
    telegram_channel: '@xorazmforex',
    created_at: 'Kecha, 14:10',
  },
  {
    id: 5,
    pair: 'GBPUSD',
    action: 'SELL',
    action_display: 'SELL',
    timeframe: 'M15',
    entry_price: '1.2980',
    stop_loss: '1.3020',
    take_profit_1: '1.2895',
    take_profit_2: null,
    take_profit_3: null,
    risk_reward: '1:2.1',
    status: 'CLOSED',
    status_display: 'Yopildi',
    pips_result: 85,
    notes: 'Yangiliklar ortidan korreksiya',
    telegram_channel: '@xorazmforex',
    created_at: '28-Noyabr',
  },
  {
    id: 6,
    pair: 'USDJPY',
    action: 'BUY',
    action_display: 'BUY',
    timeframe: 'H4',
    entry_price: '154.20',
    stop_loss: '153.60',
    take_profit_1: '155.50',
    take_profit_2: null,
    take_profit_3: null,
    risk_reward: '1:2.2',
    status: 'ACTIVE',
    status_display: 'Faol',
    pips_result: 95,
    notes: 'Kuchli tayanch zonasidan o‘sish',
    telegram_channel: '@xorazmforex',
    created_at: '28-Noyabr',
  },
];

export const LiveSignalsSection: React.FC = () => {
  const [signals, setSignals] = useState<TradingSignal[]>(DEFAULT_SIGNALS);
  const [stats, setStats] = useState<SignalStats | null>({
    total_signals: 146,
    active_signals: 3,
    wins: 114,
    losses: 32,
    win_rate: 78.4,
    total_pips: 4850,
  });
  const [loading, setLoading] = useState(false);
  const [selectedPair, setSelectedPair] = useState<string>('Barchasi');
  const [copiedId, setCopiedId] = useState<number | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [resSignals, resStats] = await Promise.all([
          api.get('/signals/').catch(() => null),
          api.get('/signals/stats/').catch(() => null),
        ]);
        if (resSignals?.data && (resSignals.data.results?.length || resSignals.data.length)) {
          setSignals(resSignals.data.results || resSignals.data);
        }
        if (resStats?.data) {
          setStats(resStats.data);
        }
      } catch (err) {
        console.error('Signallarni yuklashda xatolik:', err);
      }
    };
    fetchData();
  }, []);

  const handleCopySignal = (sig: TradingSignal) => {
    const text = `${sig.pair} ${sig.action} @ ${sig.entry_price}\nSL: ${sig.stop_loss}\nTP: ${sig.take_profit_1}\nManba: @xorazmforex`;
    navigator.clipboard.writeText(text);
    setCopiedId(sig.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const PAIR_TABS = ['Barchasi', 'XAUUSD', 'EURUSD', 'GBPUSD', 'USDJPY'];

  const filteredSignals = selectedPair === 'Barchasi'
    ? signals
    : signals.filter((s) => s.pair.toUpperCase() === selectedPair.toUpperCase());

  return (
    <section className="relative py-12 sm:py-20 bg-[#06070a] text-white" id="signals">
      {/* Background ambient light */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl h-[450px] bg-[radial-gradient(ellipse_at_center,rgba(255,42,68,0.08)_0%,transparent_75%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-10 space-y-8">
        
        {/* Header with Title matching Mockup */}
        <Reveal direction="up">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/10">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#ff2a44]/15 border border-[#ff2a44]/35 px-3 py-1 text-xs font-mono font-bold text-[#ff596f] mb-3">
                <Radio className="h-3.5 w-3.5 text-[#ff2a44] animate-pulse" />
                <span>Jonli Savdo Signallari</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-black text-white font-['Unbounded',sans-serif] tracking-tight">
                Signallar
              </h2>
              <p className="max-w-2xl text-[#9ca3af] text-xs sm:text-sm mt-1.5 font-sans">
                XAUUSD va asosiy valyuta juftliklari bo‘yicha jonli savdo signallari
              </p>
            </div>

            {/* Telegram Lead Button */}
            <div className="shrink-0 w-full sm:w-auto">
              <a
                href="https://t.me/xorazmforex"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#ff2a44] to-[#d60029] hover:from-[#ff4158] hover:to-[#ff2a44] px-5 py-3 text-xs font-bold text-white shadow-lg shadow-[#ff2a44]/30 transition cursor-pointer"
              >
                <Send className="h-4 w-4" />
                <span>Telegram Kanal (@xorazmforex)</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </Reveal>

        {/* Stats Strip */}
        {stats && (
          <Reveal direction="up" delay={60}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
              <div className="rounded-2xl border border-[rgba(255,42,68,0.2)] bg-[#0d0f15]/90 p-4 shadow-md">
                <span className="text-[11px] font-mono font-bold uppercase text-[#9ca3af] block mb-1">
                  Jami Signallar:
                </span>
                <div className="text-xl sm:text-2xl font-black font-['Unbounded',sans-serif] text-white">
                  {stats.total_signals} ta
                </div>
              </div>

              <div className="rounded-2xl border border-[rgba(255,42,68,0.3)] bg-[#0d0f15]/90 p-4 shadow-md">
                <span className="text-[11px] font-mono font-bold uppercase text-[#ff596f] block mb-1">
                  Faol Signallar:
                </span>
                <div className="text-xl sm:text-2xl font-black font-['Unbounded',sans-serif] text-[#ff2a44]">
                  {stats.active_signals} ta
                </div>
              </div>

              <div className="rounded-2xl border border-emerald-500/30 bg-[#0d0f15]/90 p-4 shadow-md">
                <span className="text-[11px] font-mono font-bold uppercase text-emerald-400 block mb-1">
                  Win Rate:
                </span>
                <div className="text-xl sm:text-2xl font-black font-['Unbounded',sans-serif] text-emerald-400">
                  {stats.win_rate}%
                </div>
              </div>

              <div className="rounded-2xl border border-amber-500/30 bg-[#0d0f15]/90 p-4 shadow-md">
                <span className="text-[11px] font-mono font-bold uppercase text-amber-300 block mb-1">
                  Jami Pips:
                </span>
                <div className="text-xl sm:text-2xl font-black font-['Unbounded',sans-serif] text-amber-300">
                  +{stats.total_pips} Pips
                </div>
              </div>
            </div>
          </Reveal>
        )}

        {/* Pair Filter Tabs matching Mockup */}
        <Reveal direction="up" delay={100}>
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
            {PAIR_TABS.map((pair) => {
              const isActive = selectedPair === pair;
              return (
                <button
                  key={pair}
                  onClick={() => setSelectedPair(pair)}
                  className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition cursor-pointer shrink-0 ${
                    isActive
                      ? 'bg-[#ff2a44] text-white shadow-[0_0_15px_rgba(255,42,68,0.4)]'
                      : 'bg-[#0d0f15] text-[#9ca3af] hover:text-white border border-white/10 hover:border-white/20'
                  }`}
                >
                  {pair}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Signals List matching Mockup */}
        <Reveal direction="up" delay={140}>
          {loading ? (
            <div className="p-12 text-center text-xs font-mono text-[#9ca3af]">
              Signallar yuklanmoqda...
            </div>
          ) : filteredSignals.length === 0 ? (
            <div className="p-12 text-center rounded-3xl border border-white/10 bg-[#0d0f15]">
              <Radio className="mx-auto h-10 w-10 text-[#6b7280] mb-3" />
              <h4 className="text-sm font-bold text-white font-['Unbounded',sans-serif]">
                Ushbu juftlik bo‘yicha signallar hozircha yo‘q
              </h4>
            </div>
          ) : (
            <div className="space-y-3 sm:space-y-3.5">
              {filteredSignals.map((sig) => {
                const isBuy = sig.action.includes('BUY');
                return (
                  <div
                    key={sig.id}
                    className="rounded-2xl border border-[rgba(255,42,68,0.2)] bg-[#0d0f15]/95 hover:border-[#ff2a44]/50 p-4 sm:p-5 transition flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-lg group"
                  >
                    {/* Left: Icon, Pair, Action Badge */}
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400 border border-amber-500/30 shrink-0">
                        <CandlestickChart className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <strong className="text-base sm:text-lg font-black font-['Unbounded',sans-serif] text-white">
                            {sig.pair}
                          </strong>
                          <span
                            className={`rounded-md px-2 py-0.5 text-[10px] font-mono font-bold uppercase border ${
                              isBuy
                                ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
                                : 'bg-rose-500/20 text-rose-400 border-rose-500/40'
                            }`}
                          >
                            {sig.action}
                          </span>
                        </div>
                        <span className="block text-xs text-[#9ca3af] font-mono mt-0.5">
                          {sig.created_at || 'Bugun'}
                        </span>
                      </div>
                    </div>

                    {/* Middle: TP, SL, Entry */}
                    <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs font-mono">
                      <div>
                        <span className="text-[#9ca3af] block text-[10px] uppercase">Kirish:</span>
                        <strong className="text-white text-sm">{sig.entry_price}</strong>
                      </div>
                      <div>
                        <span className="text-emerald-400 block text-[10px] uppercase">TP:</span>
                        <strong className="text-emerald-400 text-sm">{sig.take_profit_1}</strong>
                      </div>
                      <div>
                        <span className="text-rose-400 block text-[10px] uppercase">SL:</span>
                        <strong className="text-rose-400 text-sm">{sig.stop_loss}</strong>
                      </div>
                    </div>

                    {/* Right: Profit Badge & Copy */}
                    <div className="flex items-center justify-between md:justify-end gap-3 pt-2 md:pt-0 border-t md:border-t-0 border-white/10">
                      {sig.pips_result !== 0 && (
                        <span className="rounded-full bg-emerald-500/20 border border-emerald-500/40 px-3 py-1 text-xs font-mono font-bold text-emerald-300">
                          +{Math.abs(sig.pips_result)} pips
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => handleCopySignal(sig)}
                        className="py-1.5 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white flex items-center gap-1.5 text-xs font-mono cursor-pointer transition shrink-0"
                      >
                        {copiedId === sig.id ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-400" />
                            <span className="text-emerald-300">Nusxalandi</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5 text-[#ff2a44]" />
                            <span>Nusxa</span>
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
