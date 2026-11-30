import React from 'react';
import { useModalKeyEvents } from '../hooks/useModalKeyEvents';
import { useModalAnimation } from '../hooks/useModalAnimation';
import { X, ShieldAlert, FileText, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface OfertaModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const OfertaModal: React.FC<OfertaModalProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const { isRendered, triggerClose, backdropClasses, cardClasses } = useModalAnimation({
    isOpen,
    onClose,
  });

  const modalRef = useModalKeyEvents<HTMLDivElement>({
    isOpen,
    onClose: triggerClose,
    enableEnterNavigation: false,
  });

  if (!isRendered) return null;

  return (
    <div
      onClick={(e) => { if (e.target === e.currentTarget) triggerClose(); }}
      className={backdropClasses}
    >
      <div
        ref={modalRef}
        className={`${cardClasses} relative w-full max-w-2xl max-h-[90vh] rounded-3xl border border-[rgba(255,42,68,0.28)] bg-[#090b10]/95 backdrop-blur-2xl p-5 sm:p-7 md:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.9)] flex flex-col text-white my-auto`}
      >
        {/* Top ambient glow */}
        <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 h-36 w-80 rounded-full bg-[#ff2a44]/15 blur-3xl" />

        {/* Close Button */}
        <button
          onClick={triggerClose}
          className="absolute right-4 top-4 sm:right-5 sm:top-5 text-[#9ca3af] hover:text-white transition cursor-pointer p-2 rounded-xl hover:bg-white/10 z-20"
          aria-label="Yopish"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 pb-5 border-b border-white/10 shrink-0 pr-8">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#ff2a44]/15 border border-[#ff2a44]/35 text-[#ff2a44] shrink-0">
            <FileText className="h-6 w-6" />
          </div>
          <div className="min-w-0">
            <h3 className="text-lg sm:text-xl font-bold text-white font-['Unbounded',sans-serif] truncate">
              Ommaviy Oferta va Shartlar
            </h3>
            <span className="text-xs text-[#9ca3af] font-sans block truncate">
              XF AI xizmatlaridan foydalanish shartlari va xatarlar to‘g‘risida ogohlantirish
            </span>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto pr-2 my-5 space-y-4 text-xs sm:text-sm text-[#d1d5db] leading-relaxed font-sans">
          
          {/* Section 1 */}
          <div className="rounded-2xl border border-white/10 bg-[#0d0f15] p-4 space-y-2">
            <div className="flex items-center gap-2 text-white font-bold text-sm">
              <span className="flex h-5 w-5 rounded-full bg-[#ff2a44]/20 text-[#ff2a44] text-xs items-center justify-center font-mono font-bold">1</span>
              <span>Loyihaning Maqsadi</span>
            </div>
            <p className="text-[#9ca3af]">
              Loyihaning bosh maqsadi — Forex va moliyaviy bozorlarda sun'iy intellekt tahlillari orqali ishtirokchilarga aniq signallar, professional video ta'lim hamda shaffof kapital boshqaruvini taqdim etishdir.
            </p>
          </div>

          {/* Section 2 */}
          <div className="rounded-2xl border border-amber-400/35 bg-amber-400/10 p-4 space-y-2">
            <div className="flex items-center gap-2 text-amber-300 font-bold text-sm">
              <ShieldAlert className="h-4 w-4 text-amber-400" />
              <span>Xatarlar va Kafolatlar Yo‘qligi (Risk Warning)</span>
            </div>
            <p className="text-amber-100">
              <strong className="text-white">Foyda kafolatlanmaydi!</strong> Moliyaviy bozorlardagi har qanday faoliyat tabiiy xatarlar bilan bog‘liq. O‘tmishdagi ijobiy savdo natijalari kelajakdagi natijalarni 100% kafolatlamaydi.
            </p>
          </div>

          {/* Section 3 */}
          <div className="rounded-2xl border border-white/10 bg-[#0d0f15] p-4 space-y-2">
            <div className="flex items-center gap-2 text-white font-bold text-sm">
              <span className="flex h-5 w-5 rounded-full bg-emerald-500/20 text-emerald-400 text-xs items-center justify-center font-mono font-bold">2</span>
              <span>Sarmoyalar va Daromad Taqsimoti</span>
            </div>
            <p className="text-[#9ca3af]">
              Investorlar kiritgan sarmoya umumiy savdo g‘aznasiga qo‘shiladi. Barcha savdo operatsiyalari AI algoritmlari nazoratida amalga oshiriladi va ishlangan sof daromad investorlar o‘rtasida shaffof taqsimlanadi.
            </p>
          </div>

          {/* Section 4 */}
          <div className="rounded-2xl border border-white/10 bg-[#0d0f15] p-4 space-y-2">
            <div className="flex items-center gap-2 text-white font-bold text-sm">
              <span className="flex h-5 w-5 rounded-full bg-[#ff2a44]/20 text-[#ff2a44] text-xs items-center justify-center font-mono font-bold">3</span>
              <span>Pul Yechish Tartibi</span>
            </div>
            <p className="text-[#9ca3af]">
              Mablag‘lar va yig‘ilgan daromadlarni <strong className="text-white">haftaning har Juma kuni</strong> muntazam ravishda Uzcard / Humo kartalariga yechib olishingiz mumkin.
            </p>
          </div>

        </div>

        {/* Footer actions */}
        <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              triggerClose();
              navigate('/oferta');
            }}
            className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#ff596f] hover:text-white transition cursor-pointer"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>To‘liq sahifada o‘qish</span>
          </button>
          
          <button
            onClick={triggerClose}
            className="rounded-full bg-gradient-to-r from-[#ff2a44] to-[#d60029] hover:from-[#ff4158] hover:to-[#ff2a44] py-2 px-6 text-xs font-bold text-white shadow-md shadow-[#ff2a44]/30 cursor-pointer font-sans"
          >
            Tushundim
          </button>
        </div>

      </div>
    </div>
  );
};
