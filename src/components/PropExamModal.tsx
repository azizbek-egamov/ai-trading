import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { P2PCardSetting } from '../types';
import { useModalKeyEvents } from '../hooks/useModalKeyEvents';
import { useModalAnimation } from '../hooks/useModalAnimation';
import { X, Zap, Copy, Check, Upload, AlertCircle, ArrowRight } from 'lucide-react';

interface PropExamModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const PropExamModal: React.FC<PropExamModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [card, setCard] = useState<P2PCardSetting | null>(null);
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
    }
  }, [isOpen]);

  const modalRef = useModalKeyEvents<HTMLDivElement>({
    isOpen,
    onClose: triggerClose,
    enableEnterNavigation: true,
  });

  if (!isRendered) return null;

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
      setError("Iltimos, 100 000 so‘mlik to‘lov cheki rasmini yuklang.");
      return;
    }

    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append('card_info_used', `${card?.bank_name} - ${card?.card_number}`);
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
        className={`${cardClasses} relative w-full max-w-lg rounded-3xl border border-amber-400/30 bg-[#091122]/95 backdrop-blur-2xl p-5 sm:p-7 md:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.8)] max-h-[92vh] overflow-y-auto text-[#eaf2ff] my-auto`}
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
            <Zap className="h-5 w-5 sm:h-6 sm:w-6" />
          </div>
          <div className="min-w-0 pr-2">
            <h3 className="text-lg sm:text-xl font-bold text-white font-display truncate">
              Imtihonga Yozilish
            </h3>
            <span className="text-xs text-amber-300 font-mono font-bold block truncate">
              To‘lov: 100 000 so‘m (Alpari MT5 Demo)
            </span>
          </div>
        </div>

        {error && (
          <div className="mb-4 flex items-center gap-2.5 rounded-xl bg-rose-500/15 border border-rose-400/30 p-3.5 text-xs text-rose-300 animate-fade-in font-sans">
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
            <span>{error}</span>
          </div>
        )}

        {/* Card info */}
        <div className="rounded-2xl border border-amber-400/25 bg-[#070e1e]/90 p-4 space-y-3 mb-6 shadow-inner">
          <div className="flex items-center justify-between gap-2 text-xs text-[#8fa2c6] font-mono font-bold uppercase">
            <span className="truncate">To‘lov Qabul Qiluvchi Karta</span>
            <span className="text-amber-300 font-mono font-bold whitespace-nowrap shrink-0">100 000 UZS</span>
          </div>

          <div className="flex items-center justify-between bg-[#0b162c] rounded-xl p-3.5 border border-amber-400/20 shadow-xs gap-3">
            <div className="min-w-0">
              <span className="block font-mono text-sm sm:text-base font-bold text-white tracking-wider truncate">
                {card?.card_number || "8600 5704 1234 5678"}
              </span>
              <span className="block text-xs font-sans text-[#8fa2c6] mt-0.5 truncate">
                {card?.card_holder || "SARDORBEK VAISOV"} ({card?.bank_name || "Uzcard"})
              </span>
            </div>
            <button
              type="button"
              onClick={handleCopyCard}
              className="ld-btn2 !py-1.5 !px-3 flex items-center gap-1.5 font-mono text-xs cursor-pointer text-amber-300 hover:text-white whitespace-nowrap shrink-0"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0" /> : <Copy className="h-3.5 w-3.5 text-amber-400 shrink-0" />}
              <span className="whitespace-nowrap">{copied ? 'Nusxalandi' : 'Nusxa olish'}</span>
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-mono font-bold uppercase text-[#8fa2c6] mb-1.5">
              100 000 so‘mlik To‘lov Cheki Rasmi:
            </label>
            <div className="relative rounded-2xl border-2 border-dashed border-amber-400/35 hover:border-amber-400 bg-[#070e1e]/70 p-5 text-center cursor-pointer transition">
              <input
                type="file"
                accept="image/*"
                required
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
              />
              <Upload className="mx-auto h-8 w-8 text-amber-400 mb-2" />
              <span className="block text-xs font-bold text-white font-sans">
                {file ? file.name : "Chek skrinshotini yuklang"}
              </span>
              <span className="block text-[10px] text-[#5e6f92] mt-0.5 font-mono">
                To‘lov tasdiqlanishi bilan MT5 Demo hisob beriladi
              </span>
            </div>
          </div>

          <div className="rounded-2xl bg-[#081024]/80 border border-[rgba(120,180,255,0.15)] p-3.5 text-xs text-[#cad8f0] space-y-1 font-sans">
            <span className="font-mono font-bold text-amber-300 block uppercase">Eslatma:</span>
            <p className="leading-relaxed">To‘lov chekingiz tasdiqlanishi bilan, shaxsiy kabinetingizdagi <strong className="text-white">"Imtihonlarim"</strong> bo‘limida login, parol va server ma'lumotlari faollashadi.</p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 py-3.5 text-sm font-bold text-slate-950 shadow-[0_10px_25px_rgba(245,158,11,0.3)] hover:from-amber-400 hover:to-amber-500 transition disabled:opacity-50 mt-4 cursor-pointer font-sans"
          >
            <span>{loading ? 'Yuborilmoqda...' : '100 000 so‘m To‘lov Chekini Yuborish'}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

      </div>
    </div>
  );
};
