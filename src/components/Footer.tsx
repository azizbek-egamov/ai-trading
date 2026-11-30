import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Phone, Send, MapPin, Globe, FileText } from 'lucide-react';

interface FooterProps {
  onOpenOferta?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenOferta }) => {
  const navigate = useNavigate();
  return (
    <footer className="border-t border-[rgba(255,42,68,0.2)] bg-[#050608] pt-14 pb-12 text-[#9ca3af]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid gap-10 md:grid-cols-12">
          
          {/* Col 1 */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div>
                <span className="text-xl font-['Unbounded',sans-serif] font-black tracking-tight text-white block">
                  XF <span className="text-[#ff2a44] drop-shadow-[0_0_12px_rgba(255,42,68,0.5)]">AI</span>
                </span>
                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#9ca3af]">
                  by XORAZM FOREX
                </span>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-[#9ca3af] max-w-sm font-sans">
              Forex savdolarini sun'iy intellekt bilan soddalashtiring va avtomatlashtiring. Kunlik signallar, video darsliklar va shaffof kapital boshqaruvi.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href="https://t.me/xorazmforexadminAI_bot"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-cyan-500/30 bg-cyan-950/20 text-cyan-300 hover:text-white hover:border-cyan-400 transition text-xs font-mono font-bold shadow-sm"
                title="AI Bot"
              >
                <Send className="h-3.5 w-3.5" />
                <span>AI Bot (@xorazmforexadminAI_bot)</span>
              </a>
              <a
                href="https://t.me/xfprop"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-emerald-500/30 bg-emerald-950/20 text-emerald-300 hover:text-white hover:border-emerald-400 transition text-xs font-mono font-bold shadow-sm"
                title="Jonli Admin"
              >
                <Globe className="h-3.5 w-3.5" />
                <span>Jonli Admin (@xfprop)</span>
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-white block">
              Platforma & Sahifalar
            </span>
            <ul className="space-y-2 text-xs font-semibold">
              <li>
                <a href="#tracks" className="hover:text-[#ff596f] transition">
                  Yo'nalishlar (Treyder & Investor)
                </a>
              </li>
              <li>
                <a href="/leaderboard" className="hover:text-white transition">
                  Top Investorlar Leaderboard
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition">
                  Ko'p beriladigan savollar (FAQ)
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/oferta')}
                  className="flex items-center gap-1.5 text-[#ff596f] hover:text-[#ff4158] transition underline font-bold cursor-pointer"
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
                <Phone className="h-4 w-4 text-[#ff2a44] shrink-0" />
                <span>Ofis: <a href="tel:+998975600600" className="font-bold text-white hover:text-[#ff596f]">+998 97 560 06 00</a></span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#ff596f] shrink-0" />
                <span>Menedjer: <a href="tel:+998874600600" className="font-bold text-white hover:text-[#ff596f]">+998 87 460 06 00</a></span>
              </div>
              <div className="flex items-center gap-2 text-[#9ca3af]">
                <MapPin className="h-4 w-4 text-[#6b7280] shrink-0" />
                <span>Urganch shahri, Xorazm viloyati</span>
              </div>
            </div>
          </div>

        </div>

        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#6b7280] font-mono gap-3">
          <span>© 2026 XF AI by XORAZM FOREX. Barcha huquqlar himoyalangan.</span>
          <span>Versiya: 2.5 (Cyber AI Edition)</span>
        </div>
      </div>
    </footer>
  );
};
