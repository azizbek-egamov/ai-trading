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
      <div
        ref={modalRef}
        className={`${cardClasses} relative w-full max-w-lg rounded-3xl border border-[rgba(120,180,255,0.25)] bg-[#091122]/95 backdrop-blur-2xl p-5 sm:p-7 md:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.8)] max-h-[92vh] overflow-y-auto text-[#eaf2ff] my-auto`}
      >
        {/* Top ambient glow */}
        <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 h-36 w-80 rounded-full bg-[#3fe0ff]/10 blur-3xl" />

        <button
          onClick={triggerClose}
          className="absolute right-4 top-4 sm:right-5 sm:top-5 text-[#8fa2c6] hover:text-white transition cursor-pointer p-2 rounded-xl hover:bg-[#121c38] z-20"
          aria-label="Yopish"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3 mb-5 pb-4 border-b border-[rgba(120,180,255,0.15)]">
          <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-2xl bg-[#3d95ff]/15 border border-[#3d95ff]/35 text-[#3fe0ff] shrink-0">
            <TrendingUp className="h-5 w-5 sm:h-6 sm:w-6" />
          </div>
          <div className="min-w-0 pr-2">
            <h3 className="text-lg sm:text-xl font-bold text-white font-display truncate">Treyderga Mablag‘ Ajratish</h3>
            <span className="text-xs text-[#8fa2c6] font-sans block truncate">Hamyondan istalgan treyderga ulush bering</span>
          </div>
        </div>

        <div className="mb-5 flex items-center justify-between rounded-2xl border border-[rgba(120,180,255,0.18)] bg-[#070e1e]/90 p-4 shadow-inner">
          <div className="flex items-center gap-2.5">
            <Wallet className="h-5 w-5 text-amber-400" />
            <div>
              <span className="block text-[10px] font-mono font-bold uppercase text-[#8fa2c6]">Shaxsiy Hamyon Balansi</span>
              <strong className="text-lg font-bold text-emerald-400 font-mono">${walletBalance.toFixed(2)}</strong>
            </div>
          </div>
          <button
            type="button"
            onClick={() => { triggerClose(); onNeedTopUp(); }}
            className="ld-btn2 !py-1.5 !px-3 text-xs font-mono font-bold text-[#3fe0ff] cursor-pointer"
          >
            + To‘ldirish
          </button>
        </div>

        {error && (
          <div className="mb-4 flex items-center gap-2.5 rounded-xl bg-rose-500/15 border border-rose-400/30 p-3.5 text-xs text-rose-300 animate-fade-in font-sans">
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-mono font-bold uppercase text-[#8fa2c6] mb-1.5">
              Treyder / Fondni Tanlang:
            </label>
            <select
              value={selectedPoolId}
              onChange={(e) => setSelectedPoolId(Number(e.target.value))}
              className="w-full rounded-xl border border-[rgba(120,180,255,0.18)] bg-[#070e1e] py-3 px-4 text-xs text-white font-sans focus:border-[#3fe0ff] focus:outline-none shadow-inner"
            >
              {pools.map((p) => (
                <option key={p.id} value={p.id} className="bg-[#091122] text-white">
                  {p.name} ({p.trader_name}) — NAV: ${p.current_nav} | ROI: {parseFloat(p.roi_percent) >= 0 ? '+' : ''}{p.roi_percent}%
                </option>
              ))}
            </select>
          </div>

          {selectedPool && (
            <div className="grid grid-cols-3 gap-2 rounded-xl border border-[rgba(120,180,255,0.15)] bg-[#0b162c] p-3 text-center text-xs font-mono">
              <div>
                <span className="block text-[10px] text-[#8fa2c6] font-sans">Taqsimot</span>
                <strong className="text-white text-[11px]">
                  {selectedPool.pool_type === 'MASTER'
                    ? '50% XF / 50% Siz'
                    : `${selectedPool.xf_fee_percent}/${selectedPool.trader_fee_percent}/50%`}
                </strong>
              </div>
              <div>
                <span className="block text-[10px] text-[#8fa2c6] font-sans">Minimal</span>
                <strong className="text-amber-300 font-mono">${selectedPool.min_investment_usd}</strong>
              </div>
              <div>
                <span className="block text-[10px] text-[#8fa2c6] font-sans">Taxminiy Units</span>
                <strong className="text-emerald-400 font-mono">{estUnits.toFixed(4)}</strong>
              </div>
            </div>
          )}

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-mono font-bold uppercase text-[#8fa2c6]">Ajratiladigan Summa (USD):</label>
              {walletBalance > 0 && (
                <button
                  type="button"
                  onClick={() => setAmountUsd(walletBalance.toFixed(2))}
                  className="text-[11px] font-mono font-bold text-amber-300 hover:underline cursor-pointer"
                >
                  Hammasi (${walletBalance.toFixed(2)})
                </button>
              )}
            </div>
            <div className="relative">
              <span className="absolute left-3.5 top-3 text-[#3fe0ff] font-mono font-bold">$</span>
              <input
                type="number"
                min="1"
                step="0.01"
                required
                value={amountUsd}
                onChange={(e) => setAmountUsd(e.target.value)}
                className="w-full rounded-xl border border-[rgba(120,180,255,0.18)] bg-[#070e1e] py-3 pl-8 pr-4 text-sm text-white font-mono font-bold focus:border-[#3fe0ff] focus:outline-none shadow-inner"
              />
            </div>
          </div>

          {selectedPool?.collection_status === 'TRADING' && (
            <div className="rounded-xl border border-amber-400/35 bg-amber-400/15 p-3 text-xs text-amber-200 font-sans flex items-center gap-2">
              <Lock className="h-4 w-4 shrink-0 text-amber-400" />
              <span>Ushbu poolda ayni paytda jonli savdo sessiyasi ketmoqda va yig‘im qulflangan. Sessiya yakunlangach yana mablag‘ ajratishingiz mumkin.</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading || walletBalance <= 0 || selectedPool?.collection_status === 'TRADING'}
            className="ld-btn w-full !py-3.5 flex items-center justify-center gap-2 text-sm font-bold tracking-wide transition disabled:opacity-50 mt-4 cursor-pointer font-sans"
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
