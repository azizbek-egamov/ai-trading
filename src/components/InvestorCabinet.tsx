import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { DepositRequest, WithdrawalRequest, TransactionLedgerItem, InvestmentPool } from '../types';
import {
  Wallet,
  TrendingUp,
  Coins,
  ArrowUpRight,
  ArrowDownLeft,
  Copy,
  Check,
  Zap,
  Users,
  Clock,
  CheckCircle2,
  AlertCircle,
  Radio,
  BookOpen,
  Award,
  Settings,
  Bell,
  Home,
  Layers,
  ChevronRight,
  Lock,
  PlayCircle
} from 'lucide-react';

interface InvestorCabinetProps {
  pools: InvestmentPool[];
  onOpenDeposit: () => void;
  onOpenWithdraw: () => void;
  onOpenProp: () => void;
  onOpenAllocate: (pool?: InvestmentPool) => void;
  onRefreshMarket: () => void;
}

export const InvestorCabinet: React.FC<InvestorCabinetProps> = ({
  pools,
  onOpenDeposit,
  onOpenWithdraw,
  onOpenProp,
  onOpenAllocate,
  onRefreshMarket,
}) => {
  const { user, refreshProfile } = useAuth();
  const [activeTab, setActiveTab] = useState<
    'home' | 'balance' | 'invest' | 'signals' | 'academy' | 'referral' | 'leaderboard' | 'history' | 'settings'
  >('home');

  const [timeFilter, setTimeFilter] = useState<'kun' | 'hafta' | 'oy' | 'jami'>('hafta');
  const [signalPair, setSignalPair] = useState<string>('Barchasi');
  const [courseCategory, setCourseCategory] = useState<string>('Barchasi');
  const [leaderboardTab, setLeaderboardTab] = useState<'capital' | 'profit'>('capital');

  const [deposits, setDeposits] = useState<DepositRequest[]>([]);
  const [withdrawals, setWithdrawals] = useState<WithdrawalRequest[]>([]);
  const [ledger, setLedger] = useState<TransactionLedgerItem[]>([]);
  const [leaderboardData, setLeaderboardData] = useState<{ by_capital: any[]; by_profit?: any[] }>({ by_capital: [], by_profit: [] });
  const [copiedRef, setCopiedRef] = useState(false);

  const loadData = () => {
    refreshProfile();
    api.get('/billing/deposit/my/').then((res) => setDeposits(res.data)).catch(console.error);
    api.get('/billing/withdraw/my/').then((res) => setWithdrawals(res.data)).catch(console.error);
    api.get('/billing/ledger/my/').then((res) => setLedger(res.data)).catch(console.error);
    api.get('/users/leaderboard/').then((res) => setLeaderboardData(res.data || { by_capital: [] })).catch(console.error);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCopyReferral = () => {
    if (user?.referral_code) {
      const link = `${window.location.origin}/?ref=${user.referral_code}`;
      navigator.clipboard.writeText(link);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 2000);
    }
  };

  const getInitials = (name?: string) => {
    if (!name) return 'XF';
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return name.slice(0, 2).toUpperCase();
  };

  const userInvested = parseFloat(user?.current_value_usd || '0') || 0;
  const userWallet = parseFloat(user?.wallet_balance_usd || '0') || 0;
  const userBalance = userInvested + userWallet;

  const totalDeposited = parseFloat(user?.total_deposited_usd || '0') || 0;
  const totalProfit = parseFloat(user?.total_profit_earned_usd || '0') || 0;

  // Backend'dagi SessionDistribution dan olingan haqiqiy bugungi va haftalik daromad
  const todayProfit = parseFloat(user?.today_profit_usd || '0') || 0;
  const weeklyProfit = parseFloat(user?.weekly_profit_usd || '0') || 0;
  const roiPercent = totalDeposited > 0 ? ((totalProfit / totalDeposited) * 100) : 0;

  // Mock Signals data matching mockup
  const signalsList = [
    { id: 1, pair: 'XAUUSD', type: 'BUY', tp: '4062.00', sl: '4048.00', pips: '+145 pips', time: 'Bugun, 11:24', status: 'ACTIVE' },
    { id: 2, pair: 'XAUUSD', type: 'SELL', tp: '4056.00', sl: '4062.00', pips: '+138 pips', time: 'Bugun, 09:15', status: 'WIN' },
    { id: 3, pair: 'XAUUSD', type: 'BUY', tp: '4021.00', sl: '4004.00', pips: '+160 pips', time: 'Kecha, 17:40', status: 'WIN' },
    { id: 4, pair: 'EURUSD', type: 'BUY', tp: '1.0890', sl: '1.0820', pips: '+70 pips', time: 'Kecha, 14:10', status: 'WIN' },
    { id: 5, pair: 'GBPUSD', type: 'SELL', tp: '1.2940', sl: '1.3010', pips: '+85 pips', time: '28-Noyabr', status: 'WIN' },
  ];

  const filteredSignals = signalPair === 'Barchasi'
    ? signalsList
    : signalsList.filter(s => s.pair === signalPair);

  // Mock Academy Lessons data matching mockup
  const lessonsList = [
    { id: 1, title: 'Treyding asoslari', desc: '1-dars: Bozor qanday ishlaydi?', duration: '12:34', category: 'Asoslar' },
    { id: 2, title: 'Texnik tahlil. Asosiy tushunchalar', desc: '2-dars: Trend, zona va shamlar', duration: '18:20', category: 'Asoslar' },
    { id: 3, title: "XAUUSD bo'yicha strategiya", desc: '3-dars: Amaliy savdo misollari', duration: '21:17', category: 'Strategiyalar' },
    { id: 4, title: 'Risk menejment qoidalari', desc: '4-dars: Kapitalni saqlash sirlari', duration: '15:45', category: 'Risk' },
    { id: 5, title: 'Treyding psixologiyasi', desc: '5-dars: Hissiyotlarni jilovlash', duration: '19:10', category: 'Psixologiya' },
  ];

  const filteredLessons = courseCategory === 'Barchasi'
    ? lessonsList
    : lessonsList.filter(l => l.category === courseCategory);

  // Haqiqiy bazadagi Leaderboard ro'yxati
  const rawLeaderboard = leaderboardTab === 'capital'
    ? (leaderboardData.by_capital || [])
    : (leaderboardData.by_profit && leaderboardData.by_profit.length > 0 ? leaderboardData.by_profit : (leaderboardData.by_capital || []));

  const leaderboardRows = rawLeaderboard.map((u: any) => {
    const dep = parseFloat(u.total_deposited_usd || u.current_value_usd || '0');
    const prof = parseFloat(u.total_profit_earned_usd || '0');
    const roi = parseFloat(u.roi_percent || '0');
    return {
      id: u.id,
      name: u.full_name,
      deposit: `$${dep.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      profit: `${prof >= 0 ? '+' : '-'}$${Math.abs(prof).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      roi: `${roi >= 0 ? '+' : ''}${roi.toFixed(2)}%`,
    };
  });

  return (
    <div className="min-h-screen bg-[#06070a] text-white py-6 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        
        {/* Top Header matching Mockup */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black font-['Unbounded',sans-serif] text-white flex items-center gap-2">
              Shaxsiy kabinet
            </h1>
            <p className="text-xs sm:text-sm text-[#9ca3af] font-sans mt-0.5">
              Xush kelibsiz, <strong className="text-white">{user?.full_name || 'Foydalanuvchi'}</strong> 👑
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              className="relative p-2.5 rounded-xl border border-white/10 bg-[#0d0f15] hover:border-[#ff2a44]/50 transition text-[#9ca3af] hover:text-white"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-[#ff2a44] animate-pulse" />
            </button>

            <div className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-[#0d0f15] p-1.5 pr-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#ff2a44] to-[#99001a] font-black text-xs text-white">
                {getInitials(user?.full_name)}
              </div>
              <div className="text-left font-mono">
                <span className="block text-xs font-bold text-white truncate max-w-[120px]">
                  {user?.full_name || 'Foydalanuvchi'}
                </span>
                <span className="block text-[10px] text-[#9ca3af]">
                  ID: XF{user?.id ? String(user.id).padStart(4, '0') : '0001'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Top KPI Cards matching Mockup */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          
          {/* Card 1: Balans */}
          <div className="rounded-2xl border border-[rgba(255,42,68,0.35)] bg-gradient-to-br from-[#1c0d12] to-[#0d0f15] p-4 sm:p-5 shadow-lg relative overflow-hidden">
            <div className="flex items-center justify-between text-[#9ca3af] mb-2">
              <span className="text-xs font-sans">Balans</span>
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#ff2a44]/20 text-[#ff2a44]">
                <Wallet className="h-4 w-4" />
              </div>
            </div>
            <span className="text-xl sm:text-2xl font-black font-['Unbounded',sans-serif] text-white block">
              ${userBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>

          {/* Card 2: Bugungi daromad */}
          <div className="rounded-2xl border border-white/10 bg-[#0d0f15] p-4 sm:p-5 shadow-lg">
            <div className="flex items-center justify-between text-[#9ca3af] mb-2">
              <span className="text-xs font-sans">Bugungi daromad</span>
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                <TrendingUp className="h-4 w-4" />
              </div>
            </div>
            <span className="text-xl sm:text-2xl font-black font-['Unbounded',sans-serif] text-emerald-400 block">
              {todayProfit > 0 ? `+$${todayProfit.toFixed(2)}` : '$0.00'}
            </span>
          </div>

          {/* Card 3: Haftalik daromad */}
          <div className="rounded-2xl border border-white/10 bg-[#0d0f15] p-4 sm:p-5 shadow-lg">
            <div className="flex items-center justify-between text-[#9ca3af] mb-2">
              <span className="text-xs font-sans">Haftalik daromad</span>
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                <Coins className="h-4 w-4" />
              </div>
            </div>
            <span className="text-xl sm:text-2xl font-black font-['Unbounded',sans-serif] text-emerald-400 block">
              {weeklyProfit > 0 ? `+$${weeklyProfit.toFixed(2)}` : '$0.00'}
            </span>
          </div>

          {/* Card 4: Umumiy daromad */}
          <div className="rounded-2xl border border-white/10 bg-[#0d0f15] p-4 sm:p-5 shadow-lg">
            <div className="flex items-center justify-between text-[#9ca3af] mb-2">
              <span className="text-xs font-sans">Umumiy daromad</span>
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                <ArrowUpRight className="h-4 w-4" />
              </div>
            </div>
            <span className="text-xl sm:text-2xl font-black font-['Unbounded',sans-serif] text-emerald-400 block">
              {totalProfit > 0 ? `+$${totalProfit.toFixed(2)}` : '$0.00'}
            </span>
          </div>

        </div>

        {/* Cabinet 2-Column Grid: Left Sidebar + Right Content Area */}
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Sidebar Menu */}
          <div className="lg:col-span-3 space-y-4">
            <div className="rounded-2xl border border-white/10 bg-[#0d0f15] p-2 space-y-1">
              
              <button
                type="button"
                onClick={() => setActiveTab('home')}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer ${
                  activeTab === 'home'
                    ? 'bg-[#ff2a44]/15 text-white border-l-4 border-[#ff2a44] font-bold'
                    : 'text-[#9ca3af] hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                <Home className="h-4 w-4 text-[#ff2a44]" />
                <span>Bosh sahifa</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('balance')}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer ${
                  activeTab === 'balance'
                    ? 'bg-[#ff2a44]/15 text-white border-l-4 border-[#ff2a44] font-bold'
                    : 'text-[#9ca3af] hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                <Wallet className="h-4 w-4 text-emerald-400" />
                <span>Balans</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('invest')}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer ${
                  activeTab === 'invest'
                    ? 'bg-[#ff2a44]/15 text-white border-l-4 border-[#ff2a44] font-bold'
                    : 'text-[#9ca3af] hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                <Coins className="h-4 w-4 text-amber-400" />
                <span>Investitsiya</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('signals')}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer ${
                  activeTab === 'signals'
                    ? 'bg-[#ff2a44]/15 text-white border-l-4 border-[#ff2a44] font-bold'
                    : 'text-[#9ca3af] hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Radio className="h-4 w-4 text-[#ff2a44]" />
                  <span>Signallar</span>
                </div>
                <span className="rounded bg-[#ff2a44]/20 px-1.5 py-0.5 text-[9px] font-mono text-[#ff596f] font-bold">
                  LIVE
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('academy')}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer ${
                  activeTab === 'academy'
                    ? 'bg-[#ff2a44]/15 text-white border-l-4 border-[#ff2a44] font-bold'
                    : 'text-[#9ca3af] hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                <BookOpen className="h-4 w-4 text-indigo-400" />
                <span>Darsliklar</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('referral')}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer ${
                  activeTab === 'referral'
                    ? 'bg-[#ff2a44]/15 text-white border-l-4 border-[#ff2a44] font-bold'
                    : 'text-[#9ca3af] hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Users className="h-4 w-4 text-cyan-400" />
                  <span>Referal dastur</span>
                </div>
                <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[9px] font-mono text-emerald-400 font-bold">
                  5%
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('leaderboard')}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer ${
                  activeTab === 'leaderboard'
                    ? 'bg-[#ff2a44]/15 text-white border-l-4 border-[#ff2a44] font-bold'
                    : 'text-[#9ca3af] hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                <Award className="h-4 w-4 text-amber-400" />
                <span>Leaderboard</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('history')}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer ${
                  activeTab === 'history'
                    ? 'bg-[#ff2a44]/15 text-white border-l-4 border-[#ff2a44] font-bold'
                    : 'text-[#9ca3af] hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                <Clock className="h-4 w-4 text-[#9ca3af]" />
                <span>Operatsiyalar</span>
              </button>

            </div>

            {/* Sidebar Bottom Banner: XF AI Premium matching Mockup */}
            <div className="rounded-2xl border border-[rgba(255,42,68,0.3)] bg-gradient-to-br from-[#180a0e] to-[#0d0f15] p-4 text-left shadow-lg">
              <div className="flex items-center gap-2 mb-1.5">
                <Zap className="h-4 w-4 text-[#ff2a44]" />
                <span className="text-xs font-bold font-['Unbounded',sans-serif] text-white">
                  XF AI Premium
                </span>
              </div>
              <p className="text-[11px] text-[#9ca3af] leading-relaxed mb-3">
                Signallar va barcha video darsliklarga to'liq kirish.
              </p>
              <button
                type="button"
                onClick={onOpenProp}
                className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-[#ff2a44] to-[#d60029] text-white font-bold text-xs shadow-md shadow-[#ff2a44]/30 cursor-pointer hover:opacity-95"
              >
                100 000 UZS / 10 kun
              </button>
            </div>
          </div>

          {/* Right Main Panel Content */}
          <div className="lg:col-span-9 space-y-6">
            
            {/* VIEW 1: Bosh Sahifa (Dashboard Overview matching mockup) */}
            {activeTab === 'home' && (
              <div className="space-y-6">
                
                {/* Row 1: Daromad dinamikasi + Mening investitsiyam */}
                <div className="grid lg:grid-cols-12 gap-6">
                  
                  {/* Daromad Dinamikasi Chart Card */}
                  <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#0d0f15] p-5 shadow-lg space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm sm:text-base font-bold font-['Unbounded',sans-serif] text-white">
                        Daromad dinamikasi
                      </h3>

                      {/* Filter pills */}
                      <div className="inline-flex rounded-xl border border-white/10 bg-black/40 p-1 text-[11px] font-mono">
                        {(['kun', 'hafta', 'oy', 'jami'] as const).map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setTimeFilter(t)}
                            className={`px-2.5 py-1 rounded-lg uppercase font-bold transition cursor-pointer ${
                              timeFilter === t
                                ? 'bg-[#ff2a44] text-white'
                                : 'text-[#9ca3af] hover:text-white'
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Chart preview */}
                    <div className="relative pt-2">
                      <div className="flex items-center justify-between text-xs font-mono text-[#9ca3af] mb-1">
                        <span>{totalDeposited > 0 ? `$${totalDeposited.toLocaleString('en-US', { minimumFractionDigits: 2 })}` : '$0.00'}</span>
                        <span className="rounded bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 text-emerald-400 font-bold">
                          {weeklyProfit > 0 ? `+$${weeklyProfit.toFixed(2)}` : '$0.00'}
                        </span>
                      </div>
                      
                      <div className="h-40 w-full relative">
                        {totalProfit > 0 || totalDeposited > 0 ? (
                          <svg className="w-full h-full" viewBox="0 0 400 130" preserveAspectRatio="none">
                            <defs>
                              <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#10b981" stopOpacity="0.4" />
                                <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                              </linearGradient>
                            </defs>
                            <line x1="0" y1="20" x2="400" y2="20" stroke="rgba(255,255,255,0.05)" strokeDasharray="3 3" />
                            <line x1="0" y1="60" x2="400" y2="60" stroke="rgba(255,255,255,0.05)" strokeDasharray="3 3" />
                            <line x1="0" y1="100" x2="400" y2="100" stroke="rgba(255,255,255,0.05)" strokeDasharray="3 3" />

                            <path
                              d="M 0,110 Q 60,100 120,70 T 240,55 T 340,30 T 400,10 L 400,120 L 0,120 Z"
                              fill="url(#chartGrad)"
                            />
                            <path
                              d="M 0,110 Q 60,100 120,70 T 240,55 T 340,30 T 400,10"
                              fill="none"
                              stroke="#10b981"
                              strokeWidth="3"
                            />
                            <circle cx="400" cy="10" r="4" fill="#10b981" />
                          </svg>
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center border border-dashed border-white/10 rounded-xl bg-black/20 text-center px-4">
                            <span className="text-xs text-[#9ca3af] font-sans">
                              Hozircha faol savdolar mavjud emas.
                            </span>
                            <span className="text-[11px] text-[#6b7280] font-sans mt-0.5">
                              Sarmoya kiritganingizdan so'ng daromad dinamikasi shu yerda jonli shakllanadi.
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Day labels */}
                      <div className="flex justify-between text-[11px] font-mono text-[#9ca3af] pt-1">
                        <span>Du</span>
                        <span>Se</span>
                        <span>Ch</span>
                        <span>Pa</span>
                        <span>Ju</span>
                        <span>Sha</span>
                        <span>Ya</span>
                      </div>
                    </div>
                  </div>

                  {/* Mening Investitsiyam Card matching Mockup */}
                  <div className="lg:col-span-5 rounded-2xl border border-[rgba(255,42,68,0.25)] bg-[#0d0f15] p-5 shadow-lg flex flex-col justify-between space-y-4">
                    <div>
                      <h3 className="text-sm sm:text-base font-bold font-['Unbounded',sans-serif] text-white mb-4">
                        Mening investitsiyam
                      </h3>

                      <div className="space-y-3 font-sans text-xs sm:text-sm">
                        <div className="flex items-center justify-between pb-2 border-b border-white/5">
                          <span className="text-[#9ca3af]">Kiritilgan summa:</span>
                          <span className="font-mono font-bold text-white">
                            ${totalDeposited.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </span>
                        </div>
                        <div className="flex items-center justify-between pb-2 border-b border-white/5">
                          <span className="text-[#9ca3af]">Joriy natija:</span>
                          <span className={`font-mono font-bold ${roiPercent >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                            {roiPercent > 0 ? `+${roiPercent.toFixed(2)}%` : `${roiPercent.toFixed(2)}%`}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-[#9ca3af]">Sof daromad:</span>
                          <span className="font-mono font-bold text-emerald-400">
                            {totalProfit > 0 ? `+$${totalProfit.toFixed(2)}` : '$0.00'}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2 pt-2">
                      <button
                        type="button"
                        onClick={onOpenDeposit}
                        className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#ff2a44] to-[#d60029] hover:from-[#ff4158] hover:to-[#ff2a44] text-white font-bold text-xs sm:text-sm shadow-md shadow-[#ff2a44]/30 cursor-pointer transition"
                      >
                        {totalDeposited > 0 ? "Yana sarmoya kiritish" : "Sarmoya kiritish"}
                      </button>

                      <button
                        type="button"
                        onClick={onOpenWithdraw}
                        className="w-full py-2.5 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-[#d1d5db] font-semibold text-xs cursor-pointer transition"
                      >
                        Pul yechish (Har juma)
                      </button>
                    </div>
                  </div>

                </div>

                {/* Row 2: Tezkor Imkoniyatlar (4 Cards matching Mockup) */}
                <div>
                  <h3 className="text-sm sm:text-base font-bold font-['Unbounded',sans-serif] text-white mb-3">
                    Tezkor imkoniyatlar
                  </h3>

                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                    
                    {/* Card 1: Signallar */}
                    <div
                      onClick={() => setActiveTab('signals')}
                      className="rounded-2xl border border-white/10 bg-[#0d0f15] hover:border-[#ff2a44]/50 p-4 transition cursor-pointer group"
                    >
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#ff2a44]/15 text-[#ff2a44] mb-3 group-hover:scale-105 transition-transform">
                        <Radio className="h-5 w-5" />
                      </div>
                      <span className="text-xs sm:text-sm font-bold text-white block">
                        Signallar
                      </span>
                      <span className="text-[11px] text-[#9ca3af] block mt-0.5">
                        Bugungi savdo g'oyalari
                      </span>
                    </div>

                    {/* Card 2: Darsliklar */}
                    <div
                      onClick={() => setActiveTab('academy')}
                      className="rounded-2xl border border-white/10 bg-[#0d0f15] hover:border-[#ff2a44]/50 p-4 transition cursor-pointer group"
                    >
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-400 mb-3 group-hover:scale-105 transition-transform">
                        <BookOpen className="h-5 w-5" />
                      </div>
                      <span className="text-xs sm:text-sm font-bold text-white block">
                        Darsliklar
                      </span>
                      <span className="text-[11px] text-[#9ca3af] block mt-0.5">
                        Video kurslar
                      </span>
                    </div>

                    {/* Card 3: Referal dastur */}
                    <div
                      onClick={() => setActiveTab('referral')}
                      className="rounded-2xl border border-white/10 bg-[#0d0f15] hover:border-[#ff2a44]/50 p-4 transition cursor-pointer group"
                    >
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-400 mb-3 group-hover:scale-105 transition-transform">
                        <Users className="h-5 w-5" />
                      </div>
                      <span className="text-xs sm:text-sm font-bold text-white block">
                        Referal dastur
                      </span>
                      <span className="text-[11px] text-[#9ca3af] block mt-0.5">
                        Do'stlarni taklif qiling (5%)
                      </span>
                    </div>

                    {/* Card 4: Leaderboard */}
                    <div
                      onClick={() => setActiveTab('leaderboard')}
                      className="rounded-2xl border border-white/10 bg-[#0d0f15] hover:border-[#ff2a44]/50 p-4 transition cursor-pointer group"
                    >
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400 mb-3 group-hover:scale-105 transition-transform">
                        <Award className="h-5 w-5" />
                      </div>
                      <span className="text-xs sm:text-sm font-bold text-white block">
                        Leaderboard
                      </span>
                      <span className="text-[11px] text-[#9ca3af] block mt-0.5">
                        Top investorlar
                      </span>
                    </div>

                  </div>
                </div>

              </div>
            )}

            {/* VIEW 2: Signallar Tab matching Mockup */}
            {activeTab === 'signals' && (
              <div className="rounded-2xl border border-white/10 bg-[#0d0f15] p-5 sm:p-6 space-y-6">
                <div>
                  <h3 className="text-lg font-black font-['Unbounded',sans-serif] text-white">
                    Signallar
                  </h3>
                  <p className="text-xs text-[#9ca3af]">
                    XAUUSD va asosiy juftliklar bo'yicha jonli savdo signallari
                  </p>
                </div>

                {/* Filter pairs */}
                <div className="flex flex-wrap gap-2">
                  {['Barchasi', 'XAUUSD', 'EURUSD', 'GBPUSD', 'USDJPY'].map((pair) => (
                    <button
                      key={pair}
                      type="button"
                      onClick={() => setSignalPair(pair)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition cursor-pointer ${
                        signalPair === pair
                          ? 'bg-[#ff2a44] text-white'
                          : 'bg-white/5 text-[#9ca3af] hover:text-white'
                      }`}
                    >
                      {pair}
                    </button>
                  ))}
                </div>

                {/* Signals List matching Mockup */}
                <div className="space-y-3">
                  {filteredSignals.map((s) => (
                    <div
                      key={s.id}
                      className="rounded-2xl border border-white/10 bg-[#12141c] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[#ff2a44]/40 transition"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400 border border-amber-500/30">
                          🪙
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold font-['Unbounded',sans-serif] text-white">
                              {s.pair}
                            </span>
                            <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                              s.type === 'BUY' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                            }`}>
                              {s.type}
                            </span>
                          </div>
                          <span className="text-xs text-[#9ca3af] font-mono mt-0.5 block">
                            TP: {s.tp} • SL: {s.sl}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-4">
                        <span className="text-sm font-mono font-bold text-emerald-400">
                          {s.pips}
                        </span>
                        <span className="text-xs text-[#9ca3af] font-mono">
                          {s.time}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* VIEW 3: Darsliklar Tab matching Mockup */}
            {activeTab === 'academy' && (
              <div className="rounded-2xl border border-white/10 bg-[#0d0f15] p-5 sm:p-6 space-y-6">
                <div>
                  <h3 className="text-lg font-black font-['Unbounded',sans-serif] text-white">
                    Darsliklar
                  </h3>
                  <p className="text-xs text-[#9ca3af]">
                    Treydingni noldan professional darajagacha o'rganing
                  </p>
                </div>

                {/* Category filters */}
                <div className="flex flex-wrap gap-2">
                  {['Barchasi', 'Asoslar', 'Strategiyalar', 'Psixologiya', 'Risk'].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCourseCategory(cat)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition cursor-pointer ${
                        courseCategory === cat
                          ? 'bg-[#ff2a44] text-white'
                          : 'bg-white/5 text-[#9ca3af] hover:text-white'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Lessons Grid matching Mockup */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredLessons.map((l) => (
                    <div
                      key={l.id}
                      className="rounded-2xl border border-white/10 bg-[#12141c] p-4 flex flex-col justify-between hover:border-[#ff2a44]/40 transition group cursor-pointer"
                    >
                      <div>
                        <div className="relative aspect-video rounded-xl bg-black/60 mb-3 overflow-hidden flex items-center justify-center border border-white/10">
                          <PlayCircle className="h-10 w-10 text-[#ff2a44] group-hover:scale-110 transition-transform" />
                          <span className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/80 font-mono text-[10px] text-white">
                            {l.duration}
                          </span>
                        </div>
                        <span className="text-xs font-mono text-[#ff596f] uppercase block mb-1">
                          {l.category}
                        </span>
                        <h4 className="text-sm font-bold text-white group-hover:text-[#ff596f] transition-colors leading-snug">
                          {l.title}
                        </h4>
                        <p className="text-xs text-[#9ca3af] mt-1 leading-relaxed">
                          {l.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* VIEW 4: Referal Dastur Tab (5% Ulush) */}
            {activeTab === 'referral' && (
              <div className="rounded-2xl border border-white/10 bg-[#0d0f15] p-5 sm:p-6 space-y-6">
                <div>
                  <h3 className="text-lg font-black font-['Unbounded',sans-serif] text-white">
                    Referal dastur (5% Doimiy Ulush)
                  </h3>
                  <p className="text-xs text-[#9ca3af]">
                    Do'stlaringizni taklif qiling va ularning har bir sof daromadidan doimiy 5% ulush oling.
                  </p>
                </div>

                {/* Referral Link Box */}
                <div className="rounded-2xl border border-[rgba(255,42,68,0.3)] bg-[#12141c] p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-mono uppercase text-[#9ca3af] block">
                      Sizning taklif havolangiz:
                    </span>
                    <span className="text-sm font-mono font-bold text-[#ff596f] break-all">
                      {window.location.origin}/?ref={user?.referral_code || 'XFUSER'}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyReferral}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#ff2a44] to-[#d60029] text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-[#ff2a44]/30"
                  >
                    {copiedRef ? (
                      <>
                        <Check className="h-4 w-4" />
                        <span>Nusxalandi!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        <span>Nusxalash</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
                  <div className="rounded-2xl border border-white/10 bg-[#12141c] p-4 text-center">
                    <span className="text-xs text-[#9ca3af] block">Taklif qilinganlar</span>
                    <span className="text-2xl font-black font-mono text-white mt-1 block">
                      {user?.invited_users_count || 0}
                    </span>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-[#12141c] p-4 text-center">
                    <span className="text-xs text-[#9ca3af] block">Sizning ulushingiz</span>
                    <span className="text-2xl font-black font-mono text-emerald-400 mt-1 block">
                      5%
                    </span>
                  </div>
                  <div className="col-span-2 sm:col-span-1 rounded-2xl border border-white/10 bg-[#12141c] p-4 text-center">
                    <span className="text-xs text-[#9ca3af] block">Jami ishlangan bonus</span>
                    <span className="text-2xl font-black font-mono text-emerald-400 mt-1 block">
                      ${user?.referral_earnings_usd || '0.00'}
                    </span>
                  </div>
                </div>

                {/* Invited Friends List */}
                {user?.invited_users && user.invited_users.length > 0 ? (
                  <div className="rounded-2xl border border-white/10 bg-[#12141c] p-4 sm:p-5">
                    <h4 className="text-xs font-mono font-bold uppercase text-[#9ca3af] mb-3">
                      Taklif qilingan do'stlar ({user.invited_users.length}):
                    </h4>
                    <div className="space-y-2">
                      {user.invited_users.map((inv) => (
                        <div key={inv.id} className="flex items-center justify-between p-3 rounded-xl bg-[#090b10] border border-white/5">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-[#ff2a44]/15 border border-[#ff2a44]/35 flex items-center justify-center text-[#ff2a44] font-bold text-xs">
                              {inv.full_name?.charAt(0) || 'U'}
                            </div>
                            <div>
                              <span className="text-xs font-bold text-white block">{inv.full_name}</span>
                              <span className="text-[10px] text-[#9ca3af] font-mono">{inv.phone_masked}</span>
                            </div>
                          </div>
                          <span className="text-[10px] text-[#9ca3af] font-mono">{inv.date}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="rounded-2xl border border-dashed border-white/10 bg-[#12141c]/50 p-6 text-center">
                    <p className="text-xs text-[#9ca3af] font-sans">
                      Hozircha taklif qilingan do'stlar yo'q. Taklif havolangizni ulashing va har bir do'stingiz daromadidan 5% ulush oling!
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* VIEW 5: Leaderboard with Cyber Bull Banner matching Mockup */}
            {activeTab === 'leaderboard' && (
              <div className="rounded-2xl border border-white/10 bg-[#0d0f15] p-5 sm:p-6 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-black font-['Unbounded',sans-serif] text-white">
                      Leaderboard
                    </h3>
                    <p className="text-xs text-[#9ca3af]">
                      Platformadagi eng faol investorlar va treyderlar reytingi
                    </p>
                  </div>

                  <div className="inline-flex rounded-xl border border-white/10 bg-black/40 p-1 text-xs">
                    <button
                      type="button"
                      onClick={() => setLeaderboardTab('capital')}
                      className={`px-3 py-1.5 rounded-lg font-bold transition cursor-pointer ${
                        leaderboardTab === 'capital' ? 'bg-[#ff2a44] text-white' : 'text-[#9ca3af] hover:text-white'
                      }`}
                    >
                      Eng ko'p mablag' kiritganlar
                    </button>
                    <button
                      type="button"
                      onClick={() => setLeaderboardTab('profit')}
                      className={`px-3 py-1.5 rounded-lg font-bold transition cursor-pointer ${
                        leaderboardTab === 'profit' ? 'bg-[#ff2a44] text-white' : 'text-[#9ca3af] hover:text-white'
                      }`}
                    >
                      Eng ko'p daromad qilganlar
                    </button>
                  </div>
                </div>

                <div className="grid lg:grid-cols-12 gap-6 items-start">
                  {/* Table */}
                  <div className="lg:col-span-8 overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                      <thead>
                        <tr className="border-b border-white/10 text-[11px] font-mono text-[#9ca3af] uppercase">
                          <th className="py-3 px-3">#</th>
                          <th className="py-3 px-3">Foydalanuvchi</th>
                          <th className="py-3 px-3">Kiritilgan mablag'</th>
                          <th className="py-3 px-3">Umumiy daromad</th>
                          <th className="py-3 px-3 text-right">Natija</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {leaderboardRows.length > 0 ? (
                          leaderboardRows.map((r, idx) => (
                            <tr key={r.id} className="hover:bg-white/[0.04]">
                              <td className="py-3 px-3 font-mono font-bold text-white">
                                {idx + 1}
                              </td>
                              <td className="py-3 px-3 font-semibold text-white">
                                {r.name}
                              </td>
                              <td className="py-3 px-3 font-mono text-white">
                                {r.deposit}
                              </td>
                              <td className="py-3 px-3 font-mono text-emerald-400 font-bold">
                                {r.profit}
                              </td>
                              <td className="py-3 px-3 text-right font-mono">
                                <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-emerald-400 font-bold text-xs">
                                  {r.roi}
                                </span>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan={5} className="py-8 text-center text-xs font-mono text-[#9ca3af]">
                              Hozircha reytingda faol investorlar mavjud emas.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>

                  {/* Right Banner matching Mockup */}
                  <div className="lg:col-span-4 rounded-2xl border border-[rgba(255,42,68,0.3)] bg-gradient-to-b from-[#180a0e] to-[#0d0f15] p-5 text-center space-y-4">
                    <div className="relative aspect-video rounded-xl overflow-hidden border border-white/10">
                      <img
                        src="/images/cyber-bull.png"
                        alt="Cyber Bull"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h4 className="text-sm font-bold font-['Unbounded',sans-serif] text-white">
                      Eng yaxshi natijalar sizni ham kutmoqda!
                    </h4>
                    <p className="text-xs text-[#9ca3af]">
                      Hozir sarmoya kiriting va daromad oling.
                    </p>
                    <button
                      type="button"
                      onClick={onOpenDeposit}
                      className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#ff2a44] to-[#d60029] text-white font-bold text-xs shadow-md shadow-[#ff2a44]/30 cursor-pointer"
                    >
                      Sarmoya kiritish →
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* VIEW 6: Balans & Operatsiyalar Tarixi */}
            {(activeTab === 'balance' || activeTab === 'history') && (
              <div className="rounded-2xl border border-white/10 bg-[#0d0f15] p-5 sm:p-6 space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-black font-['Unbounded',sans-serif] text-white">
                      Operatsiyalar tarixi
                    </h3>
                    <p className="text-xs text-[#9ca3af]">
                      Barcha depozitlar, to'lovlar va pul yechish so'rovlari
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={onOpenDeposit}
                      className="px-3.5 py-2 rounded-xl bg-[#ff2a44] text-white font-bold text-xs cursor-pointer"
                    >
                      + Depozit
                    </button>
                    <button
                      type="button"
                      onClick={onOpenWithdraw}
                      className="px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white font-semibold text-xs cursor-pointer"
                    >
                      Pul yechish
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  {ledger.length > 0 || deposits.length > 0 || withdrawals.length > 0 ? (
                    <>
                      {ledger.map((item) => {
                        const amt = parseFloat(item.amount_usd || '0');
                        const isPositive = amt >= 0 && item.tx_type !== 'WITHDRAWAL' && item.tx_type !== 'LOSS_SHARE';
                        return (
                          <div
                            key={`ledger-${item.id}`}
                            className="rounded-xl border border-white/10 bg-[#12141c] p-3.5 flex items-center justify-between text-xs"
                          >
                            <div className="flex items-center gap-3 min-w-0 pr-3">
                              <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${isPositive ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>
                                {isPositive ? <ArrowDownLeft className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
                              </div>
                              <div className="min-w-0">
                                <span className="font-bold text-white block truncate">{item.description}</span>
                                <span className="text-[#9ca3af] font-mono text-[11px]">
                                  {item.tx_type} • {item.created_at?.slice(0, 16).replace('T', ' ')}
                                </span>
                              </div>
                            </div>

                            <div className="text-right shrink-0">
                              <span className={`font-bold font-mono block ${isPositive ? 'text-emerald-400' : 'text-rose-400'}`}>
                                {amt > 0 && isPositive ? '+' : ''}${amt.toFixed(2)}
                              </span>
                              <span className="text-[10px] font-mono text-[#9ca3af]">
                                Qoldiq: ${parseFloat(item.balance_after_usd || '0').toFixed(2)}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                      {deposits.filter((d) => d.status !== 'APPROVED').map((d) => (
                        <div
                          key={`dep-${d.id}`}
                          className="rounded-xl border border-white/10 bg-[#12141c] p-3.5 flex items-center justify-between text-xs"
                        >
                          <div className="flex items-center gap-3">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/20 text-amber-400">
                              <Clock className="h-4 w-4" />
                            </div>
                            <div>
                              <span className="font-bold text-white block">Sarmoya kiritish ({d.deposit_id})</span>
                              <span className="text-[#9ca3af] font-mono text-[11px]">{d.created_at?.slice(0, 10)}</span>
                            </div>
                          </div>

                          <div className="text-right">
                            <span className="font-bold font-mono text-amber-400 block">${d.amount_usd}</span>
                            <span className="text-[10px] font-mono uppercase text-[#9ca3af]">{d.status}</span>
                          </div>
                        </div>
                      ))}
                      {withdrawals.filter((w) => w.status === 'PENDING' || w.status === 'REJECTED').map((w) => (
                        <div
                          key={`wth-${w.id}`}
                          className="rounded-xl border border-white/10 bg-[#12141c] p-3.5 flex items-center justify-between text-xs"
                        >
                          <div className="flex items-center gap-3">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-500/20 text-rose-400">
                              <ArrowUpRight className="h-4 w-4" />
                            </div>
                            <div>
                              <span className="font-bold text-white block">Pul yechish so'rovi ({w.withdrawal_id})</span>
                              <span className="text-[#9ca3af] font-mono text-[11px]">{w.created_at?.slice(0, 10)}</span>
                            </div>
                          </div>

                          <div className="text-right">
                            <span className="font-bold font-mono text-rose-400 block">-${w.amount_usd}</span>
                            <span className="text-[10px] font-mono uppercase text-[#9ca3af]">{w.status}</span>
                          </div>
                        </div>
                      ))}
                    </>
                  ) : (
                    <div className="py-10 text-center text-[#9ca3af] text-xs font-mono">
                      Hozircha hech qanday operatsiya amalga oshirilmagan.
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* VIEW 7: Investitsiya / Portfellar */}
            {activeTab === 'invest' && (
              <div className="rounded-2xl border border-white/10 bg-[#0d0f15] p-5 sm:p-6 space-y-6">
                <div>
                  <h3 className="text-lg font-black font-['Unbounded',sans-serif] text-white">
                    Faol Investitsiyalar
                  </h3>
                  <p className="text-xs text-[#9ca3af]">
                    Umumiy kapital va treyderlarga ajratilgan mablag'lar
                  </p>
                </div>

                <div className="rounded-2xl border border-[rgba(255,42,68,0.25)] bg-[#12141c] p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-mono uppercase text-[#9ca3af]">Jami investitsiya portfeli:</span>
                    <span className="text-2xl font-black font-['Unbounded',sans-serif] text-white block mt-1">
                      ${userBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                    <span className="text-xs font-mono text-emerald-400 mt-1 block">
                      {userBalance > 0
                        ? `Kunlik kutilayotgan ulush: ~$${(userBalance * 0.01).toFixed(0)} – $${(userBalance * 0.15).toFixed(0)} / kun`
                        : "Kunlik ulush: Savdo natijalari va riskga bog'lanadi"}
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={onOpenDeposit}
                      className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#ff2a44] to-[#d60029] text-white font-bold text-xs shadow-md shadow-[#ff2a44]/30 cursor-pointer"
                    >
                      Sarmoyani oshirish
                    </button>
                    <button
                      type="button"
                      onClick={onOpenWithdraw}
                      className="px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white font-semibold text-xs cursor-pointer"
                    >
                      Yechib olish (Juma)
                    </button>
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};
