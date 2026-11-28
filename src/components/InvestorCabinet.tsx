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
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 border border-emerald-200 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
            <CheckCircle2 className="h-3 w-3 text-emerald-600" />
            {status}
          </span>
        );
      case 'REJECTED':
      case 'FAILED':
      case 'FROZEN':
      case 'SUSPENDED':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 border border-rose-200 px-2.5 py-0.5 text-xs font-bold text-rose-800">
            <AlertCircle className="h-3 w-3 text-rose-600" />
            {status}
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 border border-amber-200 px-2.5 py-0.5 text-xs font-bold text-amber-800">
            <Clock className="h-3 w-3 text-amber-600" />
            Kutilmoqda
          </span>
        );
    }
  };

  const positions = (user?.positions || []).filter((p) => parseFloat(p.units) > 0 || parseFloat(p.total_deposited_usd) > 0);
  const showTraderTab = user?.role === 'TRADER' || !!user?.managed_pool || propExams.some((e) => e.status === 'PASSED');

  return (
    <div className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 animate-fade-in">
      {/* Top Welcome & Actions Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <span className="text-xs font-black uppercase tracking-[0.2em] text-emerald-700">
            Shaxsiy Investor & Treyder Kabineti
          </span>
          <h1 className="text-3xl font-black text-slate-900 mt-1">
            Xush kelibsiz, {user?.full_name}!
          </h1>
          <p className="text-xs text-slate-600 mt-1">
            Telefon: <strong className="text-slate-900 font-mono">{user?.phone}</strong> •
            Rol: <strong className="text-emerald-700">{user?.role}</strong> •
            XP: <strong className="text-amber-800">{user?.xp_points} ball</strong>
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={onOpenDeposit}
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 px-5 py-3 text-xs font-black text-white shadow-sm hover:from-emerald-500 hover:to-teal-600 transition cursor-pointer"
          >
            <ArrowDownCircle className="h-4 w-4" />
            Depozit (P2P)
          </button>
          <button
            onClick={() => onOpenAllocate()}
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-700 px-5 py-3 text-xs font-black text-white shadow-sm hover:from-emerald-500 hover:to-emerald-600 transition cursor-pointer"
          >
            <Briefcase className="h-4 w-4" />
            Treyderga Ajratish
          </button>
          <button
            onClick={onOpenWithdraw}
            className="flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-xs font-black text-slate-800 hover:bg-slate-50 transition cursor-pointer shadow-xs"
          >
            <ArrowUpRight className="h-4 w-4 text-amber-700" />
            Pul Yechish
          </button>
          <button
            onClick={onOpenProp}
            className="flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-5 py-3 text-xs font-black text-amber-800 hover:bg-amber-100 transition cursor-pointer shadow-xs"
          >
            <Zap className="h-4 w-4 text-amber-700" />
            100k Imtihon
          </button>
        </div>
      </div>

      {/* Top 4 Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-3xl border border-amber-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase">
            <span>Shaxsiy Hamyon</span>
            <Wallet className="h-4 w-4 text-amber-600" />
          </div>
          <div className="mt-3">
            <span className="text-3xl font-black text-amber-800 font-mono">
              ${parseFloat(user?.wallet_balance_usd || '0').toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </span>
            <button
              onClick={() => onOpenAllocate()}
              className="block text-xs text-emerald-700 hover:underline mt-1 font-bold cursor-pointer"
            >
              Treyderlarga taqsimlash →
            </button>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase">
            <span>Treyderlardagi Portfel</span>
            <DollarSign className="h-4 w-4 text-emerald-600" />
          </div>
          <div className="mt-3">
            <span className="text-3xl font-black text-slate-900 font-mono">
              ${parseFloat(user?.current_value_usd || '0').toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </span>
            <span className="block text-xs text-slate-500 mt-1 font-mono">
              {parseFloat(user?.units || '0').toFixed(4)} Units ({positions.length} ta pool)
            </span>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase">
            <span>Ishlab Topilgan Foyda</span>
            <TrendingUp className="h-4 w-4 text-cyan-600" />
          </div>
          <div className="mt-3">
            <span className="text-3xl font-black text-emerald-700 font-mono">
              +${parseFloat(user?.total_profit_earned_usd || '0').toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </span>
            <span className="block text-xs text-slate-500 mt-1">
              NAV & HWM taqsimoti natijasi
            </span>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase">
            <span>Referal Daromadi (5%)</span>
            <Coins className="h-4 w-4 text-purple-600" />
          </div>
          <div className="mt-3">
            <span className="text-3xl font-black text-purple-700 font-mono">
              +${parseFloat(user?.referral_earnings_usd || '0').toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </span>
            <span className="block text-xs text-slate-500 mt-1">
              Taklif qilinganlar foydasidan
            </span>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-slate-200 flex flex-wrap gap-2">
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
              className={`flex items-center gap-2 px-4 py-3 border-b-2 font-bold text-xs uppercase tracking-wider transition cursor-pointer rounded-t-lg ${
                isActive
                  ? 'border-emerald-600 text-emerald-800 bg-emerald-50/70'
                  : 'border-transparent text-slate-500 hover:text-slate-900 hover:bg-slate-50'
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
        <div className="rounded-3xl border border-slate-200 bg-white p-6 space-y-5 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-black text-slate-900">Treyderlar Kesimidagi Investitsiyalarim</h3>
              <p className="text-xs text-slate-600">
                Siz hamyoningizdagi mablag‘ni bir nechta treyderga bo‘lib ajratishingiz yoki xohlagan payt hamyonga qaytarishingiz mumkin.
              </p>
            </div>
            <button
              onClick={() => onOpenAllocate()}
              className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-black text-white hover:bg-emerald-500 transition cursor-pointer shrink-0 shadow-sm"
            >
              + Yangi Treyderga Ajratish
            </button>
          </div>

          {positions.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2">
              {positions.map((pos) => {
                const matchedPool = pools.find((p) => p.id === pos.pool_id);
                return (
                  <div key={pos.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-4 shadow-xs">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-[10px] font-black uppercase text-amber-800">
                          {pos.pool_type === 'MASTER' ? 'XF Master Fund' : 'Certified Trader Pool'}
                        </span>
                        <h4 className="text-base font-black text-slate-900">{pos.pool_name}</h4>
                        <span className="text-xs text-slate-600">Treyder: {pos.trader_name}</span>
                      </div>
                      {getStatusBadge(pos.pool_status)}
                    </div>

                    <div className="grid grid-cols-3 gap-2 rounded-xl bg-white border border-slate-200 p-3 text-xs shadow-xs">
                      <div>
                        <span className="text-[10px] text-slate-500 block">Joriy Qiymat</span>
                        <strong className="text-emerald-700 font-mono text-sm">${pos.current_value_usd}</strong>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-500 block">Units / NAV</span>
                        <strong className="text-slate-900 font-mono">{pos.units} / ${pos.current_nav}</strong>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-500 block">Sof Foyda</span>
                        <strong className="text-cyan-700 font-mono">+${pos.total_profit_earned_usd}</strong>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      <button
                        onClick={() => onOpenAllocate(matchedPool)}
                        className="flex-1 rounded-xl bg-emerald-50 border border-emerald-300 py-2 text-xs font-bold text-emerald-800 hover:bg-emerald-100 transition cursor-pointer"
                      >
                        + Qo‘shish
                      </button>
                      {parseFloat(pos.units) > 0 && (
                        <button
                          disabled={deallocatingPoolId === pos.pool_id || pos.pool_status !== 'ACTIVE'}
                          onClick={() => handleDeallocate(pos.pool_id, pos.pool_name, pos.current_value_usd)}
                          className="flex-1 flex items-center justify-center gap-1 rounded-xl bg-white border border-slate-300 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 transition disabled:opacity-40 cursor-pointer shadow-xs"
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
            <div className="py-8 text-center text-sm text-slate-500">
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
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-black text-slate-900">Kiritilgan Depozit So‘rovlari</h3>
            <button onClick={onOpenDeposit} className="text-xs font-bold text-emerald-700 hover:text-emerald-800 cursor-pointer">
              + Yangi depozit
            </button>
          </div>

          {deposits.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-bold uppercase text-slate-500">
                    <th className="py-3 px-4">Depozit ID</th>
                    <th className="py-3 px-4">Yo‘nalish</th>
                    <th className="py-3 px-4">Summa (USD)</th>
                    <th className="py-3 px-4">Berilgan Units</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Sana</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {deposits.map((dep) => (
                    <tr key={dep.id} className="hover:bg-slate-50">
                      <td className="py-3.5 px-4 font-mono font-bold text-slate-900">{dep.deposit_id}</td>
                      <td className="py-3.5 px-4 text-xs text-slate-600">
                        {dep.credit_to_wallet ? 'Asosiy Hamyon' : dep.target_pool_name || 'XF Master Pool'}
                      </td>
                      <td className="py-3.5 px-4 font-mono font-bold text-emerald-700">${dep.amount_usd}</td>
                      <td className="py-3.5 px-4 font-mono text-cyan-700">{dep.units_credited || '—'}</td>
                      <td className="py-3.5 px-4">{getStatusBadge(dep.status)}</td>
                      <td className="py-3.5 px-4 text-xs text-slate-500">{new Date(dep.created_at).toLocaleDateString('uz-UZ')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-slate-500 text-sm py-6 text-center">Hozircha depozitlar mavjud emas.</p>
          )}
        </div>
      )}

      {/* Tab 2: Withdrawals */}
      {activeTab === 'withdrawals' && (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-black text-slate-900">Pul Yechish So‘rovlari</h3>
            <button onClick={onOpenWithdraw} className="text-xs font-bold text-amber-700 hover:text-amber-800 cursor-pointer">
              + Pul yechish
            </button>
          </div>

          {withdrawals.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-bold uppercase text-slate-500">
                    <th className="py-3 px-4">So‘rov ID</th>
                    <th className="py-3 px-4">Manba</th>
                    <th className="py-3 px-4">Summa (USD)</th>
                    <th className="py-3 px-4">Qabul Karta</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Sana</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {withdrawals.map((wth) => (
                    <tr key={wth.id} className="hover:bg-slate-50">
                      <td className="py-3.5 px-4 font-mono font-bold text-slate-900">{wth.withdrawal_id}</td>
                      <td className="py-3.5 px-4 text-xs text-slate-600">
                        {wth.from_wallet ? 'Asosiy Hamyon' : wth.source_pool_name || 'XF Master'}
                      </td>
                      <td className="py-3.5 px-4 font-mono font-bold text-amber-800">${wth.amount_usd}</td>
                      <td className="py-3.5 px-4 font-mono text-slate-600">{wth.target_card_number}</td>
                      <td className="py-3.5 px-4">{getStatusBadge(wth.status)}</td>
                      <td className="py-3.5 px-4 text-xs text-slate-500">{new Date(wth.created_at).toLocaleDateString('uz-UZ')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-slate-500 text-sm py-6 text-center">Hozircha pul yechish so‘rovlari yo‘q.</p>
          )}
        </div>
      )}

      {/* Tab 3: Prop Exams */}
      {activeTab === 'prop' && (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 space-y-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-black text-slate-900">Mening Prop-Trading Imtihonlarim</h3>
              <p className="text-xs text-slate-600">
                100 000 so‘mlik to‘lov tasdiqlanganidan so‘ng, MT5 login va parollari bu yerda ko‘rinadi. Imtihondan o‘tganingizda Treyder Kabinetingiz ochiladi!
              </p>
            </div>
            <button onClick={onOpenProp} className="rounded-xl bg-amber-500 px-4 py-2 text-xs font-black text-slate-950 hover:bg-amber-400 transition cursor-pointer shadow-sm">
              + Imtihon topshirish
            </button>
          </div>

          {propExams.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {propExams.map((exam) => (
                <div key={exam.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-4 shadow-xs">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                    <span className="font-mono text-xs font-bold text-slate-600">{exam.exam_id}</span>
                    {getStatusBadge(exam.status)}
                  </div>

                  {(exam.status === 'ACTIVE' || exam.status === 'PASSED') && exam.mt5_login ? (
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 space-y-2">
                      <div className="flex items-center gap-2 text-xs font-bold text-emerald-800">
                        <KeyRound className="h-4 w-4" />
                        <span>Alpari MT5 Demo Hisob Ma'lumotlari:</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs pt-1 font-mono">
                        <div>
                          <span className="text-slate-500 block text-[10px]">Server:</span>
                          <strong className="text-slate-900">{exam.mt5_server}</strong>
                        </div>
                        <div>
                          <span className="text-slate-500 block text-[10px]">Demo Balans / Equity:</span>
                          <strong className="text-emerald-700">${parseFloat(exam.current_equity_usd || exam.demo_balance_usd).toFixed(0)}</strong>
                        </div>
                        <div>
                          <span className="text-slate-500 block text-[10px]">Login:</span>
                          <strong className="text-amber-800 text-sm">{exam.mt5_login}</strong>
                        </div>
                        <div>
                          <span className="text-slate-500 block text-[10px]">Parol:</span>
                          <strong className="text-amber-800 text-sm">{exam.mt5_password}</strong>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-xl bg-white border border-slate-200 p-3 text-xs text-slate-600">
                      To‘lovingiz tekshirilmoqda. Tasdiqlanishi bilan MT5 login va parollari bu yerga chiqadi.
                    </div>
                  )}

                  {exam.status === 'PASSED' && (
                    <button
                      onClick={() => setActiveTab('trader')}
                      className="w-full rounded-xl bg-emerald-600 py-2 text-xs font-black text-white hover:bg-emerald-500 transition cursor-pointer shadow-sm"
                    >
                      Treyder Kabinetimga O‘tish →
                    </button>
                  )}

                  <div className="grid grid-cols-3 gap-2 text-[11px] text-center pt-1 border-t border-slate-200">
                    <div>
                      <span className="text-slate-500 block">Target:</span>
                      <strong className="text-slate-900">{exam.target_profit_percent}%</strong>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Kunlik Limit:</span>
                      <strong className="text-rose-600">{exam.daily_loss_percent}%</strong>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Maksimal:</span>
                      <strong className="text-amber-800">{exam.max_loss_percent}%</strong>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-slate-500 text-sm py-6 text-center">
              Sizda hali prop imtihonlar yo‘q. 100 000 so‘m bilan sinovdan o‘ting!
            </p>
          )}
        </div>
      )}

      {/* Tab 4: Referral */}
      {activeTab === 'referral' && (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6 shadow-sm">
          <div className="max-w-2xl">
            <span className="text-xs font-black uppercase tracking-wider text-purple-700 bg-purple-50 px-2.5 py-1 rounded-full border border-purple-200">
              Hamkorlik Dasturi
            </span>
            <h3 className="text-2xl font-black text-slate-900 mt-2">Do‘stingiz Foydasidan 5% Doimiy Bonus</h3>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Sizning referal havolangiz orqali ro‘yxatdan o‘tgan do‘stingiz har safar sof foyda olganida, uning daromadidan <strong>5% sizning shaxsiy hamyoningizga avtomatik</strong> tushadi!
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 max-w-xl space-y-3">
            <span className="text-xs font-bold uppercase text-slate-700 block">Sizning Maxsus Taklif Havolangiz:</span>
            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={`${window.location.origin}/?ref=${user?.referral_code || ''}`}
                className="w-full rounded-xl border border-slate-300 bg-white py-2.5 px-3.5 text-xs text-slate-900 font-mono shadow-xs"
              />
              <button
                onClick={handleCopyReferral}
                className="flex items-center gap-1.5 rounded-xl bg-purple-600 hover:bg-purple-700 px-4 py-2.5 text-xs font-bold text-white transition shrink-0 cursor-pointer shadow-sm"
              >
                {copiedRef ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                <span>{copiedRef ? 'Nusxalandi' : 'Nusxa olish'}</span>
              </button>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-600 pt-1">
              <span>Referal kodi:</span>
              <strong className="text-purple-700 font-mono text-sm uppercase">{user?.referral_code}</strong>
            </div>
          </div>
        </div>
      )}

      {/* Tab 5: Ledger */}
      {activeTab === 'ledger' && (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4">
            <h3 className="text-lg font-black text-slate-900">Moliyaviy Tranzaksiyalar Jurnali (Double-Entry Ledger)</h3>
            <p className="text-xs text-slate-600">Hisobingizdagi har bir kirim, chiqim, ajratma va foyda taqsimoti.</p>
          </div>

          {ledger.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-bold uppercase text-slate-500">
                    <th className="py-3 px-4">Tranzaksiya</th>
                    <th className="py-3 px-4">Pool / Treyder</th>
                    <th className="py-3 px-4">Tafsilot</th>
                    <th className="py-3 px-4">Summa (USD)</th>
                    <th className="py-3 px-4">Qolgan Balans</th>
                    <th className="py-3 px-4">Vaqt</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {ledger.map((l) => (
                    <tr key={l.id} className="hover:bg-slate-50">
                      <td className="py-3.5 px-4 font-bold text-slate-900 text-xs">{l.tx_type}</td>
                      <td className="py-3.5 px-4 text-xs text-amber-800">{l.pool_name || 'Hamyon'}</td>
                      <td className="py-3.5 px-4 text-xs text-slate-600">{l.description}</td>
                      <td className="py-3.5 px-4 font-mono font-bold text-emerald-700">
                        {parseFloat(l.amount_usd) > 0 ? `+$${l.amount_usd}` : `$${l.amount_usd}`}
                      </td>
                      <td className="py-3.5 px-4 font-mono font-bold text-slate-900">${l.balance_after_usd}</td>
                      <td className="py-3.5 px-4 text-xs text-slate-500">{new Date(l.created_at).toLocaleString('uz-UZ')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-slate-500 text-sm py-6 text-center">Hozircha tranzaksiyalar jurnali bo‘sh.</p>
          )}
        </div>
      )}
    </div>
  );
};
