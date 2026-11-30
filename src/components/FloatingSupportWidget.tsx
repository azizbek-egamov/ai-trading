import React, { useState } from 'react';
import { Bot, MessageCircle, Send, X, Sparkles, UserCheck } from 'lucide-react';

export const FloatingSupportWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <aside
      aria-label="Telegram yordam va AI maslahatchi"
      className="fixed bottom-[5.2rem] md:bottom-6 right-3.5 md:right-6 z-40 flex flex-col items-end gap-2.5 font-sans"
    >
      {/* Expanded quick cards */}
      {isOpen && (
        <div className="flex flex-col gap-2 w-72 rounded-3xl border border-[rgba(255,42,68,0.3)] bg-[#0d0f15]/95 p-3.5 shadow-[0_15px_40px_rgba(0,0,0,0.9)] backdrop-blur-2xl animate-fade-in text-white mb-1">
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5 px-1">
            <div className="flex items-center gap-2">
              <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                Tezkor Bog‘lanish
              </span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-[#9ca3af] hover:text-white p-1 rounded-lg transition"
              aria-label="Yopish"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Option 1: AI bilan Gaplashish */}
          <a
            href="https://t.me/xorazmforexadminAI_bot"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between p-3 rounded-2xl border border-cyan-500/30 bg-cyan-950/20 hover:bg-cyan-950/40 hover:border-cyan-400 transition cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/30 group-hover:scale-105 transition">
                <Bot className="h-5 w-5" />
              </div>
              <div className="text-left">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-white group-hover:text-cyan-300 transition">
                    AI bilan Gaplashish
                  </span>
                  <Sparkles className="h-3 w-3 text-cyan-400" />
                </div>
                <span className="text-[10px] text-[#9ca3af] font-mono block">
                  @xorazmforexadminAI_bot
                </span>
              </div>
            </div>
            <Send className="h-4 w-4 text-cyan-400 group-hover:translate-x-0.5 transition" />
          </a>

          {/* Option 2: Jonli Admin */}
          <a
            href="https://t.me/xfprop"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between p-3 rounded-2xl border border-emerald-500/30 bg-emerald-950/20 hover:bg-emerald-950/40 hover:border-emerald-400 transition cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-md shadow-emerald-500/30 group-hover:scale-105 transition">
                <UserCheck className="h-5 w-5" />
              </div>
              <div className="text-left">
                <span className="text-xs font-bold text-white group-hover:text-emerald-300 transition block">
                  Jonli Admin
                </span>
                <span className="text-[10px] text-[#9ca3af] font-mono block">
                  @xfprop (Jonli yordam)
                </span>
              </div>
            </div>
            <Send className="h-4 w-4 text-emerald-400 group-hover:translate-x-0.5 transition" />
          </a>
        </div>
      )}

      {/* Floating Action Trigger Pill */}
      <div className="flex items-center gap-2">
        {/* Direct Desktop Pill: AI bilan Gaplashish */}
        <a
          href="https://t.me/xorazmforexadminAI_bot"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex items-center gap-2 rounded-full border border-cyan-500/40 bg-[#0d1424]/90 hover:bg-[#121c33] hover:border-cyan-400 px-4 py-2.5 text-xs font-bold text-white shadow-[0_0_20px_rgba(6,182,212,0.3)] backdrop-blur-xl transition hover:scale-105 cursor-pointer"
        >
          <Bot className="h-4 w-4 text-cyan-400" />
          <span>AI bilan Gaplashish</span>
        </a>

        {/* Direct Desktop Pill: Jonli Admin */}
        <a
          href="https://t.me/xfprop"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-[#0d1e18]/90 hover:bg-[#122b22] hover:border-emerald-400 px-4 py-2.5 text-xs font-bold text-white shadow-[0_0_20px_rgba(16,185,129,0.3)] backdrop-blur-xl transition hover:scale-105 cursor-pointer"
        >
          <MessageCircle className="h-4 w-4 text-emerald-400" />
          <span>Jonli Admin</span>
        </a>

        {/* Main Floating Trigger Button (Mobile & Desktop menu) */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={`flex h-12 w-12 sm:h-13 sm:w-13 items-center justify-center rounded-2xl shadow-[0_0_25px_rgba(255,42,68,0.4)] transition-all transform hover:scale-110 active:scale-95 cursor-pointer border ${
            isOpen
              ? 'bg-[#141722] border-white/20 text-white'
              : 'bg-gradient-to-tr from-[#ff2a44] via-[#ff475f] to-[#d60029] border-[#ff2a44] text-white animate-bounce-subtle'
          }`}
          aria-label="Telegram yordam va AI maslahatchi"
          title="AI bilan gaplashish yoki Jonli admin"
        >
          {isOpen ? <X className="h-5 w-5" /> : <MessageCircle className="h-6 w-6" />}
        </button>
      </div>
    </aside>
  );
};
