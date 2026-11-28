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
      <div ref={modalRef} className={`${cardClasses} relative w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto`}>
        
        <button
          onClick={triggerClose}
          className="absolute right-5 top-5 text-slate-400 hover:text-slate-700 transition cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-50 border border-amber-200 text-amber-700">
            <Zap className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-900">
              Imtihonga Yozilish
            </h3>
            <span className="text-xs text-amber-700 font-semibold">
              To‘lov: 100 000 so‘m (Alpari MT5 Demo beriladi)
            </span>
          </div>
        </div>

        {error && (
          <div className="mb-4 flex items-center gap-2 rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-800">
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
            <span>{error}</span>
          </div>
        )}

        {/* Card info */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3 mb-6">
          <div className="flex items-center justify-between text-xs text-slate-600 font-bold uppercase">
            <span>To‘lov Qabul Qiluvchi Karta</span>
            <span className="text-amber-800 font-black">100 000 UZS</span>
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
              className="flex items-center gap-1.5 rounded-lg bg-amber-50 border border-amber-200 px-3 py-1.5 text-xs font-bold text-amber-800 hover:bg-amber-100 transition cursor-pointer"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'Nusxa olindi' : 'Nusxa olish'}</span>
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
              100 000 so‘mlik To‘lov Cheki Rasmi:
            </label>
            <div className="relative rounded-2xl border-2 border-dashed border-amber-300 hover:border-amber-500 bg-amber-50/40 p-4 text-center cursor-pointer transition">
              <input
                type="file"
                accept="image/*"
                required
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
              />
              <Upload className="mx-auto h-8 w-8 text-amber-700 mb-2" />
              <span className="block text-xs font-bold text-slate-700">
                {file ? file.name : "Chek skrinshotini yuklang"}
              </span>
              <span className="block text-[10px] text-slate-500 mt-0.5">
                To‘lov tasdiqlanishi bilan MT5 Demo hisob beriladi
              </span>
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-xs text-slate-700 space-y-1">
            <span className="font-bold text-amber-800 block">Eslatma:</span>
            <p>To‘lov chekingiz tasdiqlanishi bilan, shaxsiy kabinetingizdagi <strong>"Imtihonlarim"</strong> bo‘limida login, parol va server ma'lumotlari faollashadi.</p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 py-3.5 text-sm font-black text-slate-950 shadow-md hover:from-amber-400 hover:to-amber-500 transition disabled:opacity-50 mt-4 cursor-pointer"
          >
            <span>{loading ? 'Yuborilmoqda...' : '100 000 so‘m To‘lov Chekini Yuborish'}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

      </div>
    </div>
  );
};
