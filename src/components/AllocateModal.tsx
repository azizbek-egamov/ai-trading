import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { InvestmentPool } from '../types';
import { useModalKeyEvents } from '../hooks/useModalKeyEvents';
import { useModalAnimation } from '../hooks/useModalAnimation';
import { X, ArrowRight, Wallet, AlertCircle, TrendingUp, Lock } from 'lucide-react';

interface AllocateModalProps {
  isOpen: boolean;
  initialPool?: InvestmentPool | null;
  pools: InvestmentPool[];
  onClose: () => void;
  onSuccess: () => void;
  onNeedTopUp: () => void;
}

export const AllocateModal: React.FC<AllocateModalProps> = ({
  isOpen,
  initialPool,
  pools,
  onClose,
  onSuccess,
  onNeedTopUp,
}) => {
  const { user, refreshProfile } = useAuth();
  const [selectedPoolId, setSelectedPoolId] = useState<number>(initialPool?.id || 1);
  const [amountUsd, setAmountUsd] = useState<string>('100');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { isRendered, triggerClose, backdropClasses, cardClasses } = useModalAnimation({
    isOpen,
    onClose,
  });

  useEffect(() => {
    if (isOpen) {
      setError(null);
      if (initialPool) {
        setSelectedPoolId(initialPool.id);
      } else if (pools.length > 0) {
        setSelectedPoolId(pools[0].id);
      }
    }
  }, [isOpen, initialPool, pools]);

  const modalRef = useModalKeyEvents<HTMLDivElement>({
    isOpen,
    onClose: triggerClose,
    enableEnterNavigation: true,
  });

  if (!isRendered) return null;

  const walletBalance = parseFloat(user?.wallet_balance_usd || '0');
  const selectedPool = pools.find((p) => p.id === Number(selectedPoolId)) || initialPool || pools[0];
  const parsedAmount = parseFloat(amountUsd) || 0;
  const estUnits = selectedPool && parseFloat(selectedPool.current_nav) > 0
    ? parsedAmount / parseFloat(selectedPool.current_nav)
    : 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (parsedAmount <= 0) {
      setError("Summa 0 dan katta bo‘lishi kerak.");
      return;
    }
    if (parsedAmount > walletBalance) {
      setError(`Hamyonda mablag‘ yetarli emas (Mavjud: $${walletBalance.toFixed(2)}). Avval P2P depozit orqali hamyonni to‘ldiring.`);
      return;
    }

    setLoading(true);
    try {
      await api.post('/invest/allocate/', {
        pool_id: selectedPoolId,
        amount_usd: parsedAmount,
      });
      await refreshProfile();
      setLoading(false);
      onSuccess();
      triggerClose();
    } catch (err: any) {
      setLoading(false);
      setError(err.response?.data?.error || "Ajratishda xatolik yuz berdi.");
    }
  };

  return (
    <div
      onClick={(e) => { if (e.target === e.currentTarget) triggerClose(); }}
      className={backdropClasses}
    >
      <div ref={modalRef} className={`${cardClasses} relative w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto`}>
        <button
          onClick={triggerClose}
          className="absolute right-5 top-5 text-slate-400 hover:text-slate-700 transition cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3 mb-5">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700">
            <TrendingUp className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-900">Treyderga Mablag‘ Ajratish</h3>
            <span className="text-xs text-slate-500">Hamyondan istalgan treyderga ulush bering</span>
          </div>
        </div>

        <div className="mb-5 flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <div className="flex items-center gap-2.5">
            <Wallet className="h-5 w-5 text-amber-600" />
            <div>
              <span className="block text-[10px] font-bold uppercase text-slate-500">Shaxsiy Hamyon Balansi</span>
              <strong className="text-lg font-black text-emerald-700 font-mono">${walletBalance.toFixed(2)}</strong>
            </div>
          </div>
          <button
            type="button"
            onClick={() => { triggerClose(); onNeedTopUp(); }}
            className="rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800 hover:bg-emerald-100 transition cursor-pointer"
          >
            + Hamyonni to‘ldirish
          </button>
        </div>

        {error && (
          <div className="mb-4 flex items-center gap-2 rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-800">
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
              Treyder / Fondni Tanlang:
            </label>
            <select
              value={selectedPoolId}
              onChange={(e) => setSelectedPoolId(Number(e.target.value))}
              className="w-full rounded-xl border border-slate-300 bg-white py-3 px-4 text-sm font-bold text-slate-900 focus:border-emerald-600 focus:outline-none shadow-xs"
            >
              {pools.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.trader_name}) — NAV: ${p.current_nav} | ROI: {parseFloat(p.roi_percent) >= 0 ? '+' : ''}{p.roi_percent}%
                </option>
              ))}
            </select>
          </div>

          {selectedPool && (
            <div className="grid grid-cols-3 gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-center text-xs">
              <div>
                <span className="block text-[10px] text-slate-500">Taqsimot</span>
                <strong className="text-slate-900">
                  {selectedPool.pool_type === 'MASTER'
                    ? '50% XF / 50% Siz'
                    : `${selectedPool.xf_fee_percent}/${selectedPool.trader_fee_percent}/50%`}
                </strong>
              </div>
              <div>
                <span className="block text-[10px] text-slate-500">Minimal</span>
                <strong className="text-amber-800 font-mono">${selectedPool.min_investment_usd}</strong>
              </div>
              <div>
                <span className="block text-[10px] text-slate-500">Taxminiy Units</span>
                <strong className="text-emerald-700 font-mono">{estUnits.toFixed(4)}</strong>
              </div>
            </div>
          )}

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-bold uppercase text-slate-700">Ajratiladigan Summa (USD):</label>
              {walletBalance > 0 && (
                <button
                  type="button"
                  onClick={() => setAmountUsd(walletBalance.toFixed(2))}
                  className="text-[11px] font-bold text-amber-700 hover:underline cursor-pointer"
                >
                  Hammasini (${walletBalance.toFixed(2)})
                </button>
              )}
            </div>
            <div className="relative">
              <span className="absolute left-3.5 top-3.5 text-slate-400 font-bold">$</span>
              <input
                type="number"
                min="1"
                step="0.01"
                required
                value={amountUsd}
                onChange={(e) => setAmountUsd(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-8 pr-4 text-sm text-slate-900 font-mono font-bold focus:border-emerald-600 focus:outline-none shadow-xs"
              />
            </div>
          </div>

          {selectedPool?.collection_status === 'TRADING' && (
            <div className="rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900 font-semibold flex items-center gap-2">
              <Lock className="h-4 w-4 shrink-0 text-amber-700" />
              <span>Ushbu poolda ayni paytda jonli savdo sessiyasi ketmoqda va yig‘im qulflangan. Sessiya yakunlangach yana mablag‘ ajratishingiz mumkin.</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading || walletBalance <= 0 || selectedPool?.collection_status === 'TRADING'}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 py-3.5 text-sm font-black text-white shadow-md hover:from-emerald-500 hover:to-teal-600 transition disabled:opacity-50 cursor-pointer"
          >
            <span>
              {loading
                ? 'Ajratilmoqda...'
                : selectedPool?.collection_status === 'TRADING'
                ? 'Savdoda Qulflangan'
                : 'Treyderga Mablag‘ Ajratish'}
            </span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
