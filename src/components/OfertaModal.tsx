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
      <div ref={modalRef} className={`${cardClasses} relative w-full max-w-2xl max-h-[88vh] rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xl flex flex-col`}>
        
        {/* Close Button */}
        <button
          onClick={triggerClose}
          className="absolute right-5 top-5 text-slate-400 hover:text-slate-700 transition cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 pb-5 border-b border-slate-200 shrink-0">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700">
            <FileText className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-900">
              Ommaviy Oferta va Shartlar
            </h3>
            <span className="text-xs text-slate-500">
              Xorazm Forex servislaridan foydalanish qoidalari va xatarlar to‘g‘risida ogohlantirish
            </span>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto pr-2 my-5 space-y-5 text-xs sm:text-sm text-slate-700 leading-relaxed">
          
          {/* Section 1 */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2">
            <div className="flex items-center gap-2 text-slate-900 font-black text-sm">
              <span className="flex h-5 w-5 rounded-full bg-emerald-100 text-emerald-700 text-xs items-center justify-center font-bold">1</span>
              <span>Loyihaning Maqsadi</span>
            </div>
            <p className="text-slate-600">
              Loyihaning bosh maqsadi — sohaga yangi qiziquvchilar turli noqonuniy va firibgar (scam) loyihalarda adashib yurmasliklari, tushunib-tushunmas sarmoya kiritib pullarini yo‘qotmasliklarini ta’minlashdir.
            </p>
            <p className="text-slate-600">
              Treyding sohasiga haqiqiy qiziqishingiz bo‘lsayu, mustaqil savdo qilishni o‘rgana olmagan bo‘lsangiz, bizning servislarimiz orqali savdo jarayonlarida to‘liq shaffoflik bilan ishtirok etishingiz mumkin.
            </p>
          </div>

          {/* Section 2 */}
          <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4 space-y-2">
            <div className="flex items-center gap-2 text-amber-800 font-black text-sm">
              <ShieldAlert className="h-4 w-4 text-amber-600" />
              <span>Xatarlar va Kafolatlar Yo‘qligi (Risk Warning)</span>
            </div>
            <p className="text-slate-800">
              <strong>Foyda kafolatlanmaydi!</strong> Moliyaviy va Forex bozorlaridagi har qanday investitsiya yuqori xatarlar (risklar) bilan bevosita bog‘liq. O‘tmishdagi ijobiy ko‘rsatkichlar kelajakda daromadni kafolatlamaydi.
            </p>
          </div>

          {/* Section 3 */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2">
            <div className="flex items-center gap-2 text-slate-900 font-black text-sm">
              <span className="flex h-5 w-5 rounded-full bg-cyan-100 text-cyan-800 text-xs items-center justify-center font-bold">2</span>
              <span>To‘liq Shaffoflik va Investor Paroli</span>
            </div>
            <p className="text-slate-600">
              Investor paroli (Investor Password) orqali barcha MT5 savdo operatsiyalarini shaxsiy kabinetingizdagi foyda va zarar tranzaksiyalari bilan bemalol real vaqtda solishtirib ko‘rishingiz mumkin. Har bir operatsiya yopiq emas, shaffof audit qilinadi.
            </p>
          </div>

          {/* Section 4 */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2">
            <div className="flex items-center gap-2 text-slate-900 font-black text-sm">
              <span className="flex h-5 w-5 rounded-full bg-emerald-100 text-emerald-700 text-xs items-center justify-center font-bold">3</span>
              <span>Umumiy G‘aznadagi Savdolar va 50/50 Taqsimot</span>
            </div>
            <p className="text-slate-600">
              Umumiy g‘aznadagi savdolar hozir to‘liq <strong>faol (aktiv)</strong>. Har qanday ishtirokchi mablag‘ kiritadi, pul professional savdolarga yo‘naltiriladi va to‘liq hisobot beriladi.
            </p>
            <p className="text-slate-600">
              Pul yechilganda daromadning <strong>50% qismi XF jamoasiga</strong>, <strong>50% qismi esa qolgan barcha mablag‘ egalariga (investorlarga)</strong> ularning units ulushiga proporsional tarzda avtomatik taqdim etiladi.
            </p>
          </div>

          {/* Section 5 */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2">
            <div className="flex items-center gap-2 text-slate-900 font-black text-sm">
              <span className="flex h-5 w-5 rounded-full bg-purple-100 text-purple-700 text-xs items-center justify-center font-bold">4</span>
              <span>Pul Yechish Tartibi</span>
            </div>
            <p className="text-slate-600">
              Mablag‘lar va hisoblangan daromadlarni <strong>haftaning har Juma kuni</strong> muntazam ravishda kartaga yechib olish mumkin.
            </p>
          </div>

          {/* Section 6 */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2">
            <div className="flex items-center gap-2 text-slate-900 font-black text-sm">
              <span className="flex h-5 w-5 rounded-full bg-slate-200 text-slate-700 text-xs items-center justify-center font-bold">5</span>
              <span>Kelajakdagi Servislar (Roadmap)</span>
            </div>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div className="rounded-xl bg-white p-2.5 border border-slate-200 text-center shadow-xs">
                <span className="text-xs font-bold text-slate-900 block">CopyTrade</span>
                <span className="text-[10px] text-amber-700 uppercase font-black">Tez kunda (Soon)</span>
              </div>
              <div className="rounded-xl bg-white p-2.5 border border-slate-200 text-center shadow-xs">
                <span className="text-xs font-bold text-slate-900 block">Full Robot</span>
                <span className="text-[10px] text-amber-700 uppercase font-black">Tez kunda (Soon)</span>
              </div>
            </div>
          </div>

        </div>

        {/* Footer actions */}
        <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              triggerClose();
              navigate('/oferta');
            }}
            className="flex items-center gap-1.5 text-xs font-bold text-amber-700 hover:text-amber-800 transition cursor-pointer"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>To‘liq sahifada o‘qish</span>
          </button>
          
          <button
            onClick={triggerClose}
            className="rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 px-6 py-2.5 text-xs font-black text-white shadow-md transition cursor-pointer"
          >
            Tushundim
          </button>
        </div>

      </div>
    </div>
  );
};
