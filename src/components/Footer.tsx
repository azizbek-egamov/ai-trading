import React from 'react';
import { useNavigate } from 'react-router-dom';
import { TrendingUp, Phone, Send, MapPin, Globe, FileText } from 'lucide-react';

interface FooterProps {
  onOpenOferta?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenOferta }) => {
  const navigate = useNavigate();
  return (
    <footer className="border-t border-[rgba(120,180,255,0.14)] bg-[#040812] pt-16 pb-12 text-[#8fa2c6]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid gap-10 md:grid-cols-12">
          
          {/* Col 1 */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/images/logo-white.png"
                alt="Xorazm Forex Logo"
                className="h-10 w-10 object-contain drop-shadow-[0_0_12px_rgba(63,224,255,0.35)]"
              />
              <div>
                <span className="text-lg font-display font-black tracking-tight text-white block">
                  XORAZM <span className="ld-pri">FOREX</span>
                </span>
                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#3fe0ff]">
                  Trading Academy & Invest
                </span>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-[#8fa2c6] max-w-sm font-sans">
              O‘zbekistondagi professional treyding akademiyasi, XF Master Account orqali passiv investitsiya va 100 000 so‘mlik saralash imtihoni ekotizimi.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://t.me/xorazmforex"
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[rgba(120,180,255,0.2)] bg-[#08101f] text-[#3fe0ff] hover:text-white hover:border-[#3fe0ff]/50 transition shadow-sm"
                title="Telegram"
              >
                <Send className="h-4 w-4" />
              </a>
              <a
                href="https://t.me/xfprop"
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[rgba(120,180,255,0.2)] bg-[#08101f] text-amber-400 hover:text-white hover:border-amber-400/50 transition shadow-sm"
                title="Menedjer"
              >
                <Globe className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-white block">
              Platforma & Hujjatlar
            </span>
            <ul className="space-y-2 text-xs font-semibold">
              <li><a href="/traders" className="hover:text-[#3fe0ff] transition">Treyderlar & Taqsimot</a></li>
              <li><a href="/rounds" className="hover:text-[#8b7cff] transition">Yig‘imlar Tarixi</a></li>
              <li><a href="/prop" className="hover:text-amber-400 transition">100k Imtihon</a></li>
              <li><a href="/leaderboard" className="hover:text-white transition">Leaderboard & XP</a></li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/oferta')}
                  className="flex items-center gap-1.5 text-amber-400 hover:text-amber-300 transition underline font-bold cursor-pointer"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>Ommaviy oferta (Shartlar)</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Contacts */}
          <div className="md:col-span-4 space-y-3">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-white block">
              Aloqa & Markaz
            </span>
            <div className="space-y-2.5 text-xs font-mono">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#3fe0ff] shrink-0" />
                <span>Ofis: <a href="tel:+998975600600" className="font-bold text-white hover:text-[#3fe0ff]">+998 97 560 06 00</a></span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-amber-400 shrink-0" />
                <span>Menedjer: <a href="tel:+998874600600" className="font-bold text-white hover:text-amber-400">+998 87 460 06 00</a></span>
              </div>
              <div className="flex items-center gap-2 text-[#8fa2c6]">
                <MapPin className="h-4 w-4 text-[#5e6f92] shrink-0" />
                <span>Urganch shahri, Xorazm viloyati</span>
              </div>
            </div>
          </div>

        </div>

        {/* Risk Disclaimer based on oferta.txt */}
        <div className="rounded-2xl border border-[rgba(120,180,255,0.16)] bg-[#08101f]/80 p-4 text-[11px] leading-relaxed text-[#8fa2c6] space-y-1 font-sans">
          <strong className="text-white block font-mono text-xs">Xatar haqida ogohlantirish (Risk Warning):</strong>
          <p>Foyda kafolatlanmaydi! Moliyaviy va Forex bozorlarida savdo qilish yuqori risklar bilan bog‘liq. Investor paroli orqali savdolarni shaxsiy kabinetingizdagi foyda va zarar tranzaksiyalari bilan bemalol solishtirib ko‘rishingiz mumkin. Haftaning har juma kuni daromad yechib olish mumkin.</p>
        </div>

        {/* Copyright */}
        <div className="border-t border-[rgba(120,180,255,0.14)] pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#5e6f92] gap-2 font-mono">
          <span>© 2026 XORAZM FOREX — XF CopyTrade & Imtihon Platformasi. Barcha huquqlar himoyalangan.</span>
          <button
            onClick={onOpenOferta}
            className="hover:text-[#3fe0ff] transition underline cursor-pointer"
          >
            Ommaviy oferta va qoidalar
          </button>
        </div>
      </div>
    </footer>
  );
};
