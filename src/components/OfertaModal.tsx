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
        className={`${cardClasses} relative w-full max-w-2xl max-h-[90vh] rounded-3xl border border-[rgba(120,180,255,0.25)] bg-[#091122]/95 backdrop-blur-2xl p-5 sm:p-7 md:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.8)] flex flex-col text-[#eaf2ff] my-auto`}
      >
        {/* Top ambient glow */}
        <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 h-36 w-80 rounded-full bg-[#3fe0ff]/10 blur-3xl" />

        {/* Close Button */}
        <button
          onClick={triggerClose}
          className="absolute right-4 top-4 sm:right-5 sm:top-5 text-[#8fa2c6] hover:text-white transition cursor-pointer p-2 rounded-xl hover:bg-[#121c38] z-20"
          aria-label="Yopish"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 pb-5 border-b border-[rgba(120,180,255,0.15)] shrink-0 pr-8">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#3d95ff]/15 border border-[#3d95ff]/35 text-[#3fe0ff] shrink-0">
            <FileText className="h-6 w-6" />
          </div>
          <div className="min-w-0">
            <h3 className="text-lg sm:text-xl font-bold text-white font-display truncate">
              Ommaviy Oferta va Shartlar
            </h3>
            <span className="text-xs text-[#8fa2c6] font-sans block truncate">
              Xorazm Forex servislaridan foydalanish qoidalari va xatarlar to‘g‘risida ogohlantirish
            </span>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto pr-2 my-5 space-y-4 text-xs sm:text-sm text-[#cad8f0] leading-relaxed font-sans">
          
          {/* Section 1 */}
          <div className="rounded-2xl border border-[rgba(120,180,255,0.18)] bg-[#070e1e]/90 p-4 space-y-2">
            <div className="flex items-center gap-2 text-white font-bold text-sm">
              <span className="flex h-5 w-5 rounded-full bg-[#3d95ff]/20 text-[#3fe0ff] text-xs items-center justify-center font-mono font-bold">1</span>
              <span>Loyihaning Maqsadi</span>
            </div>
            <p className="text-[#8fa2c6]">
              Loyihaning bosh maqsadi — sohaga yangi qiziquvchilar turli noqonuniy va firibgar (scam) loyihalarda adashib yurmasliklari, tushunib-tushunmas sarmoya kiritib pullarini yo‘qotmasliklarini ta’minlashdir.
            </p>
            <p className="text-[#8fa2c6]">
              Treyding sohasiga haqiqiy qiziqishingiz bo‘lsayu, mustaqil savdo qilishni o‘rgana olmagan bo‘lsangiz, bizning servislarimiz orqali savdo jarayonlarida to‘liq shaffoflik bilan ishtirok etishingiz mumkin.
            </p>
          </div>

          {/* Section 2 */}
          <div className="rounded-2xl border border-amber-400/35 bg-amber-400/10 p-4 space-y-2">
            <div className="flex items-center gap-2 text-amber-300 font-bold text-sm">
              <ShieldAlert className="h-4 w-4 text-amber-400" />
              <span>Xatarlar va Kafolatlar Yo‘qligi (Risk Warning)</span>
            </div>
            <p className="text-amber-100">
              <strong className="text-white">Foyda kafolatlanmaydi!</strong> Moliyaviy va Forex bozorlaridagi har qanday investitsiya yuqori xatarlar (risklar) bilan bevosita bog‘liq. O‘tmishdagi ijobiy ko‘rsatkichlar kelajakda daromadni kafolatlamaydi.
            </p>
          </div>

          {/* Section 3 */}
          <div className="rounded-2xl border border-[rgba(120,180,255,0.18)] bg-[#070e1e]/90 p-4 space-y-2">
            <div className="flex items-center gap-2 text-white font-bold text-sm">
              <span className="flex h-5 w-5 rounded-full bg-[#3fe0ff]/20 text-[#3fe0ff] text-xs items-center justify-center font-mono font-bold">2</span>
              <span>To‘liq Shaffoflik va Investor Paroli</span>
            </div>
            <p className="text-[#8fa2c6]">
              Investor paroli (Investor Password) orqali barcha MT5 savdo operatsiyalarini shaxsiy kabinetingizdagi foyda va zarar tranzaksiyalari bilan bemalol real vaqtda solishtirib ko‘rishingiz mumkin. Har bir operatsiya yopiq emas, shaffof audit qilinadi.
            </p>
          </div>

          {/* Section 4 */}
          <div className="rounded-2xl border border-[rgba(120,180,255,0.18)] bg-[#070e1e]/90 p-4 space-y-2">
            <div className="flex items-center gap-2 text-white font-bold text-sm">
              <span className="flex h-5 w-5 rounded-full bg-emerald-500/20 text-emerald-400 text-xs items-center justify-center font-mono font-bold">3</span>
              <span>Umumiy G‘aznadagi Savdolar va 50/50 Taqsimot</span>
            </div>
            <p className="text-[#8fa2c6]">
              Umumiy g‘aznadagi savdolar hozir to‘liq <strong className="text-white">faol (aktiv)</strong>. Har qanday ishtirokchi mablag‘ kiritadi, pul professional savdolarga yo‘naltiriladi va to‘liq hisobot beriladi.
            </p>
            <p className="text-[#8fa2c6]">
              Pul yechilganda daromadning <strong className="text-white">50% qismi XF jamoasiga</strong>, <strong className="text-white">50% qismi esa qolgan barcha mablag‘ egalariga (investorlarga)</strong> ularning units ulushiga proporsional tarzda avtomatik taqdim etiladi.
            </p>
          </div>

          {/* Section 5 */}
          <div className="rounded-2xl border border-[rgba(120,180,255,0.18)] bg-[#070e1e]/90 p-4 space-y-2">
            <div className="flex items-center gap-2 text-white font-bold text-sm">
              <span className="flex h-5 w-5 rounded-full bg-[#8b7cff]/20 text-[#8b7cff] text-xs items-center justify-center font-mono font-bold">4</span>
              <span>Pul Yechish Tartibi</span>
            </div>
            <p className="text-[#8fa2c6]">
              Mablag‘lar va hisoblangan daromadlarni <strong className="text-white">haftaning har Juma kuni</strong> muntazam ravishda kartaga yechib olish mumkin.
            </p>
          </div>

          {/* Section 6 */}
          <div className="rounded-2xl border border-[rgba(120,180,255,0.18)] bg-[#070e1e]/90 p-4 space-y-2">
            <div className="flex items-center gap-2 text-white font-bold text-sm">
              <span className="flex h-5 w-5 rounded-full bg-slate-500/20 text-slate-400 text-xs items-center justify-center font-mono font-bold">5</span>
              <span>Kelajakdagi Servislar (Roadmap)</span>
            </div>
            <div className="grid grid-cols-2 gap-2 pt-1 font-mono">
              <div className="rounded-xl bg-[#0b162c] p-2.5 border border-[rgba(120,180,255,0.15)] text-center shadow-xs">
                <span className="text-xs font-bold text-white block">CopyTrade</span>
                <span className="text-[10px] text-amber-300 uppercase font-bold">Tez kunda (Soon)</span>
              </div>
              <div className="rounded-xl bg-[#0b162c] p-2.5 border border-[rgba(120,180,255,0.15)] text-center shadow-xs">
                <span className="text-xs font-bold text-white block">Full Robot</span>
                <span className="text-[10px] text-amber-300 uppercase font-bold">Tez kunda (Soon)</span>
              </div>
            </div>
          </div>

        </div>

        {/* Footer actions */}
        <div className="pt-4 border-t border-[rgba(120,180,255,0.15)] flex flex-wrap items-center justify-between gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              triggerClose();
              navigate('/oferta');
            }}
            className="flex items-center gap-1.5 text-xs font-mono font-bold text-amber-300 hover:text-white transition cursor-pointer"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>To‘liq sahifada o‘qish</span>
          </button>
          
          <button
            onClick={triggerClose}
            className="ld-btn !py-2 !px-6 text-xs font-bold cursor-pointer font-sans"
          >
            Tushundim
          </button>
        </div>

      </div>
    </div>
  );
};
