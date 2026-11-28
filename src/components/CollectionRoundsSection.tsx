import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { CollectionRound, InvestmentPool } from '../types';
import { Reveal } from './Reveal';
import {
  Layers,
  Clock,
  TrendingUp,
  Users,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Calendar,
  Lock,
  DollarSign
} from 'lucide-react';

interface CollectionRoundsSectionProps {
  onOpenAllocateModal: (poolId?: number) => void;
  pools: InvestmentPool[];
}

export const CollectionRoundsSection: React.FC<CollectionRoundsSectionProps> = ({
  onOpenAllocateModal,
  pools,
}) => {
  const [rounds, setRounds] = useState<CollectionRound[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/invest/rounds/')
      .then((res) => {
        if (Array.isArray(res.data)) {
          setRounds(res.data);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const activeRounds = rounds.filter((r) => r.status === 'COLLECTING' || r.status === 'TRADING');
  const pastRounds = rounds.filter((r) => r.status === 'SETTLED');

  return (
    <section id="collection-rounds" className="py-16 md:py-24 bg-slate-50 border-t border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <Reveal direction="up">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-xs font-black uppercase tracking-wider text-blue-700">
              <Layers className="h-4 w-4" />
              Yig‘imlar Davri & Katta Statistika
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Shaffof Savdo Yig‘imlari va Real Tarix
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Mablag‘lar doimiy xavf ostida turmaydi. Har bir trading sessiyasi oldidan aniq yig‘im o‘tkaziladi.
              Savdo davomida kapital qulflanadi va sessiya tugashi bilanoq foyda to‘liq taqsimlanadi.
            </p>
          </div>
        </Reveal>

        {/* 1. Active Collections Grid */}
        <div className="mb-14">
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-emerald-700 mb-5 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            Hozirda Ochiq Yig‘imlar (Mablag‘ Ajratish Mumkin)
          </h3>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {activeRounds.length > 0 ? (
              activeRounds.map((round) => {
                const target = parseFloat(round.target_amount_usd) || 10000;
                const collected = parseFloat(round.collected_amount_usd) || 0;
                const progress = Math.min(100, Math.round((collected / target) * 100));
                const isTrading = round.status === 'TRADING';

                return (
                  <div
                    key={round.id}
                    className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm relative overflow-hidden flex flex-col justify-between hover:border-emerald-300 hover:shadow-md transition duration-300"
                  >
                    {/* Top Status */}
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-black font-mono text-blue-700">
                          Round #{round.round_number}
                        </span>
                        {isTrading ? (
                          <span className="rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-[10px] font-black uppercase text-amber-700 flex items-center gap-1">
                            <Lock className="h-3 w-3" />
                            Savdo Ketmoqda (Qulflangan)
                          </span>
                        ) : (
                          <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[10px] font-black uppercase text-emerald-700 flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            Yig‘im Ochiq
                          </span>
                        )}
                      </div>

                      <h4 className="text-lg font-black text-slate-900">{round.pool_name}</h4>
                      <p className="text-xs text-slate-600 font-semibold mb-4">
                        Treyder: <span className="text-slate-800">{round.trader_name}</span>
                      </p>

                      {/* Progress Bar */}
                      <div className="space-y-1.5 mb-4">
                        <div className="flex justify-between text-xs font-mono">
                          <span className="text-slate-500">Yig‘ilgan:</span>
                          <strong className="text-emerald-700 font-black">
                            ${collected.toLocaleString()} / ${target.toLocaleString()}
                          </strong>
                        </div>
                        <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full transition-all duration-500"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                        <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                          <span>{round.investors_count} nafar investor</span>
                          <span>{progress}% to‘ldi</span>
                        </div>
                      </div>

                      {round.notes && (
                        <p className="text-xs text-slate-600 italic bg-slate-50 rounded-xl p-2.5 mb-4 border border-slate-200">
                          🎯 {round.notes}
                        </p>
                      )}
                    </div>

                    {/* CTA button */}
                    <button
                      type="button"
                      disabled={isTrading}
                      onClick={() => onOpenAllocateModal(round.pool)}
                      className={`w-full inline-flex items-center justify-center gap-2 rounded-xl py-3 text-xs font-black transition ${
                        isTrading
                          ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                          : 'bg-gradient-to-r from-emerald-600 to-teal-700 text-white hover:from-emerald-500 hover:to-teal-600 shadow-sm'
                      }`}
                    >
                      {isTrading ? (
                        <span>Savdo tugaguncha qulflangan</span>
                      ) : (
                        <>
                          <span>Yig‘imga Qo‘shilish</span>
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </button>

                  </div>
                );
              })
            ) : (
              <div className="col-span-full rounded-2xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
                Ayni paytda yangi savdo yig‘imlari rejalashtirilmoqda. Tez orada e’lon qilinadi.
              </div>
            )}
          </div>
        </div>

        {/* 2. Historical Collection Rounds Table */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div>
              <h3 className="text-xl font-black text-slate-900">
                O‘tkazilgan Yig‘imlar Natijalari Tarixi
              </h3>
              <p className="text-xs text-slate-500">
                Har bir yig‘im mustaqil audit qilinadi va barcha foydalar darhol taqsimlab beriladi.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-black text-emerald-700">
                🎯 100% Shaffof Natijalar
              </span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 uppercase font-black tracking-wider text-[10px]">
                  <th className="py-3 px-3">Yig‘im (Round)</th>
                  <th className="py-3 px-3">Treyder / Pool</th>
                  <th className="py-3 px-3">Yig‘ilgan Mablag‘</th>
                  <th className="py-3 px-3">Investorlar</th>
                  <th className="py-3 px-3">Qayd Etilgan ROI</th>
                  <th className="py-3 px-3">Sof Foyda</th>
                  <th className="py-3 px-3">Holati</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono">
                {pastRounds.map((round) => {
                  const profitPct = parseFloat(round.profit_percent || '0');
                  const profitUsd = parseFloat(round.profit_usd || '0');

                  return (
                    <tr key={round.id} className="hover:bg-slate-50 transition">
                      <td className="py-3.5 px-3 font-black text-blue-700">
                        Round #{round.round_number}
                      </td>
                      <td className="py-3.5 px-3 font-sans font-bold text-slate-900">
                        {round.pool_name}
                      </td>
                      <td className="py-3.5 px-3 text-slate-700">
                        ${parseFloat(round.collected_amount_usd).toLocaleString()}
                      </td>
                      <td className="py-3.5 px-3 text-slate-500">
                        {round.investors_count} nafar
                      </td>
                      <td className="py-3.5 px-3">
                        <span className={`font-black ${profitPct >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>
                          {profitPct >= 0 ? '+' : ''}{profitPct.toFixed(2)}%
                        </span>
                      </td>
                      <td className="py-3.5 px-3">
                        <strong className="text-slate-900 font-black">
                          {profitUsd >= 0 ? '+' : ''}${profitUsd.toFixed(2)}
                        </strong>
                      </td>
                      <td className="py-3.5 px-3">
                        <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10px] font-black uppercase text-emerald-700">
                          Yakunlandi
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

        </div>

      </div>
    </section>
  );
};

