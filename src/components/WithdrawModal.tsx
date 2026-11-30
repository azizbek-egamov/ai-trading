import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useModalKeyEvents } from '../hooks/useModalKeyEvents';
import { useModalAnimation } from '../hooks/useModalAnimation';
import { X, ArrowUpRight, AlertCircle } from 'lucide-react';

interface WithdrawModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const WithdrawModal: React.FC<WithdrawModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const { user } = useAuth();
  const [source, setSource] = useState<string>('wallet'); // 'wallet' or pool_id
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
  const walletBalance = parseFloat(user?.wallet_balance_usd || '0');

  useEffect(() => {
    if (isOpen) {
      setError(null);
      if (walletBalance > 0) {
        setSource('wallet');
      } else if (positions.length > 0) {
        setSource(String(positions[0].pool_id));
      } else {
        setSource('wallet');
      }
    }
  }, [isOpen]);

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
      setError("Hisobingizdan pul yechish Katta Admin tomonidan vaqtincha muzlatilgan.");
      return;
    }
    if (amountUsd <= 0) {
      setError("Yechiladigan summa 0 dan katta bo‘lishi shart.");
      return;
    }
    if (amountUsd > currentBalance) {
      setError(`Mablag‘ yetarli emas. Tanlangan manbada maksimal summa: $${currentBalance.toFixed(2)}`);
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
        className={`${cardClasses} relative w-full max-w-md rounded-3xl border border-[rgba(120,180,255,0.25)] bg-[#091122]/95 backdrop-blur-2xl p-5 sm:p-7 md:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.8)] max-h-[92vh] overflow-y-auto text-[#eaf2ff] my-auto`}
      >
        {/* Top ambient glow */}
        <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 h-36 w-80 rounded-full bg-amber-400/10 blur-3xl" />

        <button
          onClick={triggerClose}
          className="absolute right-4 top-4 sm:right-5 sm:top-5 text-[#8fa2c6] hover:text-white transition cursor-pointer p-2 rounded-xl hover:bg-[#121c38] z-20"
          aria-label="Yopish"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[rgba(120,180,255,0.15)]">
          <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-2xl bg-amber-400/15 border border-amber-400/35 text-amber-300 shrink-0">
            <ArrowUpRight className="h-5 w-5 sm:h-6 sm:w-6" />
          </div>
          <div className="min-w-0 pr-2">
            <h3 className="text-lg sm:text-xl font-bold text-white font-display truncate">Mablag‘ Yechib Olish</h3>
            <span className="text-xs text-[#8fa2c6] font-sans block truncate">
              Mavjud balans: <strong className="text-emerald-400 font-mono whitespace-nowrap">${currentBalance.toFixed(2)}</strong>
            </span>
          </div>
        </div>

        {(error || user?.is_withdrawal_frozen) && (
          <div className="mb-4 flex items-center gap-2.5 rounded-xl bg-rose-500/15 border border-rose-400/30 p-3.5 text-xs text-rose-300 animate-fade-in font-sans">
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
            <span>{error || "Hisobingizdan pul yechish vaqtincha muzlatilgan."}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-mono font-bold uppercase text-[#8fa2c6] mb-1.5">
              Qaysi Manbadan Yechilsin?
            </label>
            <select
              value={source}
              onChange={(e) => setSource(e.target.value)}
              className="w-full rounded-xl border border-[rgba(120,180,255,0.18)] bg-[#070e1e] py-3 px-4 text-xs text-white font-sans focus:border-[#3fe0ff] focus:outline-none shadow-inner"
            >
              <option value="wallet" className="bg-[#091122] text-white">Asosiy Hamyon (${walletBalance.toFixed(2)})</option>
              {positions.map((pos) => (
                <option key={pos.pool_id} value={String(pos.pool_id)} className="bg-[#091122] text-white">
                  {pos.pool_name} — ${parseFloat(pos.current_value_usd).toFixed(2)} ({pos.units} units)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-mono font-bold uppercase text-[#8fa2c6] mb-1.5">
              Yechiladigan Summa (USD):
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-3 text-[#3fe0ff] font-mono font-bold">$</span>
              <input
                type="number"
                min="1"
                max={currentBalance}
                step="0.01"
                required
                value={amountUsd}
                onChange={(e) => setAmountUsd(parseFloat(e.target.value) || 0)}
                className="w-full rounded-xl border border-[rgba(120,180,255,0.18)] bg-[#070e1e] py-3 pl-8 pr-4 text-sm text-white font-mono font-bold focus:border-[#3fe0ff] focus:outline-none shadow-inner"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono font-bold uppercase text-[#8fa2c6] mb-1.5">
              Qabul Qiluvchi Karta Raqami (Uzcard / Humo):
            </label>
            <input
              type="text"
              required
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value)}
              placeholder="8600 **** **** ****"
              className="w-full rounded-xl border border-[rgba(120,180,255,0.18)] bg-[#070e1e] py-3 px-4 text-sm text-white font-mono font-bold focus:border-[#3fe0ff] focus:outline-none shadow-inner tracking-wider"
            />
          </div>

          <div>
            <label className="block text-xs font-mono font-bold uppercase text-[#8fa2c6] mb-1.5">
              Karta Egasining Ism-Familiyasi:
            </label>
            <input
              type="text"
              required
              value={cardHolder}
              onChange={(e) => setCardHolder(e.target.value)}
              placeholder="Masalan: JAVOHIR ALIYEV"
              className="w-full rounded-xl border border-[rgba(120,180,255,0.18)] bg-[#070e1e] py-3 px-4 text-sm text-white font-sans font-bold uppercase focus:border-[#3fe0ff] focus:outline-none shadow-inner"
            />
          </div>

          <button
            type="submit"
            disabled={loading || !!user?.is_withdrawal_frozen}
            className="w-full rounded-full bg-gradient-to-r from-amber-500 to-amber-600 py-3.5 text-sm font-bold text-slate-950 shadow-[0_10px_25px_rgba(245,158,11,0.3)] hover:from-amber-400 hover:to-amber-500 transition disabled:opacity-50 mt-4 cursor-pointer font-sans"
          >
            {loading ? 'Yuborilmoqda...' : 'Yechish So‘rovini Yuborish'}
          </button>
        </form>
      </div>
    </div>
  );
};
