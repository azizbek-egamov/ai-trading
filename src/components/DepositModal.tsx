import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { P2PCardSetting, InvestmentPool } from '../types';
import { useModalKeyEvents } from '../hooks/useModalKeyEvents';
import { useModalAnimation } from '../hooks/useModalAnimation';
import { X, CreditCard, Copy, Check, Upload, AlertCircle, ArrowRight, ShieldCheck } from 'lucide-react';

interface DepositModalProps {
  isOpen: boolean;
  initialPool?: InvestmentPool | null;
  initialAmountUsd?: number;
  onClose: () => void;
  onSuccess: () => void;
}

export const DepositModal: React.FC<DepositModalProps> = ({ isOpen, initialPool, initialAmountUsd, onClose, onSuccess }) => {
  const [card, setCard] = useState<P2PCardSetting | null>(null);
  const [methods, setMethods] = useState<P2PCardSetting[]>([]);
  const [selectedMethodId, setSelectedMethodId] = useState<number | null>(null);
  const [destination, setDestination] = useState<string>('wallet');
  const [amountUsd, setAmountUsd] = useState<number>(initialAmountUsd || 100);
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
      if (initialAmountUsd && initialAmountUsd > 0) {
        setAmountUsd(initialAmountUsd);
      }
      setDestination('wallet');
      api.get('/billing/card-details/')
        .then((res) => {
          setCard(res.data);
          const methodList: P2PCardSetting[] = res.data.methods && res.data.methods.length > 0 ? res.data.methods : [res.data];
          setMethods(methodList);
          if (methodList.length > 0) {
            setSelectedMethodId(methodList[0].id);
          }
        })
        .catch((err) => console.error("Card fetch error:", err));
    }
  }, [isOpen, initialAmountUsd]);

  const modalRef = useModalKeyEvents<HTMLDivElement>({
    isOpen,
    onClose: triggerClose,
    enableEnterNavigation: true,
  });

  if (!isRendered) return null;

  const selectedMethod: P2PCardSetting | null = methods.find((m) => m.id === selectedMethodId) || card || (methods.length > 0 ? methods[0] : null);
  const rate = selectedMethod?.exchange_rate_usd_uzs ? parseFloat(selectedMethod.exchange_rate_usd_uzs) : 12800;
  const amountUzs = amountUsd * rate;
  const isUsdt = selectedMethod?.payment_type === 'USDT' || selectedMethod?.bank_name?.toLowerCase().includes('usdt');

  const handleCopy = () => {
    const textToCopy = selectedMethod?.card_number || card?.card_number || '';
    if (textToCopy) {
      navigator.clipboard.writeText(textToCopy);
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
    if (file.size > 5 * 1024 * 1024) {
      setError("Chek fayli hajmi 5 MB dan oshmasligi kerak.");
      return;
    }

    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append('amount_usd', amountUsd.toString());
    formData.append('amount_uzs', Math.round(amountUzs).toString());
    formData.append(
      'card_used',
      `${selectedMethod?.bank_name || selectedMethod?.payment_type || 'Karta'} - ${selectedMethod?.card_number} (${selectedMethod?.card_holder})`
    );
    formData.append('receipt_image', file);
    formData.append('credit_to_wallet', 'false');
    formData.append('target_pool_id', String(initialPool?.id || 1));

    try {
      await api.post('/billing/deposit/create/', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setLoading(false);
      onSuccess();
      triggerClose();
    } catch (err: any) {
      setLoading(false);
      setError(err.response?.data?.error || "Sarmoya so‘rovini yuborishda xatolik yuz berdi.");
    }
  };

  return (
    <div
      onClick={(e) => { if (e.target === e.currentTarget) triggerClose(); }}
      className={backdropClasses}
    >
      <div
        ref={modalRef}
        className={`${cardClasses} relative w-full max-w-lg rounded-3xl border border-[rgba(255,42,68,0.25)] bg-[#090b10]/95 backdrop-blur-2xl p-5 sm:p-7 md:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.9)] max-h-[92vh] overflow-y-auto text-white my-auto`}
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
            <CreditCard className="h-5 w-5 sm:h-6 sm:w-6" />
          </div>
          <div className="min-w-0 pr-2">
            <h3 className="text-lg sm:text-xl font-bold text-white font-['Unbounded',sans-serif] truncate">
              Sarmoya Kiritish (Depozit)
            </h3>
            <span className="text-xs text-[#9ca3af] font-sans block truncate">
              To‘lov usulini tanlang, o‘tkazing va chekni yuklang
            </span>
          </div>
        </div>

        {error && (
          <div className="mb-4 flex items-center gap-2.5 rounded-xl bg-rose-500/15 border border-rose-400/30 p-3.5 text-xs text-rose-300 animate-fade-in font-sans">
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
            <span>{error}</span>
          </div>
        )}

        {/* Payment Methods Selector Tabs */}
        {methods.length > 0 && (
          <div className="mb-4">
            <label className="block text-xs font-mono font-bold uppercase text-[#9ca3af] mb-2">
              To‘lov Tizimini Tanlang:
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {methods.map((m) => {
                const isSelected = (selectedMethod?.id === m.id) || (!selectedMethodId && m.id === methods[0]?.id);
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSelectedMethodId(m.id)}
                    className={`p-2.5 rounded-xl border text-xs font-mono font-bold transition cursor-pointer flex flex-col items-center justify-center text-center gap-1 ${
                      isSelected
                        ? 'border-[#ff2a44] bg-[#ff2a44]/20 text-white shadow-md shadow-[#ff2a44]/20 ring-1 ring-[#ff2a44]/40'
                        : 'border-white/10 bg-[#0d0f15] text-[#9ca3af] hover:border-white/20 hover:text-white'
                    }`}
                  >
                    <span className="text-sm">
                      {m.payment_type === 'USDT' ? '💎' : m.payment_type === 'PAYNET' ? '📱' : '💳'}
                    </span>
                    <span className="truncate w-full text-[11px] leading-tight font-sans">
                      {m.bank_name || m.payment_type}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Selected Payment Method Info Box */}
        <div className="rounded-2xl border border-[rgba(255,42,68,0.25)] bg-[#0d0f15] p-4 space-y-3 mb-5 shadow-inner">
          <div className="flex items-center justify-between gap-2 text-xs text-[#9ca3af] font-mono font-bold uppercase">
            <span className="truncate">
              {isUsdt ? "USDT (TRC-20) Hamyon Manzili" : "To‘lov Qabul Qiluvchi Karta"}
            </span>
            {!isUsdt && (
              <span className="text-emerald-400 font-mono font-bold whitespace-nowrap shrink-0">
                1 USD = {rate.toLocaleString()} UZS
              </span>
            )}
            {isUsdt && (
              <span className="text-cyan-400 font-mono font-bold whitespace-nowrap shrink-0">
                Tarmoq: TRC-20
              </span>
            )}
          </div>

          <div className="flex items-center justify-between bg-black/50 rounded-xl p-3.5 border border-white/10 gap-3">
            <div className="min-w-0 flex-1">
              <span className="block font-mono text-xs sm:text-sm font-bold text-white tracking-wider break-all select-all">
                {selectedMethod?.card_number || card?.card_number || "5614683516220100"}
              </span>
              <span className="block text-xs font-sans text-[#9ca3af] mt-1 truncate">
                {selectedMethod?.card_holder || card?.card_holder || "Vaisova M"} ({selectedMethod?.bank_name || card?.bank_name || "UZCARD / HUMO"})
              </span>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="py-1.5 px-3 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center gap-1.5 font-mono text-xs cursor-pointer whitespace-nowrap shrink-0 transition"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0" /> : <Copy className="h-3.5 w-3.5 text-[#ff2a44] shrink-0" />}
              <span className="whitespace-nowrap">{copied ? 'Nusxalandi' : 'Nusxa olish'}</span>
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Destination Pool Selector */}
          <div>
            <label className="block text-xs font-mono font-bold uppercase text-[#9ca3af] mb-1.5">
              Qayerga Yo‘naltirilsin?
            </label>
            <select
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#0d0f15] py-3 px-4 text-xs text-white font-sans focus:border-[#ff2a44] focus:outline-none"
            >
              <option value="wallet" className="bg-[#090b10] text-white">
                Umumiy Savdo G'aznasi (Asosiy Balans)
              </option>
              <option value="copytrade_soon" disabled className="bg-[#090b10] text-[#6b7280]">
                XF CopyTrade Master Pool (Sardorbek Vaisov) — Tez orada kutilmoqda
              </option>
            </select>
          </div>

          {/* Amount input */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-mono font-bold uppercase text-[#9ca3af]">
                Sarmoya Summasi (USD):
              </label>
              {/* Presets */}
              <div className="flex gap-1">
                {[50, 100, 250, 500, 1000].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setAmountUsd(amt)}
                    className={`px-1.5 py-0.5 rounded text-[10px] font-mono transition cursor-pointer ${
                      amountUsd === amt ? 'bg-[#ff2a44] text-white font-bold' : 'bg-white/5 text-[#9ca3af] hover:text-white'
                    }`}
                  >
                    ${amt}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative">
              <span className="absolute left-3.5 top-3 text-[#ff2a44] font-mono font-bold">$</span>
              <input
                type="number"
                min="8"
                step="0.5"
                required
                value={amountUsd}
                onChange={(e) => setAmountUsd(Math.max(1, parseFloat(e.target.value) || 0))}
                className="w-full rounded-xl border border-white/10 bg-[#0d0f15] py-3 pl-8 pr-4 text-sm text-white font-mono font-bold focus:border-[#ff2a44] focus:outline-none"
              />
            </div>

            {isUsdt ? (
              <span className="block mt-1.5 text-xs text-cyan-400 font-sans">
                To‘lanadigan USDT miqdori:{' '}
                <strong className="font-mono font-bold text-white">
                  {amountUsd} USDT (TRC-20)
                </strong>
              </span>
            ) : (
              <span className="block mt-1.5 text-xs text-[#9ca3af] font-sans">
                To‘lanadigan so‘m miqdori:{' '}
                <strong className="text-emerald-400 font-mono font-bold">
                  {amountUzs.toLocaleString('uz-UZ')} UZS
                </strong>
              </span>
            )}
          </div>

          {/* Upload receipt */}
          <div>
            <label className="block text-xs font-mono font-bold uppercase text-[#9ca3af] mb-1.5">
              To‘lov Cheki (Skrinshot):
            </label>
            <div className="relative rounded-2xl border-2 border-dashed border-white/15 hover:border-[#ff2a44] bg-[#0d0f15] p-5 text-center cursor-pointer transition">
              <input
                type="file"
                accept="image/*"
                required
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
              />
              <Upload className="mx-auto h-7 w-7 text-[#ff2a44] mb-2" />
              <span className="block text-xs font-bold text-white font-sans">
                {file ? file.name : "Chek rasmini bu yerga yuklang"}
              </span>
              <span className="block text-[10px] text-[#6b7280] mt-0.5 font-mono">
                PNG, JPG, JPEG, PDF (Maks. 5MB)
              </span>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#ff2a44] to-[#d60029] hover:from-[#ff4158] hover:to-[#ff2a44] text-white font-bold text-sm shadow-lg shadow-[#ff2a44]/30 cursor-pointer transition disabled:opacity-50 mt-2 flex items-center justify-center gap-2"
          >
            <span>{loading ? 'Yuborilmoqda...' : 'Chekni Tasdiqlashga Yuborish'}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

      </div>
    </div>
  );
};
