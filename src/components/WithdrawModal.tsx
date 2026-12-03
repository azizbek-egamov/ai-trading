import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useModalKeyEvents } from '../hooks/useModalKeyEvents';
import { useModalAnimation } from '../hooks/useModalAnimation';
import { X, ArrowDownLeft, AlertCircle, Calendar } from 'lucide-react';

interface WithdrawModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const WithdrawModal: React.FC<WithdrawModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const { user } = useAuth();
  const [source, setSource] = useState<string>('wallet');
  const [amountUsd, setAmountUsd] = useState<number>(50);
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { isRendered, triggerClose, backdropClasses, cardClasses } = useModalAnimation({
    isOpen,
    onClose,
  });

  const positions = (user?.positions || []).filter((p) => parseFloat(p.units) > 0);
  const walletBalance = parseFloat(user?.wallet_balance_usd || '0') || 0;

  useEffect(() => {
    if (isOpen) {
      setError(null);
      if (positions.length > 0 && parseFloat(positions[0].current_value_usd) > 0) {
        setSource(String(positions[0].pool_id));
      } else if (walletBalance > 0) {
        setSource('wallet');
      } else if (positions.length > 0) {
        setSource(String(positions[0].pool_id));
      } else {
        setSource('wallet');
      }
    }
  }, [isOpen, user?.wallet_balance_usd, positions.length]);

  const modalRef = useModalKeyEvents<HTMLDivElement>({
    isOpen,
    onClose: triggerClose,
    enableEnterNavigation: true,
  });

  if (!isRendered) return null;

  const selectedPos = positions.find((p) => String(p.pool_id) === source);
  const currentBalance = source === 'wallet'
    ? walletBalance
    : parseFloat(selectedPos?.current_value_usd || '0.00');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (user?.is_withdrawal_frozen) {
      setError("Hisobingizdan pul yechish vaqtincha to‘xtatilgan.");
      return;
    }
    if (amountUsd <= 0) {
      setError("Yechiladigan summa 0 dan katta bo‘lishi shart.");
      return;
    }

    setLoading(true);
    try {
      await api.post('/billing/withdraw/create/', {
        amount_usd: amountUsd,
        target_card_number: cardNumber,
        target_card_holder: cardHolder,
        from_wallet: source === 'wallet',
        source_pool_id: source === 'wallet' ? undefined : Number(source),
      });
      setLoading(false);
      onSuccess();
      triggerClose();
    } catch (err: any) {
      setLoading(false);
      setError(err.response?.data?.error || "Pul yechish so‘rovini yuborishda xatolik yuz berdi.");
    }
  };

  return (
    <div
      onClick={(e) => { if (e.target === e.currentTarget) triggerClose(); }}
      className={backdropClasses}
    >
      <div
        ref={modalRef}
        className={`${cardClasses} relative w-full max-w-md rounded-3xl border border-[rgba(255,42,68,0.25)] bg-[#090b10]/95 backdrop-blur-2xl p-5 sm:p-7 shadow-[0_25px_60px_rgba(0,0,0,0.9)] max-h-[92vh] overflow-y-auto text-white my-auto`}
      >
        <button
          onClick={triggerClose}
          className="absolute right-4 top-4 sm:right-5 sm:top-5 text-[#9ca3af] hover:text-white transition cursor-pointer p-2 rounded-xl hover:bg-white/10 z-20"
          aria-label="Yopish"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3 mb-5 pb-4 border-b border-white/10">
          <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-2xl bg-cyan-500/15 border border-cyan-500/35 text-cyan-400 shrink-0">
            <ArrowDownLeft className="h-5 w-5 sm:h-6 sm:w-6" />
          </div>
          <div className="min-w-0 pr-2">
            <h3 className="text-lg sm:text-xl font-bold text-white font-['Unbounded',sans-serif] truncate">
              Pul Yechish
            </h3>
            <span className="text-xs text-[#9ca3af] font-sans block truncate">
              Uzcard yoki Humo kartangizga o'tkazish
            </span>
          </div>
        </div>

        {/* Friday weekly rule reminder */}
        <div className="mb-4 rounded-xl border border-amber-400/30 bg-amber-400/10 p-3 text-xs text-amber-300 flex items-center gap-2">
          <Calendar className="h-4 w-4 shrink-0 text-amber-400" />
          <span>Pul yechish har juma kuni avtomatik/so‘rov asosida to‘lab beriladi.</span>
        </div>

        {error && (
          <div className="mb-4 flex items-center gap-2.5 rounded-xl bg-rose-500/15 border border-rose-400/30 p-3.5 text-xs text-rose-300 animate-fade-in font-sans">
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {(positions.length > 0 || walletBalance > 0) && (
            <div>
              <label className="block text-xs font-mono font-bold uppercase text-[#9ca3af] mb-1.5">
                Qayerdan Yechilsin?
              </label>
              <select
                value={source}
                onChange={(e) => setSource(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#0d0f15] py-3 px-4 text-xs text-white font-sans focus:border-[#ff2a44] focus:outline-none"
              >
                {positions.map((pos) => (
                  <option key={pos.pool_id} value={String(pos.pool_id)} className="bg-[#090b10] text-white">
                    {pos.pool_name} — Mavjud: ${parseFloat(pos.current_value_usd).toFixed(2)}
                  </option>
                ))}
                <option value="wallet" className="bg-[#090b10] text-white">
                  Shaxsiy Hamyon — Mavjud: ${walletBalance.toFixed(2)}
                </option>
              </select>
            </div>
          )}

          <div>
            <label className="block text-xs font-mono font-bold uppercase text-[#9ca3af] mb-1.5">
              Yechiladigan Summa (USD):
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-3 text-[#ff2a44] font-mono font-bold">$</span>
              <input
                type="number"
                min="1"
                step="0.01"
                required
                value={amountUsd}
                onChange={(e) => setAmountUsd(Math.max(1, parseFloat(e.target.value) || 0))}
                className="w-full rounded-xl border border-white/10 bg-[#0d0f15] py-3 pl-8 pr-4 text-sm text-white font-mono font-bold focus:border-[#ff2a44] focus:outline-none"
              />
            </div>
            <span className="block mt-1 text-xs text-[#9ca3af]">
              Mavjud balans: <strong className="text-white font-mono">${currentBalance.toFixed(2)}</strong>
            </span>
          </div>

          <div>
            <label className="block text-xs font-mono font-bold uppercase text-[#9ca3af] mb-1.5">
              Qabul Qiluvchi Karta Raqami:
            </label>
            <input
              type="text"
              required
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#0d0f15] py-3 px-4 text-sm text-white font-mono focus:border-[#ff2a44] focus:outline-none"
              placeholder="8600 0000 0000 0000"
            />
          </div>

          <div>
            <label className="block text-xs font-mono font-bold uppercase text-[#9ca3af] mb-1.5">
              Karta Egasi Ismi (Familiyasi):
            </label>
            <input
              type="text"
              required
              value={cardHolder}
              onChange={(e) => setCardHolder(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#0d0f15] py-3 px-4 text-sm text-white focus:border-[#ff2a44] focus:outline-none"
              placeholder="SARDORBEK RAHIMOV"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#ff2a44] to-[#d60029] hover:from-[#ff4158] hover:to-[#ff2a44] text-white font-bold text-sm shadow-lg shadow-[#ff2a44]/30 cursor-pointer transition disabled:opacity-50 mt-2 flex items-center justify-center gap-2"
          >
            <span>{loading ? 'Yuborilmoqda...' : 'Pul Yechish So‘rovini Yuborish'}</span>
          </button>
        </form>

      </div>
    </div>
  );
};
