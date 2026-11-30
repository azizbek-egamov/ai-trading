import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { P2PCardSetting } from '../types';
import { useModalKeyEvents } from '../hooks/useModalKeyEvents';
import { useModalAnimation } from '../hooks/useModalAnimation';
import { X, Zap, Copy, Check, Upload, AlertCircle, ArrowRight, Radio, BookOpen } from 'lucide-react';

interface PropExamModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const PropExamModal: React.FC<PropExamModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [card, setCard] = useState<P2PCardSetting | null>(null);
  const [methods, setMethods] = useState<P2PCardSetting[]>([]);
  const [selectedMethodId, setSelectedMethodId] = useState<number | null>(null);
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
  }, [isOpen]);

  const modalRef = useModalKeyEvents<HTMLDivElement>({
    isOpen,
    onClose: triggerClose,
    enableEnterNavigation: true,
  });

  if (!isRendered) return null;

  const selectedMethod: P2PCardSetting | null = methods.find((m) => m.id === selectedMethodId) || card || (methods.length > 0 ? methods[0] : null);
  const isUsdt = selectedMethod?.payment_type === 'USDT' || selectedMethod?.bank_name?.toLowerCase().includes('usdt');

  const handleCopyCard = () => {
    const num = selectedMethod?.card_number || card?.card_number;
    if (num) {
      navigator.clipboard.writeText(num);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      setError("Iltimos, 100 000 so‘mlik to‘lov cheki rasmini yuklang.");
      return;
    }

    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append(
      'card_info_used',
      `${selectedMethod?.bank_name || selectedMethod?.payment_type || 'Karta'} - ${selectedMethod?.card_number} (${selectedMethod?.card_holder})`
    );
    formData.append('receipt_image', file);

    try {
      await api.post('/prop/apply/', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setLoading(false);
      onSuccess();
      triggerClose();
    } catch (err: any) {
      setLoading(false);
      setError(err.response?.data?.error || "Arizani yuborishda xatolik yuz berdi.");
    }
  };

  return (
    <div
      onClick={(e) => { if (e.target === e.currentTarget) triggerClose(); }}
      className={backdropClasses}
    >
      <div
        ref={modalRef}
        className={`${cardClasses} relative w-full max-w-lg rounded-3xl border border-[rgba(255,42,68,0.3)] bg-[#090b10]/95 backdrop-blur-2xl p-5 sm:p-7 md:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.9)] max-h-[92vh] overflow-y-auto text-white my-auto`}
      >
        <button
          onClick={triggerClose}
          className="absolute right-4 top-4 sm:right-5 sm:top-5 text-[#9ca3af] hover:text-white transition cursor-pointer p-2 rounded-xl hover:bg-white/10 z-20"
          aria-label="Yopish"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
          <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-2xl bg-[#ff2a44]/15 border border-[#ff2a44]/35 text-[#ff2a44] shrink-0">
            <Zap className="h-5 w-5 sm:h-6 sm:w-6" />
          </div>
          <div className="min-w-0 pr-2">
            <h3 className="text-lg sm:text-xl font-bold text-white font-['Unbounded',sans-serif] truncate flex items-center gap-1.5">
              <span>VIP Obuna (Signallar & Darsliklar)</span>
              <span>👑</span>
            </h3>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-xs text-emerald-400 font-mono font-bold">
                100 000 UZS / 10 kun
              </span>
              <span className="text-xs text-rose-500 font-mono line-through font-bold">
                900 000 UZS
              </span>
              <span className="text-[10px] text-amber-300 font-bold bg-amber-500/15 border border-amber-500/30 px-1.5 rounded">
                -89% Chegirma
              </span>
            </div>
          </div>
        </div>

        {error && (
          <div className="mb-4 flex items-center gap-2.5 rounded-xl bg-rose-500/15 border border-rose-400/30 p-3.5 text-xs text-rose-300 animate-fade-in font-sans">
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
            <span>{error}</span>
          </div>
        )}

        {/* Benefits list */}
        <div className="rounded-2xl border border-white/10 bg-[#0d0f15] p-3.5 mb-4 space-y-1.5 text-xs text-[#d1d5db]">
          <div className="flex items-center gap-2 text-white font-semibold">
            <Radio className="h-4 w-4 text-[#ff2a44]" />
            <span>Kunlik jonli savdo signallari (XAUUSD, Forex)</span>
          </div>
          <div className="flex items-center gap-2 text-white font-semibold">
            <BookOpen className="h-4 w-4 text-[#ff2a44]" />
            <span>Barcha professional video darsliklar va strategiyalar</span>
          </div>
        </div>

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

        {/* Card info */}
        <div className="rounded-2xl border border-[rgba(255,42,68,0.2)] bg-[#0d0f15] p-4 space-y-3 mb-5 shadow-inner">
          <div className="flex items-center justify-between gap-2 text-xs text-[#9ca3af] font-mono font-bold uppercase">
            <span className="truncate">
              {isUsdt ? "USDT (TRC-20) Hamyon Manzili" : "To‘lov Qabul Qiluvchi Karta"}
            </span>
            <span className="text-[#ff596f] font-mono font-bold whitespace-nowrap shrink-0">
              {isUsdt ? "~8 USDT" : "100 000 UZS"}
            </span>
          </div>

          <div className="flex items-center justify-between bg-black/40 rounded-xl p-3.5 border border-white/10 gap-3">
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
              onClick={handleCopyCard}
              className="py-1.5 px-3 rounded-lg bg-white/10 hover:bg-white/20 text-[#ff596f] hover:text-white flex items-center gap-1.5 font-mono text-xs cursor-pointer whitespace-nowrap shrink-0 transition"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0" /> : <Copy className="h-3.5 w-3.5 text-[#ff2a44] shrink-0" />}
              <span className="whitespace-nowrap">{copied ? 'Nusxalandi' : 'Nusxa olish'}</span>
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-mono font-bold uppercase text-[#9ca3af] mb-1.5">
              100 000 so‘mlik To‘lov Cheki Skrinshoti:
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
                {file ? file.name : "Chek rasmini yuklang"}
              </span>
              <span className="block text-[10px] text-[#6b7280] mt-0.5 font-mono">
                To‘lov tasdiqlanishi bilan signallar va darsliklar ochiladi
              </span>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#ff2a44] to-[#d60029] hover:from-[#ff4158] hover:to-[#ff2a44] text-white font-bold text-sm shadow-lg shadow-[#ff2a44]/30 cursor-pointer transition disabled:opacity-50 mt-2 flex items-center justify-center gap-2"
          >
            <span>{loading ? 'Yuborilmoqda...' : '100 000 so‘m To‘lov Chekini Yuborish'}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

      </div>
    </div>
  );
};
