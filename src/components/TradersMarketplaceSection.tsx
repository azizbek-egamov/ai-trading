import React, { useState } from 'react';
import { InvestmentPool } from '../types';
import { Reveal } from './Reveal';
import {
  TrendingUp,
  Users,
  ShieldCheck,
  Award,
  ArrowRight,
  KeyRound,
  Copy,
  Check,
  Lock,
  Clock,
  PieChart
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
    if (risk === 'LOW') return <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10px] font-black text-emerald-700">PAST RISK</span>;
    if (risk === 'HIGH') return <span className="rounded-full bg-rose-50 border border-rose-200 px-2 py-0.5 text-[10px] font-black text-rose-700">YUQORI RISK</span>;
    return <span className="rounded-full bg-amber-50 border border-amber-200 px-2 py-0.5 text-[10px] font-black text-amber-700">O‘RTA RISK</span>;
  };

  const getCollectionBadge = (status?: string) => {
    if (status === 'TRADING') {
      return (
        <span className="rounded-full bg-amber-50 border border-amber-200 px-2 py-0.5 text-[10px] font-black text-amber-800 flex items-center gap-1">
          <Lock className="h-2.5 w-2.5" />
          Savdo Ketmoqda (Qulflangan)
        </span>
      );
    }
    return (
      <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10px] font-black text-emerald-700 flex items-center gap-1">
        <Clock className="h-2.5 w-2.5" />
        Yig‘im Ochiq
      </span>
    );
  };

  return (
    <section id="traders-marketplace" className="py-16 md:py-24 bg-slate-50 border-t border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal direction="up">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-black uppercase tracking-wider text-emerald-700">
              <TrendingUp className="h-4 w-4" />
              Multi-Taqsimot & Treyderlar Bozori
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Kapitalingizni Treyderlar Orasida Taqsimlang
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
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
                className={`rounded-3xl border bg-white p-6 shadow-sm flex flex-col justify-between transition hover:-translate-y-1 hover:shadow-md ${
                  isMaster ? 'border-emerald-300 ring-1 ring-emerald-200/50' : 'border-slate-200 hover:border-amber-300'
                }`}
              >
                <div className="space-y-4">
                  {/* Top row */}
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                        {isMaster ? (
                          <span className="rounded-lg bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10px] font-black uppercase text-emerald-700">
                            XF Master Fund
                          </span>
                        ) : (
                          <span className="rounded-lg bg-blue-50 border border-blue-200 px-2 py-0.5 text-[10px] font-black uppercase text-blue-700 flex items-center gap-1">
                            <Award className="h-3 w-3" />
                            Sertifikatlangan Treyder
                          </span>
                        )}
                        {getRiskBadge(pool.risk_level)}
                        {getCollectionBadge(pool.collection_status)}
                      </div>
                      <h3 className="text-lg font-black text-slate-900">{pool.name}</h3>
                      <p className="text-xs text-slate-600 font-semibold">
                        Treyder: <span className="text-slate-900 font-bold">{pool.trader_name}</span>
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="block text-[10px] uppercase font-bold text-slate-500">ROI</span>
                      <strong className={`text-lg font-black font-mono ${roi >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                        {roi >= 0 ? '+' : ''}{roi.toFixed(2)}%
                      </strong>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                    {pool.description || pool.trading_style || 'Professional algoritmik va qo‘lda treyding strategiyasi.'}
                  </p>

                  {/* Capacity Progress Bar */}
                  <div className="space-y-1 bg-slate-50 rounded-xl p-3 border border-slate-200">
                    <div className="flex justify-between text-[11px] font-mono">
                      <span className="text-slate-500">Jalb qilingan:</span>
                      <strong className="text-emerald-700 font-black">
                        ${equity.toLocaleString()} / ${maxCap.toLocaleString()}
                      </strong>
                    </div>
                    <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                      <span>{pool.total_investors_count} investor</span>
                      <span>Maksimal limit: {progress}%</span>
                    </div>
                  </div>

                  {/* Metrics Grid */}
                  <div className="grid grid-cols-2 gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs font-mono">
                    <div>
                      <span className="text-[10px] text-slate-500 block font-sans uppercase font-bold">NAV Qiymati</span>
                      <strong className="text-sm font-black text-slate-900">${pool.current_nav}</strong>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 block font-sans uppercase font-bold">Foyda Taqsimoti</span>
                      <strong className="text-amber-800 text-xs font-sans font-bold">
                        {isMaster ? '50% XF / 50% Inv' : `${Number(pool.xf_fee_percent)}% XF / ${Number(pool.trader_fee_percent)}% Tr`}
                      </strong>
                    </div>
                  </div>

                  {/* MT5 Investor Password transparency */}
                  {pool.mt5_login && pool.mt5_investor_password && (
                    <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-[11px]">
                      <div className="flex items-center gap-1.5 text-slate-700 truncate">
                        <KeyRound className="h-3.5 w-3.5 text-amber-600 shrink-0" />
                        <span className="truncate font-mono">MT5: {pool.mt5_login} ({pool.mt5_server})</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyMt5(pool)}
                        className="text-amber-700 hover:text-amber-800 flex items-center gap-1 font-bold shrink-0 ml-2 cursor-pointer"
                      >
                        {copiedId === pool.id ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                        <span>{copiedId === pool.id ? 'Nusxalandi' : 'Investor Parol'}</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* Action */}
                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1 text-[11px] text-slate-500 font-mono">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                    <span>Min: ${pool.min_investment_usd}</span>
                  </div>
                  <button
                    disabled={isTrading}
                    onClick={() => onAllocateToPool(pool)}
                    className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-black transition cursor-pointer ${
                      isTrading
                        ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                        : 'bg-gradient-to-r from-emerald-600 to-teal-700 text-white hover:from-emerald-500 hover:to-teal-600 shadow-sm'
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
          <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500">
            Hozircha faol treyder pool’lari yuklanmoqda...
          </div>
        )}
      </div>
    </section>
  );
};
