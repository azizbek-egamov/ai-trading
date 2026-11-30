import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { formatUzbekPhone, isValidUzbekPhone } from '../utils/phone';
import { useModalKeyEvents } from '../hooks/useModalKeyEvents';
import { useModalAnimation } from '../hooks/useModalAnimation';
import { Phone, ShieldCheck, AlertCircle, CheckCircle2, ArrowRight } from 'lucide-react';

interface PhonePromptModalProps {
  isOpen: boolean;
  onClose?: () => void;
}

export const PhonePromptModal: React.FC<PhonePromptModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { user, updatePhone, setIsPhonePromptOpen } = useAuth();
  const [phone, setPhone] = useState('+998 ');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleClose = () => {
    // Only close if user already has a phone or explicitly dismissed
    setIsPhonePromptOpen(false);
    if (onClose) onClose();
  };

  const { isRendered, triggerClose, backdropClasses, cardClasses } = useModalAnimation({
    isOpen,
    onClose: handleClose,
  });

  const modalRef = useModalKeyEvents<HTMLDivElement>({
    isOpen,
    onClose: triggerClose,
    enableEnterNavigation: true,
  });

  if (!isRendered) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!isValidUzbekPhone(phone)) {
      setError("Iltimos, telefon raqamini to‘liq kiriting (+998 XX XXX XX XX)");
      return;
    }

    setLoading(true);
    const cleanNum = phone.replace(/[^\d+]/g, '');
    const res = await updatePhone(cleanNum);
    setLoading(false);

    if (res.success) {
      setSuccess(true);
      setTimeout(() => {
        triggerClose();
      }, 1000);
    } else {
      setError(res.error || "Telefon raqamini saqlashda xatolik yuz berdi.");
    }
  };

  return (
    <div
      onClick={(e) => {
        // Only allow background dismissal if user already has real phone
        if (e.target === e.currentTarget && user?.has_real_phone) {
          triggerClose();
        }
      }}
      className={backdropClasses}
    >
      <div
        ref={modalRef}
        className={`${cardClasses} relative w-full max-w-md rounded-3xl border border-[rgba(255,42,68,0.35)] bg-[#090b10]/95 backdrop-blur-2xl p-6 sm:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.9)] max-h-[92vh] overflow-y-auto text-white my-auto`}
      >
        {/* Top ambient glow */}
        <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 h-36 w-80 rounded-full bg-[#ff2a44]/20 blur-3xl" />

        {/* Header Icon */}
        <div className="flex flex-col items-center text-center mb-6">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#ff2a44]/15 border border-[#ff2a44]/35 text-[#ff2a44] shadow-[0_0_25px_rgba(255,42,68,0.25)] mb-3">
            <Phone className="h-7 w-7" />
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-white font-['Unbounded',sans-serif] tracking-tight">
            Aloqa Uchun Raqam
          </h3>
          <p className="text-xs sm:text-sm text-[#9ca3af] font-sans mt-2 max-w-xs leading-relaxed">
            Platforma ma'muriyati va tahlilchilar siz bilan tezkor (daromad yechish, muhim savdo signallari va xavfsizlik) aloqa qila olishlari uchun telefon raqamingizni kiriting.
          </p>
          {user?.full_name && (
            <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#d1d5db]">
              <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse" />
              <span>{user.full_name}</span>
            </div>
          )}
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-4 flex items-center gap-2.5 rounded-xl bg-rose-500/15 border border-rose-400/30 p-3.5 text-xs text-rose-300 font-sans animate-fade-in">
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
            <span className="leading-relaxed">{error}</span>
          </div>
        )}

        {/* Success Alert */}
        {success && (
          <div className="mb-4 flex items-center gap-2.5 rounded-xl bg-emerald-500/15 border border-emerald-400/30 p-3.5 text-xs text-emerald-300 font-sans animate-fade-in">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
            <span className="leading-relaxed">Telefon raqamingiz muvaffaqiyatli saqlandi!</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-xs font-mono font-bold uppercase text-[#9ca3af]">
                Telefon Raqamingiz:
              </label>
              <span className="text-[10px] text-[#6b7280] font-mono">UZ (+998)</span>
            </div>
            <div className="relative">
              <Phone className="absolute left-3.5 top-3.5 h-4 w-4 text-[#6b7280] pointer-events-none" />
              <input
                type="tel"
                required
                autoFocus
                value={phone}
                onChange={(e) => setPhone(formatUzbekPhone(e.target.value))}
                placeholder="+998 90 123 45 67"
                className="w-full rounded-xl border border-white/10 bg-[#0d0f15] py-3.5 pl-10 pr-4 text-base text-white font-mono tracking-wider font-bold focus:border-[#ff2a44] focus:outline-none transition shadow-inner"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 text-[11px] text-[#9ca3af] font-sans px-1">
            <ShieldCheck className="h-3.5 w-3.5 text-[#ff2a44] shrink-0" />
            <span>Raqamingiz maxfiy saqlanadi va uchinchi shaxslarga berilmaydi.</span>
          </div>

          <button
            type="submit"
            disabled={loading || success}
            className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#ff2a44] to-[#d60029] hover:from-[#ff4158] hover:to-[#ff2a44] text-white font-bold text-sm shadow-[0_10px_25px_rgba(255,42,68,0.4)] transition disabled:opacity-50 cursor-pointer font-sans flex items-center justify-center gap-2 mt-4"
          >
            {loading ? (
              <span>Saqlanmoqda...</span>
            ) : success ? (
              <span>✓ Saqlandi!</span>
            ) : (
              <>
                <span>Telefon Raqamni Saqlash</span>
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};
