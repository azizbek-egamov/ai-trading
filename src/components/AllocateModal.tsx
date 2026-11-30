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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (parsedAmount <= 0) {
      setError("Summa 0 dan katta bo‘lishi kerak.");
      return;
    }
    if (parsedAmount > walletBalance) {
      setError(`Hamyonda mablag‘ yetarli emas (Mavjud: $${walletBalance.toFixed(2)}). Avval sarmoya kiritib hamyonni to‘ldiring.`);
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
        className={`${cardClasses} relative w-full max-w-lg rounded-3xl border border-[rgba(255,42,68,0.28)] bg-[#090b10]/95 backdrop-blur-2xl p-5 sm:p-7 md:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.9)] max-h-[92vh] overflow-y-auto text-white my-auto`}
      >
        <button
          onClick={triggerClose}
          className="absolute right-4 top-4 sm:right-5 sm:top-5 text-[#9ca3af] hover:text-white transition cursor-pointer p-2 rounded-xl hover:bg-white/10 z-20"
          aria-label="Yopish"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3 mb-5 pb-4 border-b border-white/10">
          <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-2xl bg-[#ff2a44]/15 border border-[#ff2a44]/35 text-[#ff2a44] shrink-0">
            <TrendingUp className="h-5 w-5 sm:h-6 sm:w-6" />
          </div>
          <div className="min-w-0 pr-2">
            <h3 className="text-lg sm:text-xl font-bold text-white font-['Unbounded',sans-serif] truncate">
              Mablag‘ Ajratish
            </h3>
            <span className="text-xs text-[#9ca3af] font-sans block truncate">
              Hamyondan tanlangan savdoga mablag' yo'naltiring
            </span>
          </div>
        </div>

        <div className="mb-5 flex items-center justify-between rounded-2xl border border-white/10 bg-[#0d0f15] p-4 shadow-inner">
          <div className="flex items-center gap-2.5">
            <Wallet className="h-5 w-5 text-emerald-400" />
            <div>
              <span className="block text-[10px] font-mono font-bold uppercase text-[#9ca3af]">Shaxsiy Hamyon</span>
              <strong className="text-lg font-bold text-emerald-400 font-mono">${walletBalance.toFixed(2)}</strong>
            </div>
          </div>
          <button
            type="button"
            onClick={() => { triggerClose(); onNeedTopUp(); }}
            className="py-1.5 px-3 rounded-xl bg-gradient-to-r from-[#ff2a44] to-[#d60029] text-xs font-mono font-bold text-white cursor-pointer shadow-md shadow-[#ff2a44]/25"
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
            <label className="block text-xs font-mono font-bold uppercase text-[#9ca3af] mb-1.5">
              Yo‘nalishni Tanlang:
            </label>
            <select
              value={selectedPoolId}
              onChange={(e) => setSelectedPoolId(Number(e.target.value))}
              className="w-full rounded-xl border border-white/10 bg-[#0d0f15] py-3 px-4 text-xs text-white font-sans focus:border-[#ff2a44] focus:outline-none"
            >
              {pools.map((p) => (
                <option key={p.id} value={p.id} className="bg-[#090b10] text-white">
                  {p.name} ({p.trader_name})
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-mono font-bold uppercase text-[#9ca3af]">Ajratiladigan Summa (USD):</label>
              {walletBalance > 0 && (
                <button
                  type="button"
                  onClick={() => setAmountUsd(walletBalance.toFixed(2))}
                  className="text-[11px] font-mono font-bold text-[#ff596f] hover:underline cursor-pointer"
                >
                  Hammasi (${walletBalance.toFixed(2)})
                </button>
              )}
            </div>
            <div className="relative">
              <span className="absolute left-3.5 top-3 text-[#ff2a44] font-mono font-bold">$</span>
              <input
                type="number"
                min="1"
                step="0.01"
                required
                value={amountUsd}
                onChange={(e) => setAmountUsd(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#0d0f15] py-3 pl-8 pr-4 text-sm text-white font-mono font-bold focus:border-[#ff2a44] focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || walletBalance <= 0}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#ff2a44] to-[#d60029] hover:from-[#ff4158] hover:to-[#ff2a44] text-white font-bold text-sm shadow-[0_10px_25px_rgba(255,42,68,0.4)] transition disabled:opacity-50 mt-4 cursor-pointer font-sans flex items-center justify-center gap-2"
          >
            <span>{loading ? 'Ajratilmoqda...' : 'Mablag‘ Ajratish'}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
