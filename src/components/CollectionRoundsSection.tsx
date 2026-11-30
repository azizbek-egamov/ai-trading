import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { CollectionRound, InvestmentPool } from '../types';
import { Reveal } from './Reveal';
import {
  Layers,
  Clock,
  ArrowRight,
  Lock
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
    <section id="collection-rounds" className="relative py-16 md:py-24 border-t border-[rgba(120,180,255,0.12)]">
      {/* Background ambient light */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl h-[450px] bg-[radial-gradient(ellipse_at_center,rgba(61,149,255,0.06)_0%,transparent_75%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <Reveal direction="up">
          <div className="text-center max-w-3xl mx-auto space-y-3.5 mb-14">
            <div className="ld-badge inline-flex items-center gap-2 font-mono text-xs">
              <Layers className="h-4 w-4 text-[#3fe0ff]" />
              <span>Yig‘imlar Davri & Katta Statistika</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight font-display">
              Shaffof Savdo Yig‘imlari va Real Tarix
            </h2>
            <p className="text-[#8fa2c6] text-sm sm:text-base leading-relaxed font-sans">
              Mablag‘lar doimiy xavf ostida turmaydi. Har bir trading sessiyasi oldidan aniq yig‘im o‘tkaziladi.
              Savdo davomida kapital qulflanadi va sessiya tugashi bilanoq foyda to‘liq taqsimlanadi.
            </p>
          </div>
        </Reveal>

        {/* 1. Active Collections Grid */}
        <div className="mb-14">
          <h3 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#3fe0ff] mb-6 flex items-center gap-2.5">
            <span className="ld-live" />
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
                    className="ld-card !rounded-3xl !p-6 flex flex-col justify-between hover:border-[#3fe0ff]/50 transition duration-300"
                  >
                    {/* Top Status */}
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="rounded-lg bg-[#3d95ff]/15 border border-[#3d95ff]/35 px-2.5 py-1 text-[11px] font-mono font-bold text-[#3fe0ff]">
                          Round #{round.round_number}
                        </span>
                        {isTrading ? (
                          <span className="rounded-full bg-amber-400/15 border border-amber-400/35 px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase text-amber-300 flex items-center gap-1">
                            <Lock className="h-3 w-3" />
                            Savdo Ketmoqda (Qulflangan)
                          </span>
                        ) : (
                          <span className="rounded-full bg-emerald-500/15 border border-emerald-400/35 px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase text-emerald-300 flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            Yig‘im Ochiq
                          </span>
                        )}
                      </div>

                      <h4 className="text-lg font-bold text-white font-display mb-1">{round.pool_name}</h4>
                      <p className="text-xs text-[#8fa2c6] font-sans mb-4">
                        Treyder: <span className="text-white font-bold">{round.trader_name}</span>
                      </p>

                      {/* Progress Bar */}
                      <div className="space-y-1.5 mb-5 bg-[#080e1e]/85 rounded-xl p-3 border border-[rgba(120,180,255,0.12)]">
                        <div className="flex justify-between text-xs font-mono">
                          <span className="text-[#8fa2c6]">Yig‘ilgan:</span>
                          <strong className="text-[#3fe0ff] font-bold">
                            ${collected.toLocaleString()} / ${target.toLocaleString()}
                          </strong>
                        </div>
                        <div className="h-2 w-full bg-[#101b38] rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-[#3fe0ff] to-[#3d95ff] rounded-full transition-all duration-500"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                        <div className="flex justify-between text-[11px] text-[#5e6f92] font-mono">
                          <span>{round.investors_count} nafar investor</span>
                          <span>{progress}% to‘ldi</span>
                        </div>
                      </div>

                      {round.notes && (
                        <p className="text-xs text-[#cad8f0] italic bg-[#080e1e]/85 rounded-xl p-2.5 mb-5 border border-[rgba(120,180,255,0.12)] font-sans">
                          🎯 {round.notes}
                        </p>
                      )}
                    </div>

                    {/* CTA button */}
                    <button
                      type="button"
                      disabled={isTrading}
                      onClick={() => onOpenAllocateModal(round.pool)}
                      className={`w-full inline-flex items-center justify-center gap-2 rounded-full py-3 text-xs font-bold transition font-sans cursor-pointer ${
                        isTrading
                          ? 'bg-[#101b38] text-[#5e6f92] cursor-not-allowed border border-[rgba(120,180,255,0.1)]'
                          : 'ld-btn'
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
              <div className="col-span-full ld-card !rounded-2xl p-8 text-center text-[#8fa2c6] font-sans">
                Ayni paytda yangi savdo yig‘imlari rejalashtirilmoqda. Tez orada e’lon qilinadi.
              </div>
            )}
          </div>
        </div>

        {/* 2. Historical Collection Rounds Table */}
        <div className="ld-card !rounded-3xl !p-6 sm:!p-8 shadow-2xl relative overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 pb-5 border-b border-[rgba(120,180,255,0.15)]">
            <div>
              <h3 className="text-xl font-bold text-white font-display">
                O‘tkazilgan Yig‘imlar Natijalari Tarixi
              </h3>
              <p className="text-xs text-[#8fa2c6] font-sans mt-0.5">
                Har bir yig‘im mustaqil audit qilinadi va barcha foydalar darhol taqsimlab beriladi.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-emerald-500/15 border border-emerald-400/35 px-3 py-1 text-xs font-mono font-bold text-emerald-300">
                🎯 100% Shaffof Natijalar
              </span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[rgba(120,180,255,0.12)] text-[#8fa2c6] uppercase font-mono font-bold tracking-wider text-[10px]">
                  <th className="py-3 px-3">Yig‘im (Round)</th>
                  <th className="py-3 px-3">Treyder / Pool</th>
                  <th className="py-3 px-3">Yig‘ilgan Mablag‘</th>
                  <th className="py-3 px-3">Investorlar</th>
                  <th className="py-3 px-3">Qayd Etilgan ROI</th>
                  <th className="py-3 px-3">Sof Foyda</th>
                  <th className="py-3 px-3">Holati</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[rgba(120,180,255,0.08)] font-mono">
                {pastRounds.map((round) => {
                  const profitPct = parseFloat(round.profit_percent || '0');
                  const profitUsd = parseFloat(round.profit_usd || '0');

                  return (
                    <tr key={round.id} className="hover:bg-[#101b38]/50 transition">
                      <td className="py-3.5 px-3 font-bold text-[#3fe0ff]">
                        Round #{round.round_number}
                      </td>
                      <td className="py-3.5 px-3 font-sans font-bold text-white">
                        {round.pool_name}
                      </td>
                      <td className="py-3.5 px-3 text-[#cad8f0]">
                        ${parseFloat(round.collected_amount_usd).toLocaleString()}
                      </td>
                      <td className="py-3.5 px-3 text-[#8fa2c6]">
                        {round.investors_count} nafar
                      </td>
                      <td className="py-3.5 px-3">
                        <span className={`font-bold ${profitPct >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {profitPct >= 0 ? '+' : ''}{profitPct.toFixed(2)}%
                        </span>
                      </td>
                      <td className="py-3.5 px-3">
                        <strong className="text-white font-bold">
                          {profitUsd >= 0 ? '+' : ''}${profitUsd.toFixed(2)}
                        </strong>
                      </td>
                      <td className="py-3.5 px-3">
                        <span className="rounded-full bg-emerald-500/15 border border-emerald-400/35 px-2 py-0.5 text-[10px] font-mono font-bold uppercase text-emerald-300">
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
