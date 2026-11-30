import React, { useState, useEffect } from 'react';

const STATUS_MESSAGES = [
  "XF AI PROTOKOLI ISHGA TUSHIRILMOQDA...",
  "XAVFSIZ SERVER BILAN ALOQA O‘RNATILMOQDA...",
  "ALGO SAVDO ENGINE VA SIGNALLAR SINXRONLASHMOQDA...",
  "TIZIM TO‘LIQ XAVFSIZ VA FOYDALANISHGA TAYYOR"
];

interface LoadingScreenProps {
  onLoaded?: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onLoaded }) => {
  const [progress, setProgress] = useState(0);
  const [statusIndex, setStatusIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        const next = prev + Math.floor(Math.random() * 9) + 7;
        return next > 100 ? 100 : next;
      });
    }, 45);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress < 30) setStatusIndex(0);
    else if (progress < 65) setStatusIndex(1);
    else if (progress < 90) setStatusIndex(2);
    else setStatusIndex(3);

    if (progress === 100) {
      const fadeTimer = setTimeout(() => {
        setIsFading(true);
        if (onLoaded) onLoaded();
      }, 200);
      const doneTimer = setTimeout(() => setIsDone(true), 750);
      return () => {
        clearTimeout(fadeTimer);
        clearTimeout(doneTimer);
      };
    }
  }, [progress, onLoaded]);

  if (isDone) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-between bg-[#06070a] p-8 sm:p-12 transition-all duration-700 ease-out select-none ${
        isFading ? 'opacity-0 scale-[1.02] pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Background cyber radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(255,42,68,0.18),transparent)] pointer-events-none" />

      {/* Top Status Badge */}
      <div className="w-full max-w-6xl flex items-center justify-between z-10">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#ff2a44] animate-pulse shadow-sm shadow-[#ff2a44]" />
          <span className="text-[10px] font-mono font-bold uppercase tracking-[0.25em] text-[#9ca3af]">
            XF AI GATEWAY v3.0
          </span>
        </div>
        <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-[#6b7280] uppercase">
          ALGO ENGINE ONLINE 24/7
        </span>
      </div>

      {/* Center Brand */}
      <div className="flex flex-col items-center justify-center max-w-md w-full z-10 text-center">
        
        {/* Brand Title */}
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white font-['Unbounded',sans-serif]">
          XF <span className="text-[#ff2a44] drop-shadow-[0_0_20px_rgba(255,42,68,0.6)]">AI</span>
        </h1>
        <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.28em] text-[#9ca3af] font-mono">
          by XORAZM FOREX
        </p>

        {/* Precision Progress Bar */}
        <div className="mt-8 w-full">
          <div className="flex justify-between items-center text-xs font-mono font-bold text-[#9ca3af] mb-2">
            <span className="text-[10px] text-[#ff596f] animate-pulse">
              {STATUS_MESSAGES[statusIndex]}
            </span>
            <span className="text-sm font-black text-white font-mono">{progress}%</span>
          </div>

          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10 p-0.5 border border-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#ff2a44] to-[#ff475f] shadow-[0_0_15px_rgba(255,42,68,0.7)] transition-all duration-100 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

      </div>

      {/* Bottom Status */}
      <div className="z-10 text-[10px] font-mono text-[#6b7280] uppercase tracking-widest">
        XORAZM FOREX • 2026 CYBER EDITION
      </div>
    </div>
  );
};
