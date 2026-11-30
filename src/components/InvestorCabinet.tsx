import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { DepositRequest, WithdrawalRequest, PropExam, TransactionLedgerItem, InvestmentPool } from '../types';
import { TraderCabinetPanel } from './TraderCabinetPanel';
import {
  DollarSign,
  TrendingUp,
  Coins,
  ArrowUpRight,
  ArrowDownCircle,
  Copy,
  Check,
  Zap,
  Users,
  FileText,
  Clock,
  CheckCircle2,
  AlertCircle,
  Wallet,
  KeyRound,
  Briefcase,
  RotateCcw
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
  const [activeTab, setActiveTab] = useState<'allocations' | 'trader' | 'deposits' | 'withdrawals' | 'prop' | 'referral' | 'ledger'>('allocations');

  const [deposits, setDeposits] = useState<DepositRequest[]>([]);
  const [withdrawals, setWithdrawals] = useState<WithdrawalRequest[]>([]);
  const [propExams, setPropExams] = useState<PropExam[]>([]);
  const [ledger, setLedger] = useState<TransactionLedgerItem[]>([]);
  const [copiedRef, setCopiedRef] = useState(false);
  const [deallocatingPoolId, setDeallocatingPoolId] = useState<number | null>(null);

  const loadData = () => {
    refreshProfile();
    api.get('/billing/deposit/my/').then((res) => setDeposits(res.data)).catch(console.error);
    api.get('/billing/withdraw/my/').then((res) => setWithdrawals(res.data)).catch(console.error);
    api.get('/prop/my/').then((res) => setPropExams(res.data)).catch(console.error);
    api.get('/billing/ledger/my/').then((res) => setLedger(res.data)).catch(console.error);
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

  const handleDeallocate = async (poolId: number, poolName: string, currentValue: string) => {
    const raw = window.prompt(
      `'${poolName}' treyderidan shaxsiy hamyoningizga qancha ($) qaytarmoqchisiz? (Maksimal: $${currentValue}, hammasini qaytarish uchun ALL yozing)`,
      'ALL'
    );
    if (!raw) return;

    setDeallocatingPoolId(poolId);
    try {
      const isAll = raw.trim().toUpperCase() === 'ALL';
      await api.post('/invest/deallocate/', isAll ? { pool_id: poolId, full: true } : { pool_id: poolId, amount_usd: raw.trim() });
      alert("Mablag‘ muvaffaqiyatli shaxsiy hamyoningizga qaytarildi!");
      loadData();
      onRefreshMarket();
    } catch (err: any) {
      alert(err.response?.data?.error || "Qaytarishda xatolik yuz berdi.");
    } finally {
      setDeallocatingPoolId(null);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'APPROVED':
      case 'PAID':
      case 'PASSED':
      case 'ACTIVE':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 px-2.5 py-0.5 text-xs font-mono font-bold text-emerald-300">
            <CheckCircle2 className="h-3 w-3 text-emerald-400" />
            {status}
          </span>
        );
      case 'REJECTED':
      case 'FAILED':
      case 'FROZEN':
      case 'SUSPENDED':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/15 border border-rose-400/35 px-2.5 py-0.5 text-xs font-mono font-bold text-rose-300">
            <AlertCircle className="h-3 w-3 text-rose-400" />
            {status}
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/15 border border-amber-400/35 px-2.5 py-0.5 text-xs font-mono font-bold text-amber-300">
            <Clock className="h-3 w-3 text-amber-400" />
            Kutilmoqda
          </span>
        );
    }
  };

  const positions = (user?.positions || []).filter((p) => parseFloat(p.units) > 0 || parseFloat(p.total_deposited_usd) > 0);
  const showTraderTab = user?.role === 'TRADER' || !!user?.managed_pool || propExams.some((e) => e.status === 'PASSED');

  return (
    <div className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 animate-fade-in text-[#eaf2ff]">
      {/* Top Welcome & Actions Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 border-b border-[rgba(120,180,255,0.15)] pb-6">
        <div>
          <div className="ld-badge inline-flex items-center gap-2 font-mono text-xs mb-2">
            <span>Shaxsiy Investor & Treyder Kabineti</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white font-display">
            Xush kelibsiz, {user?.full_name}!
          </h1>
          <p className="text-xs text-[#8fa2c6] mt-1.5 font-sans flex flex-wrap items-center gap-3">
            <span>Telefon: <strong className="text-white font-mono">{user?.phone}</strong></span>
            <span>•</span>
            <span>Rol: <strong className="text-[#3fe0ff] font-mono">{user?.role}</strong></span>
            <span>•</span>
            <span>XP: <strong className="text-amber-300 font-mono">{user?.xp_points} ball</strong></span>
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={onOpenDeposit}
            className="ld-btn flex items-center gap-2 !py-2.5 !px-5 text-xs font-bold cursor-pointer font-sans"
          >
            <ArrowDownCircle className="h-4 w-4" />
            <span>Depozit (P2P)</span>
          </button>
          <button
            onClick={() => onOpenAllocate()}
            className="ld-btn flex items-center gap-2 !py-2.5 !px-5 text-xs font-bold cursor-pointer font-sans"
          >
            <Briefcase className="h-4 w-4" />
            <span>Treyderga Ajratish</span>
          </button>
          <button
            onClick={onOpenWithdraw}
            className="ld-btn2 flex items-center gap-2 !py-2.5 !px-5 text-xs font-mono font-bold cursor-pointer text-amber-300 hover:text-white"
          >
            <ArrowUpRight className="h-4 w-4 text-amber-400" />
            <span>Pul Yechish</span>
          </button>
          <button
            onClick={onOpenProp}
            className="ld-btn2 flex items-center gap-2 !py-2.5 !px-5 text-xs font-mono font-bold cursor-pointer text-amber-300 border-amber-400/35 hover:border-amber-400"
          >
            <Zap className="h-4 w-4 text-amber-400" />
            <span>100k Imtihon</span>
          </button>
        </div>
      </div>

      {/* Top 4 Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="ld-card !rounded-3xl !p-6 border-amber-400/25">
          <div className="flex items-center justify-between text-[#8fa2c6] text-xs font-mono font-bold uppercase">
            <span>Shaxsiy Hamyon</span>
            <Wallet className="h-4 w-4 text-amber-400" />
          </div>
          <div className="mt-3">
            <span className="text-3xl font-bold text-amber-300 font-mono">
              ${parseFloat(user?.wallet_balance_usd || '0').toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </span>
            <button
              onClick={() => onOpenAllocate()}
              className="block text-xs text-[#3fe0ff] hover:underline mt-1 font-mono font-bold cursor-pointer"
            >
              Treyderlarga taqsimlash →
            </button>
          </div>
        </div>

        <div className="ld-card !rounded-3xl !p-6 border-[#3fe0ff]/25">
          <div className="flex items-center justify-between text-[#8fa2c6] text-xs font-mono font-bold uppercase">
            <span>Treyderlardagi Portfel</span>
            <DollarSign className="h-4 w-4 text-[#3fe0ff]" />
          </div>
          <div className="mt-3">
            <span className="text-3xl font-bold text-white font-mono">
              ${parseFloat(user?.current_value_usd || '0').toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </span>
            <span className="block text-xs text-[#8fa2c6] mt-1 font-mono">
              {parseFloat(user?.units || '0').toFixed(4)} Units ({positions.length} ta pool)
            </span>
          </div>
        </div>

        <div className="ld-card !rounded-3xl !p-6 border-emerald-400/25">
          <div className="flex items-center justify-between text-[#8fa2c6] text-xs font-mono font-bold uppercase">
            <span>Ishlab Topilgan Foyda</span>
            <TrendingUp className="h-4 w-4 text-emerald-400" />
          </div>
          <div className="mt-3">
            <span className="text-3xl font-bold text-emerald-400 font-mono">
              +${parseFloat(user?.total_profit_earned_usd || '0').toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </span>
            <span className="block text-xs text-[#5e6f92] mt-1 font-sans">
              NAV & HWM taqsimoti natijasi
            </span>
          </div>
        </div>

        <div className="ld-card !rounded-3xl !p-6 border-[#8b7cff]/25">
          <div className="flex items-center justify-between text-[#8fa2c6] text-xs font-mono font-bold uppercase">
            <span>Referal Daromadi (5%)</span>
            <Coins className="h-4 w-4 text-[#8b7cff]" />
          </div>
          <div className="mt-3">
            <span className="text-3xl font-bold text-[#8b7cff] font-mono">
              +${parseFloat(user?.referral_earnings_usd || '0').toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </span>
            <span className="block text-xs text-[#5e6f92] mt-1 font-sans">
              Taklif qilinganlar foydasidan
            </span>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-[rgba(120,180,255,0.15)] flex flex-wrap gap-2 pb-1">
        {[
          { id: 'allocations', label: 'Mening Treyderlarim', icon: Briefcase },
          ...(showTraderTab ? [{ id: 'trader', label: 'Treyder Kabineti', icon: TrendingUp }] : []),
          { id: 'deposits', label: 'Depozitlarim', icon: ArrowDownCircle },
          { id: 'withdrawals', label: 'Pul Yechishlarim', icon: ArrowUpRight },
          { id: 'prop', label: 'Imtihonlarim (MT5)', icon: Zap },
          { id: 'referral', label: 'Referal (5% Daromad)', icon: Users },
          { id: 'ledger', label: 'Tranzaksiyalar (Ledger)', icon: FileText },
        ].map((t) => {
          const Icon = t.icon;
          const isActive = activeTab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-mono text-xs font-bold transition cursor-pointer ${
                isActive
                  ? 'bg-[#3d95ff] text-white shadow-[0_0_15px_rgba(61,149,255,0.4)]'
                  : 'text-[#8fa2c6] hover:text-white hover:bg-[#101b38] bg-[#080e1e]/60 border border-[rgba(120,180,255,0.1)]'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 0: Allocations per Trader */}
      {activeTab === 'allocations' && (
        <div className="ld-card !rounded-3xl !p-6 space-y-6 shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[rgba(120,180,255,0.12)]">
            <div>
              <h3 className="text-lg font-bold text-white font-display">Treyderlar Kesimidagi Investitsiyalarim</h3>
              <p className="text-xs text-[#8fa2c6] font-sans mt-0.5">
                Siz hamyoningizdagi mablag‘ni bir nechta treyderga bo‘lib ajratishingiz yoki xohlagan payt hamyonga qaytarishingiz mumkin.
              </p>
            </div>
            <button
              onClick={() => onOpenAllocate()}
              className="ld-btn !py-2 !px-4 text-xs font-bold cursor-pointer shrink-0 font-sans"
            >
              + Yangi Treyderga Ajratish
            </button>
          </div>

          {positions.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2">
              {positions.map((pos) => {
                const matchedPool = pools.find((p) => p.id === pos.pool_id);
                return (
                  <div key={pos.id} className="rounded-2xl border border-[rgba(120,180,255,0.15)] bg-[#080e1e]/90 p-5 space-y-4 shadow-sm">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-[10px] font-mono font-bold uppercase text-amber-300">
                          {pos.pool_type === 'MASTER' ? 'XF Master Fund' : 'Certified Trader Pool'}
                        </span>
                        <h4 className="text-base font-bold text-white font-display">{pos.pool_name}</h4>
                        <span className="text-xs text-[#8fa2c6] font-sans">Treyder: {pos.trader_name}</span>
                      </div>
                      {getStatusBadge(pos.pool_status)}
                    </div>

                    <div className="grid grid-cols-3 gap-2 rounded-xl bg-[#0b162c] border border-[rgba(120,180,255,0.12)] p-3 text-xs font-mono">
                      <div>
                        <span className="text-[10px] text-[#8fa2c6] block font-sans">Joriy Qiymat</span>
                        <strong className="text-emerald-400 font-mono text-sm">${pos.current_value_usd}</strong>
                      </div>
                      <div>
                        <span className="text-[10px] text-[#8fa2c6] block font-sans">Units / NAV</span>
                        <strong className="text-white font-mono">{pos.units} / ${pos.current_nav}</strong>
                      </div>
                      <div>
                        <span className="text-[10px] text-[#8fa2c6] block font-sans">Sof Foyda</span>
                        <strong className="text-[#3fe0ff] font-mono">+${pos.total_profit_earned_usd}</strong>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-1 font-sans">
                      <button
                        onClick={() => onOpenAllocate(matchedPool)}
                        className="flex-1 ld-btn2 !py-2 text-xs font-bold text-[#3fe0ff] hover:text-white cursor-pointer"
                      >
                        + Qo‘shish
                      </button>
                      {parseFloat(pos.units) > 0 && (
                        <button
                          disabled={deallocatingPoolId === pos.pool_id || pos.pool_status !== 'ACTIVE'}
                          onClick={() => handleDeallocate(pos.pool_id, pos.pool_name, pos.current_value_usd)}
                          className="flex-1 flex items-center justify-center gap-1.5 ld-btn2 !py-2 text-xs font-bold text-[#8fa2c6] hover:text-white transition disabled:opacity-40 cursor-pointer"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                          <span>Hamyonga Qaytarish</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="py-12 text-center text-sm text-[#8fa2c6] font-sans">
              Hozircha treyderlarga ajratilgan faol mablag‘ yo‘q. P2P depozit qiling yoki hamyoningizdan treyder tanlang!
            </div>
          )}
        </div>
      )}

      {/* Tab Trader Cabinet */}
      {activeTab === 'trader' && showTraderTab && (
        <TraderCabinetPanel
          onOpenProp={onOpenProp}
          onRefreshParent={() => { loadData(); onRefreshMarket(); }}
        />
      )}

      {/* Tab 1: Deposits */}
      {activeTab === 'deposits' && (
        <div className="ld-card !rounded-3xl !p-6 shadow-2xl">
          <div className="flex items-center justify-between mb-5 pb-4 border-b border-[rgba(120,180,255,0.12)]">
            <h3 className="text-lg font-bold text-white font-display">Kiritilgan Depozit So‘rovlari</h3>
            <button onClick={onOpenDeposit} className="text-xs font-mono font-bold text-[#3fe0ff] hover:underline cursor-pointer">
              + Yangi depozit
            </button>
          </div>

          {deposits.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead>
                  <tr className="border-b border-[rgba(120,180,255,0.12)] text-xs font-mono font-bold uppercase text-[#8fa2c6]">
                    <th className="py-3 px-4">Depozit ID</th>
                    <th className="py-3 px-4">Yo‘nalish</th>
                    <th className="py-3 px-4">Summa (USD)</th>
                    <th className="py-3 px-4">Berilgan Units</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Sana</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[rgba(120,180,255,0.08)] font-sans">
                  {deposits.map((dep) => (
                    <tr key={dep.id} className="hover:bg-[#101b38]/50 transition">
                      <td className="py-3.5 px-4 font-mono font-bold text-white">{dep.deposit_id}</td>
                      <td className="py-3.5 px-4 text-xs text-[#cad8f0]">
                        {dep.credit_to_wallet ? 'Asosiy Hamyon' : dep.target_pool_name || 'XF Master Pool'}
                      </td>
                      <td className="py-3.5 px-4 font-mono font-bold text-emerald-400">${dep.amount_usd}</td>
                      <td className="py-3.5 px-4 font-mono text-[#3fe0ff]">{dep.units_credited || '—'}</td>
                      <td className="py-3.5 px-4">{getStatusBadge(dep.status)}</td>
                      <td className="py-3.5 px-4 text-xs text-[#5e6f92] font-mono">{new Date(dep.created_at).toLocaleDateString('uz-UZ')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-[#8fa2c6] text-sm py-8 text-center font-sans">Hozircha depozitlar mavjud emas.</p>
          )}
        </div>
      )}

      {/* Tab 2: Withdrawals */}
      {activeTab === 'withdrawals' && (
        <div className="ld-card !rounded-3xl !p-6 shadow-2xl">
          <div className="flex items-center justify-between mb-5 pb-4 border-b border-[rgba(120,180,255,0.12)]">
            <h3 className="text-lg font-bold text-white font-display">Pul Yechish So‘rovlari</h3>
            <button onClick={onOpenWithdraw} className="text-xs font-mono font-bold text-amber-300 hover:underline cursor-pointer">
              + Pul yechish
            </button>
          </div>

          {withdrawals.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead>
                  <tr className="border-b border-[rgba(120,180,255,0.12)] text-xs font-mono font-bold uppercase text-[#8fa2c6]">
                    <th className="py-3 px-4">So‘rov ID</th>
                    <th className="py-3 px-4">Manba</th>
                    <th className="py-3 px-4">Summa (USD)</th>
                    <th className="py-3 px-4">Qabul Karta</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Sana</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[rgba(120,180,255,0.08)] font-sans">
                  {withdrawals.map((wth) => (
                    <tr key={wth.id} className="hover:bg-[#101b38]/50 transition">
                      <td className="py-3.5 px-4 font-mono font-bold text-white">{wth.withdrawal_id}</td>
                      <td className="py-3.5 px-4 text-xs text-[#cad8f0]">
                        {wth.from_wallet ? 'Asosiy Hamyon' : wth.source_pool_name || 'XF Master'}
                      </td>
                      <td className="py-3.5 px-4 font-mono font-bold text-amber-300">${wth.amount_usd}</td>
                      <td className="py-3.5 px-4 font-mono text-[#8fa2c6]">{wth.target_card_number}</td>
                      <td className="py-3.5 px-4">{getStatusBadge(wth.status)}</td>
                      <td className="py-3.5 px-4 text-xs text-[#5e6f92] font-mono">{new Date(wth.created_at).toLocaleDateString('uz-UZ')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-[#8fa2c6] text-sm py-8 text-center font-sans">Hozircha pul yechish so‘rovlari yo‘q.</p>
          )}
        </div>
      )}

      {/* Tab 3: Prop Exams */}
      {activeTab === 'prop' && (
        <div className="ld-card !rounded-3xl !p-6 space-y-6 shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[rgba(120,180,255,0.12)]">
            <div>
              <h3 className="text-lg font-bold text-white font-display">Mening Prop-Trading Imtihonlarim</h3>
              <p className="text-xs text-[#8fa2c6] font-sans mt-0.5">
                100 000 so‘mlik to‘lov tasdiqlanganidan so‘ng, MT5 login va parollari bu yerda ko‘rinadi. Imtihondan o‘tganingizda Treyder Kabinetingiz ochiladi!
              </p>
            </div>
            <button onClick={onOpenProp} className="ld-btn !py-2 !px-4 text-xs font-bold cursor-pointer shrink-0 font-sans">
              + Imtihon topshirish
            </button>
          </div>

          {propExams.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {propExams.map((exam) => (
                <div key={exam.id} className="rounded-2xl border border-[rgba(120,180,255,0.15)] bg-[#080e1e]/90 p-5 space-y-4 shadow-sm">
                  <div className="flex items-center justify-between border-b border-[rgba(120,180,255,0.12)] pb-3">
                    <span className="font-mono text-xs font-bold text-[#3fe0ff]">{exam.exam_id}</span>
                    {getStatusBadge(exam.status)}
                  </div>

                  {(exam.status === 'ACTIVE' || exam.status === 'PASSED') && exam.mt5_login ? (
                    <div className="rounded-xl border border-amber-400/25 bg-[#0b162c] p-4 space-y-2">
                      <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-300">
                        <KeyRound className="h-4 w-4" />
                        <span>Alpari MT5 Demo Hisob Ma'lumotlari:</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs pt-1 font-mono">
                        <div>
                          <span className="text-[#8fa2c6] block text-[10px]">Server:</span>
                          <strong className="text-white">{exam.mt5_server}</strong>
                        </div>
                        <div>
                          <span className="text-[#8fa2c6] block text-[10px]">Demo Balans / Equity:</span>
                          <strong className="text-emerald-400">${parseFloat(exam.current_equity_usd || exam.demo_balance_usd).toFixed(0)}</strong>
                        </div>
                        <div>
                          <span className="text-[#8fa2c6] block text-[10px]">Login:</span>
                          <strong className="text-amber-300 text-sm">{exam.mt5_login}</strong>
                        </div>
                        <div>
                          <span className="text-[#8fa2c6] block text-[10px]">Parol:</span>
                          <strong className="text-amber-300 text-sm">{exam.mt5_password}</strong>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-xl bg-[#0b162c] border border-[rgba(120,180,255,0.12)] p-3 text-xs text-[#8fa2c6] font-sans">
                      To‘lovingiz tekshirilmoqda. Tasdiqlanishi bilan MT5 login va parollari bu yerga chiqadi.
                    </div>
                  )}

                  {exam.status === 'PASSED' && (
                    <button
                      onClick={() => setActiveTab('trader')}
                      className="w-full ld-btn !py-2 text-xs font-bold cursor-pointer font-sans"
                    >
                      Treyder Kabinetimga O‘tish →
                    </button>
                  )}

                  <div className="grid grid-cols-3 gap-2 text-[11px] text-center pt-2 border-t border-[rgba(120,180,255,0.12)] font-mono">
                    <div>
                      <span className="text-[#8fa2c6] block font-sans">Target:</span>
                      <strong className="text-white">{exam.target_profit_percent}%</strong>
                    </div>
                    <div>
                      <span className="text-[#8fa2c6] block font-sans">Kunlik Limit:</span>
                      <strong className="text-rose-400">{exam.daily_loss_percent}%</strong>
                    </div>
                    <div>
                      <span className="text-[#8fa2c6] block font-sans">Maksimal:</span>
                      <strong className="text-amber-300">{exam.max_loss_percent}%</strong>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-[#8fa2c6] text-sm py-8 text-center font-sans">
              Sizda hali prop imtihonlar yo‘q. 100 000 so‘m bilan sinovdan o‘ting!
            </p>
          )}
        </div>
      )}

      {/* Tab 4: Referral */}
      {activeTab === 'referral' && (
        <div className="ld-card !rounded-3xl !p-6 sm:!p-8 space-y-6 shadow-2xl">
          <div className="max-w-2xl">
            <span className="ld-badge inline-block text-xs font-mono font-bold mb-3">
              Hamkorlik Dasturi
            </span>
            <h3 className="text-2xl font-bold text-white font-display">Do‘stingiz Foydasidan 5% Doimiy Bonus</h3>
            <p className="text-sm text-[#8fa2c6] mt-2 leading-relaxed font-sans">
              Sizning referal havolangiz orqali ro‘yxatdan o‘tgan do‘stingiz har safar sof foyda olganida, uning daromadidan <strong className="text-white">5% sizning shaxsiy hamyoningizga avtomatik</strong> tushadi!
            </p>
          </div>

          <div className="rounded-2xl border border-[rgba(120,180,255,0.18)] bg-[#070e1e] p-5 max-w-xl space-y-3 shadow-inner">
            <span className="text-xs font-mono font-bold uppercase text-[#8fa2c6] block">Sizning Maxsus Taklif Havolangiz:</span>
            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={`${window.location.origin}/?ref=${user?.referral_code || ''}`}
                className="w-full rounded-xl border border-[rgba(120,180,255,0.18)] bg-[#0b162c] py-2.5 px-3.5 text-xs text-white font-mono shadow-inner"
              />
              <button
                onClick={handleCopyReferral}
                className="ld-btn !py-2.5 !px-4 text-xs font-mono font-bold flex items-center gap-1.5 shrink-0 cursor-pointer"
              >
                {copiedRef ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                <span>{copiedRef ? 'Nusxalandi' : 'Nusxa olish'}</span>
              </button>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#8fa2c6] pt-1 font-mono">
              <span>Referal kodi:</span>
              <strong className="text-[#3fe0ff] text-sm uppercase">{user?.referral_code}</strong>
            </div>
          </div>
        </div>
      )}

      {/* Tab 5: Ledger */}
      {activeTab === 'ledger' && (
        <div className="ld-card !rounded-3xl !p-6 shadow-2xl">
          <div className="mb-5 pb-4 border-b border-[rgba(120,180,255,0.12)]">
            <h3 className="text-lg font-bold text-white font-display">Moliyaviy Tranzaksiyalar Jurnali (Double-Entry Ledger)</h3>
            <p className="text-xs text-[#8fa2c6] font-sans mt-0.5">Hisobingizdagi har bir kirim, chiqim, ajratma va foyda taqsimoti.</p>
          </div>

          {ledger.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead>
                  <tr className="border-b border-[rgba(120,180,255,0.12)] text-xs font-mono font-bold uppercase text-[#8fa2c6]">
                    <th className="py-3 px-4">Tranzaksiya</th>
                    <th className="py-3 px-4">Pool / Treyder</th>
                    <th className="py-3 px-4">Tafsilot</th>
                    <th className="py-3 px-4">Summa (USD)</th>
                    <th className="py-3 px-4">Qolgan Balans</th>
                    <th className="py-3 px-4">Vaqt</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[rgba(120,180,255,0.08)] font-sans">
                  {ledger.map((l) => (
                    <tr key={l.id} className="hover:bg-[#101b38]/50 transition">
                      <td className="py-3.5 px-4 font-mono font-bold text-white text-xs">{l.tx_type}</td>
                      <td className="py-3.5 px-4 text-xs font-mono text-amber-300">{l.pool_name || 'Hamyon'}</td>
                      <td className="py-3.5 px-4 text-xs text-[#cad8f0]">{l.description}</td>
                      <td className="py-3.5 px-4 font-mono font-bold text-emerald-400">
                        {parseFloat(l.amount_usd) > 0 ? `+$${l.amount_usd}` : `$${l.amount_usd}`}
                      </td>
                      <td className="py-3.5 px-4 font-mono font-bold text-white">${l.balance_after_usd}</td>
                      <td className="py-3.5 px-4 text-xs text-[#5e6f92] font-mono">{new Date(l.created_at).toLocaleString('uz-UZ')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-[#8fa2c6] text-sm py-8 text-center font-sans">Hozircha tranzaksiyalar jurnali bo‘sh.</p>
          )}
        </div>
      )}
    </div>
  );
};
