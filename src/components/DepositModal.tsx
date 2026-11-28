import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { P2PCardSetting, InvestmentPool } from '../types';
import { useModalKeyEvents } from '../hooks/useModalKeyEvents';
import { useModalAnimation } from '../hooks/useModalAnimation';
import { X, CreditCard, Copy, Check, Upload, AlertCircle, ArrowRight } from 'lucide-react';

interface DepositModalProps {
  isOpen: boolean;
  initialPool?: InvestmentPool | null;
  onClose: () => void;
  onSuccess: () => void;
}

export const DepositModal: React.FC<DepositModalProps> = ({ isOpen, initialPool, onClose, onSuccess }) => {
  const [card, setCard] = useState<P2PCardSetting | null>(null);
  const [pools, setPools] = useState<InvestmentPool[]>([]);
  const [destination, setDestination] = useState<string>('wallet'); // 'wallet' or pool id string
  const [amountUsd, setAmountUsd] = useState<number>(100);
  const [copied, setCopied] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { isRendered, triggerClose, backdropClasses, cardClasses } = useModalAnimation({
    isOpen,
    onClose,
  });

  useEffect(() => {
    if (isOpen) {
      api.get('/billing/card-details/')
        .then((res) => setCard(res.data))
        .catch((err) => console.error("Card fetch error:", err));
      api.get('/invest/pools/')
        .then((res) => setPools(res.data))
        .catch((err) => console.error("Pools fetch error:", err));
      if (initialPool) {
        setDestination(String(initialPool.id));
      } else {
        setDestination('wallet');
      }
    }
  }, [isOpen, initialPool]);

  const modalRef = useModalKeyEvents<HTMLDivElement>({
    isOpen,
    onClose: triggerClose,
    enableEnterNavigation: true,
  });

  if (!isRendered) return null;

  const rate = card ? parseFloat(card.exchange_rate_usd_uzs) : 12800;
  const amountUzs = amountUsd * rate;

  const handleCopyCard = () => {
    if (card?.card_number) {
      navigator.clipboard.writeText(card.card_number);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      setError("Iltimos, to‘lov cheki rasmini yuklang.");
      return;
    }

    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append('amount_usd', amountUsd.toString());
    formData.append('amount_uzs', amountUzs.toString());
    formData.append('card_used', `${card?.bank_name} - ${card?.card_number}`);
    formData.append('receipt_image', file);
    if (destination === 'wallet') {
      formData.append('credit_to_wallet', 'true');
    } else {
      formData.append('credit_to_wallet', 'false');
      formData.append('target_pool_id', destination);
    }

    try {
      await api.post('/billing/deposit/create/', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setLoading(false);
      onSuccess();
      triggerClose();
    } catch (err: any) {
      setLoading(false);
      setError(err.response?.data?.error || "Depozit so‘rovini yuborishda xatolik yuz berdi.");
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

        <div className="flex items-center gap-3 mb-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700">
            <CreditCard className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-900">
              P2P Depozit Kiritish
            </h3>
            <span className="text-xs text-slate-500 font-medium">
              Karta orqali to‘lang va chekni yuklang
            </span>
          </div>
        </div>

        {error && (
          <div className="mb-4 flex items-center gap-2 rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-800">
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
            <span>{error}</span>
          </div>
        )}

        {/* Card info box */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3 mb-6">
          <div className="flex items-center justify-between text-xs text-slate-600 font-bold uppercase">
            <span>To‘lov Qabul Qiluvchi Karta</span>
            <span className="text-emerald-700 font-mono font-bold">1 USD = {rate.toLocaleString()} UZS</span>
          </div>

          <div className="flex items-center justify-between bg-white rounded-xl p-3 border border-slate-200 shadow-xs">
            <div>
              <span className="block font-mono text-base font-black text-slate-900 tracking-wider">
                {card?.card_number || "8600 5704 1234 5678"}
              </span>
              <span className="block text-xs font-semibold text-slate-600">
                {card?.card_holder || "SARDORBEK VAISOV"} ({card?.bank_name || "Uzcard"})
              </span>
            </div>
            <button
              type="button"
              onClick={handleCopyCard}
              className="flex items-center gap-1.5 rounded-lg bg-slate-100 border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-200 transition cursor-pointer"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'Nusxa olindi' : 'Nusxa olish'}</span>
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
              Qayerga Yo‘naltirilsin?
            </label>
            <select
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white py-3 px-4 text-xs text-slate-900 font-bold focus:border-emerald-600 focus:outline-none shadow-xs"
            >
              <option value="wallet">Asosiy Hamyon (Keyin treyderlarga bo‘lib taqsimlash)</option>
              {pools.map((p) => (
                <option key={p.id} value={String(p.id)}>
                  To‘g‘ridan-to‘g‘ri: {p.name} ({p.trader_name}) — NAV ${p.current_nav}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
              Depozit Summasi (USD):
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-3.5 text-slate-400 font-bold">$</span>
              <input
                type="number"
                min="10"
                step="1"
                required
                value={amountUsd}
                onChange={(e) => setAmountUsd(Math.max(1, parseFloat(e.target.value) || 0))}
                className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-8 pr-4 text-sm text-slate-900 font-mono font-bold focus:border-emerald-600 focus:outline-none shadow-xs"
              />
            </div>
            <span className="block mt-1 text-xs text-slate-600">
              To‘lanadigan so‘m miqdori:{' '}
              <strong className="text-amber-800 font-mono">
                {amountUzs.toLocaleString('uz-UZ')} UZS
              </strong>
            </span>
          </div>

          {/* Upload receipt */}
          <div>
            <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
              To‘lov Cheki (Skrinshot):
            </label>
            <div className="relative rounded-2xl border-2 border-dashed border-slate-300 hover:border-emerald-500 bg-slate-50 p-4 text-center cursor-pointer transition">
              <input
                type="file"
                accept="image/*"
                required
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
              />
              <Upload className="mx-auto h-8 w-8 text-slate-400 mb-2" />
              <span className="block text-xs font-bold text-slate-700">
                {file ? file.name : "Chek rasmini bu yerga tashlang yoki tanlang"}
              </span>
              <span className="block text-[10px] text-slate-500 mt-0.5">
                PNG, JPG, JPEG (Max 10MB)
              </span>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 py-3.5 text-sm font-black text-white shadow-md hover:from-emerald-500 hover:to-teal-600 transition disabled:opacity-50 mt-4 cursor-pointer"
          >
            <span>{loading ? 'Yuborilmoqda...' : 'Chekni Tasdiqlashga Yuborish'}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

      </div>
    </div>
  );
};
