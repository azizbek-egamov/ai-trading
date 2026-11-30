import React from 'react';
import {
  TrendingUp,
  Target,
  Zap,
  ArrowUpRight,
  ArrowDownRight,
  ShieldCheck
} from 'lucide-react';

export const RealResultsSection: React.FC = () => {
  return (
    <section id="statistika" className="relative py-12 sm:py-16 bg-[#06070a] text-white">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-10">
        
        {/* Main Glass Card matching Mockup */}
        <div className="rounded-3xl border border-[rgba(255,42,68,0.25)] bg-[#0d0f15]/90 backdrop-blur-xl p-6 sm:p-8 shadow-2xl">
          
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Heading + Big Profit + Green Growth Area Chart */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <h3 className="text-xl sm:text-2xl font-black font-['Unbounded',sans-serif] text-white">
                    Real natijalar
                  </h3>
                  <span className="rounded-full bg-white/5 border border-white/10 px-3 py-1 text-xs font-mono text-[#9ca3af] flex items-center gap-1.5">
                    <Zap className="h-3 w-3 text-[#ff2a44]" />
                    So'nggi 3 oy
                  </span>
                </div>
              </div>

              <div>
                <span className="text-3xl sm:text-5xl font-black font-['Unbounded',sans-serif] text-emerald-400 drop-shadow-[0_0_20px_rgba(16,185,129,0.35)] block">
                  +48.75%
                </span>
                <span className="text-xs sm:text-sm text-[#9ca3af] font-sans mt-0.5 block">
                  Umumiy daromad
                </span>
              </div>

              {/* Glowing Green Area Chart SVG */}
              <div className="relative w-full h-44 sm:h-52 pt-2">
                <svg className="w-full h-full overflow-visible" viewBox="0 0 600 160" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="realProfitGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10b981" stopOpacity="0.45" />
                      <stop offset="60%" stopColor="#10b981" stopOpacity="0.1" />
                      <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                    </linearGradient>
                    <filter id="greenGlow" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="4" result="blur" />
                      <feComposite in="SourceGraphic" in2="blur" operator="over" />
                    </filter>
                  </defs>

                  {/* Horizontal Grid Lines */}
                  <line x1="0" y1="30" x2="600" y2="30" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 4" />
                  <line x1="0" y1="70" x2="600" y2="70" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 4" />
                  <line x1="0" y1="110" x2="600" y2="110" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 4" />
                  <line x1="0" y1="150" x2="600" y2="150" stroke="rgba(255,255,255,0.1)" />

                  {/* Area fill */}
                  <path
                    d="M 0,140 Q 90,130 160,110 T 320,80 T 450,45 T 600,15 L 600,150 L 0,150 Z"
                    fill="url(#realProfitGrad)"
                  />

                  {/* Line curve with glow */}
                  <path
                    d="M 0,140 Q 90,130 160,110 T 320,80 T 450,45 T 600,15"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="3.5"
                    filter="url(#greenGlow)"
                  />

                  {/* End node pulse */}
                  <circle cx="600" cy="15" r="5" fill="#10b981" />
                  <circle cx="600" cy="15" r="9" fill="#10b981" opacity="0.3" className="animate-ping" />
                </svg>

                {/* X-Axis labels */}
                <div className="flex justify-between text-[11px] font-mono text-[#9ca3af] pt-2 px-1">
                  <span>Sentabr</span>
                  <span>Oktabr</span>
                  <span>Noyabr</span>
                </div>
              </div>
            </div>

            {/* Right Column: 4 Key Trading Metrics matching Mockup */}
            <div className="lg:col-span-4 grid grid-cols-2 gap-3 sm:gap-4">
              
              {/* Metric 1: Win Rate */}
              <div className="rounded-2xl border border-white/10 bg-[#12141c]/90 p-4 shadow-inner">
                <div className="flex items-center gap-2 mb-2 text-[#9ca3af]">
                  <Target className="h-4 w-4 text-[#ff2a44]" />
                  <span className="text-xs font-sans">Win Rate</span>
                </div>
                <span className="text-2xl font-black font-['Unbounded',sans-serif] text-emerald-400 block">
                  78.4%
                </span>
              </div>

              {/* Metric 2: Umumiy savdo */}
              <div className="rounded-2xl border border-white/10 bg-[#12141c]/90 p-4 shadow-inner">
                <div className="flex items-center gap-2 mb-2 text-[#9ca3af]">
                  <Zap className="h-4 w-4 text-[#ff2a44]" />
                  <span className="text-xs font-sans">Umumiy savdo</span>
                </div>
                <span className="text-2xl font-black font-['Unbounded',sans-serif] text-white block">
                  146
                </span>
              </div>

              {/* Metric 3: Foydali savdo */}
              <div className="rounded-2xl border border-white/10 bg-[#12141c]/90 p-4 shadow-inner">
                <div className="flex items-center gap-2 mb-2 text-[#9ca3af]">
                  <ArrowUpRight className="h-4 w-4 text-emerald-400" />
                  <span className="text-xs font-sans">Foydali savdo</span>
                </div>
                <span className="text-2xl font-black font-['Unbounded',sans-serif] text-emerald-400 block">
                  114
                </span>
              </div>

              {/* Metric 4: Zararli savdo */}
              <div className="rounded-2xl border border-white/10 bg-[#12141c]/90 p-4 shadow-inner">
                <div className="flex items-center gap-2 mb-2 text-[#9ca3af]">
                  <ArrowDownRight className="h-4 w-4 text-rose-400" />
                  <span className="text-xs font-sans">Zararli savdo</span>
                </div>
                <span className="text-2xl font-black font-['Unbounded',sans-serif] text-rose-400 block">
                  32
                </span>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
