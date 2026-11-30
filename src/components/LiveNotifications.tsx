import React, { useState, useEffect, useRef } from 'react';
import { useWebSocket } from '../context/WebSocketContext';
import { Award, TrendingUp, CheckCircle, Zap, ArrowDownCircle, Users, X } from 'lucide-react';

export const LiveNotifications: React.FC = () => {
  const { activityList } = useWebSocket();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [isDismissed, setIsDismissed] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const isPausedRef = useRef(false);
  isPausedRef.current = isPaused;

  useEffect(() => {
    if (!activityList || activityList.length === 0 || isDismissed) return;

    const interval = setInterval(() => {
      if (isPausedRef.current) return;
      setIsVisible(false);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % activityList.length);
        setIsVisible(true);
      }, 350);
    }, 5500);

    return () => clearInterval(interval);
  }, [activityList.length, isDismissed]);

  if (!activityList || activityList.length === 0 || isDismissed) return null;

  const current = activityList[currentIndex];

  const getIcon = (type: string) => {
    switch (type) {
      case 'PROFIT':
        return <TrendingUp className="h-4.5 w-4.5 text-emerald-400" />;
      case 'DEPOSIT':
        return <ArrowDownCircle className="h-4.5 w-4.5 text-[#ff2a44]" />;
      case 'WITHDRAW':
        return <CheckCircle className="h-4.5 w-4.5 text-amber-400" />;
      case 'PASSED':
      case 'ACADEMY':
        return <Award className="h-4.5 w-4.5 text-yellow-400" />;
      case 'REFERRAL':
        return <Users className="h-4.5 w-4.5 text-[#ff596f]" />;
      case 'SIGNAL':
      default:
        return <Zap className="h-4.5 w-4.5 text-[#ff2a44]" />;
    }
  };

  return (
    <aside
      aria-label="Jonli faollik bildirishnomasi"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className={`fixed bottom-[4.75rem] left-3.5 right-3.5 md:bottom-5 md:left-5 md:right-auto z-30 max-w-[calc(100vw-1.75rem)] md:max-w-sm transition-all duration-300 ease-out select-none ${
        isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-3 scale-95 pointer-events-none'
      }`}
    >
      <div className="relative flex items-center gap-3 rounded-2xl border border-[rgba(255,42,68,0.25)] bg-[#090b10]/95 p-3 sm:p-3.5 shadow-[0_15px_35px_rgba(0,0,0,0.85)] backdrop-blur-2xl text-white group">
        {/* Subtle ambient red glow */}
        <div className="absolute -top-1 -left-1 h-5 w-5 rounded-full bg-[#ff2a44]/20 blur-md pointer-events-none" />

        {/* Icon box */}
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#141722] border border-[#ff2a44]/30 shadow-inner">
          {getIcon(current.type)}
        </div>

        {/* Text content */}
        <div className="min-w-0 flex-1 pr-1">
          <div className="flex items-center gap-1.5">
            <span className="font-bold text-xs text-white truncate font-['Unbounded',sans-serif]">
              {current.name}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 font-mono">
              Jonli faollik
            </span>
          </div>
          <p className="text-xs text-[#9ca3af] leading-snug mt-0.5 font-sans truncate">
            {current.action}
          </p>
        </div>

        {/* Dismiss button */}
        <button
          onClick={() => setIsDismissed(true)}
          className="opacity-60 hover:opacity-100 text-[#9ca3af] hover:text-white p-1 rounded-lg hover:bg-white/10 transition cursor-pointer shrink-0"
          title="Yopish"
          aria-label="Bildirishnomani yopish"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </aside>
  );
};
