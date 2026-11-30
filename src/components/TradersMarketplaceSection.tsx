import React, { useState } from 'react';
import { InvestmentPool } from '../types';
import { Reveal } from './Reveal';
import {
  TrendingUp,
  ShieldCheck,
  Award,
  ArrowRight,
  KeyRound,
  Copy,
  Check,
  Lock,
  Clock
} from 'lucide-react';

interface TradersMarketplaceSectionProps {
  pools: InvestmentPool[];
  onAllocateToPool: (pool: InvestmentPool) => void;
}

export const TradersMarketplaceSection: React.FC<TradersMarketplaceSectionProps> = ({
  pools,
  onAllocateToPool,
}) => {
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const handleCopyMt5 = (pool: InvestmentPool) => {
    const text = `Server: ${pool.mt5_server} | Login: ${pool.mt5_login} | Investor Pass: ${pool.mt5_investor_password}`;
    navigator.clipboard.writeText(text);
    setCopiedId(pool.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const getRiskBadge = (risk: string) => {
    if (risk === 'LOW') return <span className="rounded-full bg-emerald-500/15 border border-emerald-400/30 px-2 py-0.5 text-[10px] font-mono font-bold text-emerald-300">PAST RISK</span>;
    if (risk === 'HIGH') return <span className="rounded-full bg-rose-500/15 border border-rose-400/30 px-2 py-0.5 text-[10px] font-mono font-bold text-rose-300">YUQORI RISK</span>;
    return <span className="rounded-full bg-amber-400/15 border border-amber-400/30 px-2 py-0.5 text-[10px] font-mono font-bold text-amber-300">O‘RTA RISK</span>;
  };

  const getCollectionBadge = (status?: string) => {
    if (status === 'TRADING') {
      return (
        <span className="rounded-full bg-amber-400/15 border border-amber-400/30 px-2 py-0.5 text-[10px] font-mono font-bold text-amber-300 flex items-center gap-1">
          <Lock className="h-2.5 w-2.5" />
          Savdo Ketmoqda (Qulflangan)
        </span>
      );
    }
    return (
      <span className="rounded-full bg-emerald-500/15 border border-emerald-400/30 px-2 py-0.5 text-[10px] font-mono font-bold text-emerald-300 flex items-center gap-1">
        <Clock className="h-2.5 w-2.5" />
        Yig‘im Ochiq
      </span>
    );
  };

  return (
    <section id="traders-marketplace" className="relative py-16 md:py-24 border-t border-[rgba(120,180,255,0.12)]">
      {/* Background ambient light */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl h-[450px] bg-[radial-gradient(ellipse_at_center,rgba(61,149,255,0.06)_0%,transparent_75%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal direction="up">
          <div className="text-center max-w-3xl mx-auto space-y-3.5 mb-14">
            <div className="ld-badge inline-flex items-center gap-2 font-mono text-xs">
              <TrendingUp className="h-4 w-4 text-[#3fe0ff]" />
              <span>Multi-Taqsimot & Treyderlar Bozori</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight font-display">
              Kapitalingizni Treyderlar Orasida Taqsimlang
            </h2>
            <p className="text-[#8fa2c6] text-sm sm:text-base leading-relaxed font-sans">
              Mablag‘ingizni bitta joyda qotirib qo‘ymang. Xatarni kamaytirish uchun turli treyderlarga bo‘lib ajrating
              (masalan: Sardorga $100, Azizbekka $200). Har bir treyderning natijalari va MT5 hisoboti mustaqil yuritiladi.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {pools.map((pool) => {
            const roi = parseFloat(pool.roi_percent || '0');
            const isMaster = pool.pool_type === 'MASTER';
            const isTrading = pool.collection_status === 'TRADING';
            const maxCap = parseFloat(pool.max_pool_capacity_usd || pool.max_equity_cap_usd || '10000');
            const equity = parseFloat(pool.total_equity_usd || '0');
            const progress = Math.min(100, Math.round((equity / maxCap) * 100));

            return (
              <div
                key={pool.id}
                className={`ld-card !rounded-3xl !p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${
                  isMaster ? 'border-[#3fe0ff]/50 shadow-[0_10px_35px_rgba(61,149,255,0.18)]' : 'border-[rgba(120,180,255,0.14)] hover:border-[#3fe0ff]/40'
                }`}
              >
                <div className="space-y-4">
                  {/* Top row */}
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5 mb-2">
                        {isMaster ? (
                          <span className="rounded-lg bg-[#3d95ff]/15 border border-[#3d95ff]/35 px-2 py-0.5 text-[10px] font-mono font-bold uppercase text-[#3fe0ff]">
                            XF Master Fund
                          </span>
                        ) : (
                          <span className="rounded-lg bg-indigo-500/15 border border-indigo-400/35 px-2 py-0.5 text-[10px] font-mono font-bold uppercase text-indigo-300 flex items-center gap-1">
                            <Award className="h-3 w-3" />
                            Sertifikatlangan
                          </span>
                        )}
                        {getRiskBadge(pool.risk_level)}
                        {getCollectionBadge(pool.collection_status)}
                      </div>
                      <h3 className="text-lg font-bold text-white font-display">{pool.name}</h3>
                      <p className="text-xs text-[#8fa2c6] font-sans">
                        Treyder: <span className="text-white font-bold">{pool.trader_name}</span>
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="block text-[10px] uppercase font-mono font-bold text-[#8fa2c6]">ROI</span>
                      <strong className={`text-lg font-bold font-mono ${roi >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {roi >= 0 ? '+' : ''}{roi.toFixed(2)}%
                      </strong>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-[#8fa2c6] leading-relaxed line-clamp-2 font-sans">
                    {pool.description || pool.trading_style || 'Professional algoritmik va qo‘lda treyding strategiyasi.'}
                  </p>

                  {/* Capacity Progress Bar */}
                  <div className="space-y-1.5 bg-[#080e1e]/85 rounded-xl p-3 border border-[rgba(120,180,255,0.12)]">
                    <div className="flex justify-between text-[11px] font-mono">
                      <span className="text-[#8fa2c6]">Jalb qilingan:</span>
                      <strong className="text-[#3fe0ff] font-bold">
                        ${equity.toLocaleString()} / ${maxCap.toLocaleString()}
                      </strong>
                    </div>
                    <div className="h-1.5 w-full bg-[#101b38] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#3fe0ff] to-[#3d95ff] rounded-full transition-all"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-[10px] text-[#5e6f92] font-mono">
                      <span>{pool.total_investors_count} investor</span>
                      <span>Maksimal limit: {progress}%</span>
                    </div>
                  </div>

                  {/* Metrics Grid */}
                  <div className="grid grid-cols-2 gap-2 rounded-xl border border-[rgba(120,180,255,0.12)] bg-[#080e1e]/85 p-3 text-xs font-mono">
                    <div>
                      <span className="text-[10px] text-[#8fa2c6] block uppercase font-mono">NAV Qiymati</span>
                      <strong className="text-sm font-bold text-white">${pool.current_nav}</strong>
                    </div>
                    <div>
                      <span className="text-[10px] text-[#8fa2c6] block uppercase font-mono">Foyda Taqsimoti</span>
                      <strong className="text-[#3fe0ff] text-xs font-mono font-bold">
                        {isMaster ? '50% XF / 50% Inv' : `${Number(pool.xf_fee_percent)}% XF / ${Number(pool.trader_fee_percent)}% Tr`}
                      </strong>
                    </div>
                  </div>

                  {/* MT5 Investor Password transparency */}
                  {pool.mt5_login && pool.mt5_investor_password && (
                    <div className="flex items-center justify-between rounded-xl border border-amber-400/25 bg-[#080e1e]/85 px-3 py-2 text-[11px]">
                      <div className="flex items-center gap-1.5 text-[#cad8f0] truncate font-mono">
                        <KeyRound className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                        <span className="truncate">MT5: {pool.mt5_login} ({pool.mt5_server})</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyMt5(pool)}
                        className="text-amber-300 hover:text-amber-200 flex items-center gap-1 font-mono font-bold shrink-0 ml-2 cursor-pointer"
                      >
                        {copiedId === pool.id ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                        <span>{copiedId === pool.id ? 'Nusxalandi' : 'Investor Parol'}</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* Action */}
                <div className="pt-4 mt-4 border-t border-[rgba(120,180,255,0.12)] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1 text-[11px] text-[#8fa2c6] font-mono">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#3fe0ff]" />
                    <span>Min: ${pool.min_investment_usd}</span>
                  </div>
                  <button
                    disabled={isTrading}
                    onClick={() => onAllocateToPool(pool)}
                    className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition cursor-pointer font-sans ${
                      isTrading
                        ? 'bg-[#101b38] text-[#5e6f92] cursor-not-allowed border border-[rgba(120,180,255,0.1)]'
                        : 'ld-btn !py-2 !px-4'
                    }`}
                  >
                    <span>{isTrading ? 'Savdoda Qulflangan' : 'Mablag‘ Ajratish'}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {pools.length === 0 && (
          <div className="ld-card !rounded-3xl p-12 text-center text-sm text-[#8fa2c6] font-sans">
            Hozircha faol treyder pool’lari yuklanmoqda...
          </div>
        )}
      </div>
    </section>
  );
};
