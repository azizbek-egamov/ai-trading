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
      <div ref={modalRef} className={`${cardClasses} relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto`}>
        <button
          onClick={triggerClose}
          className="absolute right-5 top-5 text-slate-400 hover:text-slate-700 transition cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-50 border border-amber-200 text-amber-700">
            <ArrowUpRight className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-900">Mablag‘ Yechib Olish</h3>
            <span className="text-xs text-slate-500 font-medium">
              Mavjud balans: <strong className="text-emerald-700 font-mono">${currentBalance.toFixed(2)}</strong>
            </span>
          </div>
        </div>

        {(error || user?.is_withdrawal_frozen) && (
          <div className="mb-4 flex items-center gap-2 rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-800">
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
            <span>{error || "Hisobingizdan pul yechish vaqtincha muzlatilgan."}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
              Qaysi Manbadan Yechilsin?
            </label>
            <select
              value={source}
              onChange={(e) => setSource(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white py-3 px-4 text-xs text-slate-900 font-bold focus:border-emerald-600 focus:outline-none shadow-xs"
            >
              <option value="wallet">Asosiy Hamyon (${walletBalance.toFixed(2)})</option>
              {positions.map((pos) => (
                <option key={pos.pool_id} value={String(pos.pool_id)}>
                  {pos.pool_name} — ${parseFloat(pos.current_value_usd).toFixed(2)} ({pos.units} units)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
              Yechiladigan Summa (USD):
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-3.5 text-slate-400 font-bold">$</span>
              <input
                type="number"
                min="1"
                max={currentBalance}
                step="0.01"
                required
                value={amountUsd}
                onChange={(e) => setAmountUsd(parseFloat(e.target.value) || 0)}
                className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-8 pr-4 text-sm text-slate-900 font-mono font-bold focus:border-emerald-600 focus:outline-none shadow-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
              Qabul Qiluvchi Karta Raqami (Uzcard / Humo):
            </label>
            <input
              type="text"
              required
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value)}
              placeholder="8600 **** **** ****"
              className="w-full rounded-xl border border-slate-300 bg-white py-3 px-4 text-sm text-slate-900 font-mono font-bold focus:border-emerald-600 focus:outline-none shadow-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
              Karta Egasining Ism-Familiyasi:
            </label>
            <input
              type="text"
              required
              value={cardHolder}
              onChange={(e) => setCardHolder(e.target.value)}
              placeholder="Masalan: JAVOHIR ALIYEV"
              className="w-full rounded-xl border border-slate-300 bg-white py-3 px-4 text-sm text-slate-900 font-bold uppercase focus:border-emerald-600 focus:outline-none shadow-xs"
            />
          </div>

          <button
            type="submit"
            disabled={loading || !!user?.is_withdrawal_frozen}
            className="w-full rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 py-3.5 text-sm font-black text-slate-950 shadow-md hover:from-amber-400 hover:to-amber-500 transition disabled:opacity-50 mt-2 cursor-pointer"
          >
            {loading ? 'Yuborilmoqda...' : 'Yechish So‘rovini Yuborish'}
          </button>
        </form>
      </div>
    </div>
  );
};
