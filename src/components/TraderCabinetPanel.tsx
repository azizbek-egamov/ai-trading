import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { TraderCabinetData } from '../types';
import {
  TrendingUp,
  Users,
  DollarSign,
  Award,
  ShieldAlert,
  CheckCircle2,
  AlertCircle,
  Settings,
  Save,
  Zap,
  Clock
} from 'lucide-react';

interface TraderCabinetPanelProps {
  onOpenProp: () => void;
  onRefreshParent: () => void;
}

export const TraderCabinetPanel: React.FC<TraderCabinetPanelProps> = ({
  onOpenProp,
  onRefreshParent,
}) => {
  const [data, setData] = useState<TraderCabinetData | null>(null);
  const [loading, setLoading] = useState(true);

  // Trade Session Form
  const [grossProfit, setGrossProfit] = useState('50.00');
  const [dealTicket, setDealTicket] = useState('');
  const [notes, setNotes] = useState('');
  const [txMsg, setTxMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [submittingTrade, setSubmittingTrade] = useState(false);

  // Pool Profile Settings Form
  const [poolName, setPoolName] = useState('');
  const [tradingStyle, setTradingStyle] = useState('');
  const [riskLevel, setRiskLevel] = useState<'LOW' | 'MEDIUM' | 'HIGH'>('MEDIUM');
  const [description, setDescription] = useState('');
  const [minInvestment, setMinInvestment] = useState('10.00');
  const [mt5Login, setMt5Login] = useState('');
  const [mt5InvestorPass, setMt5InvestorPass] = useState('');
  const [mt5Server, setMt5Server] = useState('Alpari-MT5-Live');
  const [savingSettings, setSavingSettings] = useState(false);

  const loadCabinet = async () => {
    try {
      const res = await api.get('/invest/trader/cabinet/');
      setData(res.data);
      if (res.data.pool) {
        const p = res.data.pool;
        setPoolName(p.name || '');
        setTradingStyle(p.trading_style || '');
        setRiskLevel(p.risk_level || 'MEDIUM');
        setDescription(p.description || '');
        setMinInvestment(p.min_investment_usd || '10.00');
        setMt5Login(p.mt5_login || '');
        setMt5InvestorPass(p.mt5_investor_password || '');
        setMt5Server(p.mt5_server || 'Alpari-MT5-Live');
      }
    } catch (e) {
      console.error('Trader cabinet error:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCabinet();
  }, []);

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    setTxMsg(null);
    try {
      await api.patch('/invest/trader/cabinet/', {
        name: poolName,
        trading_style: tradingStyle,
        risk_level: riskLevel,
        description,
        min_investment_usd: minInvestment,
        mt5_login: mt5Login,
        mt5_investor_password: mt5InvestorPass,
        mt5_server: mt5Server,
      });
      setTxMsg({ type: 'ok', text: "Strategiya va MT5 ma'lumotlaringiz muvaffaqiyatli saqlandi!" });
      loadCabinet();
    } catch (err: any) {
      setTxMsg({ type: 'err', text: err.response?.data?.error || "Saqlashda xatolik." });
    } finally {
      setSavingSettings(false);
    }
  };

  const handleExecuteTrade = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittingTrade(true);
    setTxMsg(null);
    try {
      const res = await api.post('/invest/trader/execute-session/', {
        gross_profit_usd: grossProfit,
        deal_ticket: dealTicket.trim() || undefined,
        notes,
      });
      setTxMsg({
        type: 'ok',
        text: `Sessiya #${res.data.session_id} yopildi! Yangi NAV: $${res.data.nav_after}. Sizning ulushingiz: +$${res.data.trader_share_usd}`,
      });
      setDealTicket('');
      setNotes('');
      loadCabinet();
      onRefreshParent();
    } catch (err: any) {
      setTxMsg({ type: 'err', text: err.response?.data?.error || "Sessiyani kiritishda xatolik." });
    } finally {
      setSubmittingTrade(false);
    }
  };

  if (loading) {
    return <div className="py-10 text-center text-sm text-slate-500">Treyder kabineti yuklanmoqda...</div>;
  }

  if (!data?.has_pool || !data.pool) {
    return (
      <div className="rounded-3xl border border-amber-200 bg-white p-8 text-center space-y-4 shadow-sm">
        <div className="h-12 w-12 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center mx-auto text-amber-700">
          <Zap className="h-6 w-6" />
        </div>
        <h3 className="text-xl font-black text-slate-900">Hali Sertifikatlangan Treyder Pool Mavjud Emas</h3>
        <p className="text-sm text-slate-600 max-w-xl mx-auto">
          100 000 so‘mlik Prop-Trading imtihonidan muvaffaqiyatli o‘tsangiz (9% target), sizning shaxsiy Treyder Kabinetingiz avtomatik ochiladi va investorlar mablag‘ini boshqara olasiz.
        </p>
        <button
          onClick={onOpenProp}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 px-5 py-3 text-xs font-black text-slate-950 hover:from-amber-400 hover:to-amber-500 transition cursor-pointer shadow-sm"
        >
          <Zap className="h-4 w-4" />
          <span>100 000 so‘mlik Imtihonga Yozilish</span>
        </button>
      </div>
    );
  }

  const pool = data.pool;

  return (
    <div className="space-y-6">
      {/* Status Banner */}
      <div
        className={`rounded-2xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs ${
          pool.status === 'ACTIVE'
            ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
            : pool.status === 'PENDING_APPROVAL'
            ? 'border-amber-200 bg-amber-50 text-amber-800'
            : 'border-rose-200 bg-rose-50 text-rose-800'
        }`}
      >
        <div className="flex items-center gap-3 text-xs font-bold">
          {pool.status === 'ACTIVE' ? (
            <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
          ) : pool.status === 'PENDING_APPROVAL' ? (
            <Clock className="h-5 w-5 text-amber-600 shrink-0" />
          ) : (
            <ShieldAlert className="h-5 w-5 text-rose-600 shrink-0" />
          )}
          <span>
            {pool.status === 'ACTIVE' && "Treyder Pool FAOL! Investorlar sizga mablag‘ ajratishi va siz savdo natijalarini kiritishingiz mumkin."}
            {pool.status === 'PENDING_APPROVAL' && "Pool yaratilgan va Katta Admin tasdig‘ini kutmoqda. Hozir strategiya tavsifi va MT5 investor parolingizni to‘ldirib qo‘ying."}
            {pool.status === 'FROZEN' && "Treyder Pool Katta Admin tomonidan vaqtincha MUZLATILGAN."}
            {pool.status === 'SUSPENDED' && "Treyder Pool Katta Admin tomonidan YOPILGAN."}
          </span>
        </div>
        <span className="rounded-full bg-white border border-slate-200 px-3 py-1 text-[10px] font-black uppercase font-mono shadow-xs">
          {pool.status}
        </span>
      </div>

      {txMsg && (
        <div
          className={`rounded-2xl border p-4 text-xs font-bold flex items-center gap-2 ${
            txMsg.type === 'ok'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
              : 'border-rose-200 bg-rose-50 text-rose-800'
          }`}
        >
          {txMsg.type === 'ok' ? <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" /> : <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />}
          <span>{txMsg.text}</span>
        </div>
      )}

      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <span className="text-[10px] font-bold uppercase text-slate-500 flex items-center justify-between">
            <span>Boshqarilayotgan Kapital</span>
            <DollarSign className="h-4 w-4 text-emerald-600" />
          </span>
          <strong className="text-2xl font-black text-slate-900 font-mono mt-2 block">
            ${Number(pool.total_equity_usd).toLocaleString()}
          </strong>
          <span className="text-[11px] text-slate-500 font-mono">Limit: ${Number(pool.max_equity_cap_usd).toLocaleString()}</span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <span className="text-[10px] font-bold uppercase text-slate-500 flex items-center justify-between">
            <span>Pool NAV & HWM</span>
            <TrendingUp className="h-4 w-4 text-amber-600" />
          </span>
          <strong className="text-2xl font-black text-amber-800 font-mono mt-2 block">${pool.current_nav}</strong>
          <span className="text-[11px] text-slate-500 font-mono">HWM: ${pool.nav_high_water_mark}</span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <span className="text-[10px] font-bold uppercase text-slate-500 flex items-center justify-between">
            <span>Mening Investorlarim</span>
            <Users className="h-4 w-4 text-blue-600" />
          </span>
          <strong className="text-2xl font-black text-slate-900 font-mono mt-2 block">{pool.total_investors_count} ta</strong>
          <span className="text-[11px] text-slate-500 font-mono">{pool.total_units} Units</span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <span className="text-[10px] font-bold uppercase text-slate-500 flex items-center justify-between">
            <span>Treyder Komissiyam ({pool.trader_fee_percent}%)</span>
            <Award className="h-4 w-4 text-purple-600" />
          </span>
          <strong className="text-2xl font-black text-emerald-700 font-mono mt-2 block">
            +${pool.total_trader_earned_usd}
          </strong>
          <span className="text-[11px] text-slate-500">Hamyoningizga tushadi</span>
        </div>
      </div>

      {/* Main Grid: Trade Entry + Strategy Settings */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* 1. Execute Session */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 space-y-4 shadow-sm">
          <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-emerald-600" />
            <span>Savdo Natijasini Kiritish ({pool.xf_fee_percent}% XF / {pool.trader_fee_percent}% Siz / 50% Inv)</span>
          </h3>

          <form onSubmit={handleExecuteTrade} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Yalpi Foyda / Zarar (USD):</label>
              <input
                type="number"
                step="0.01"
                required
                disabled={pool.status !== 'ACTIVE' || !pool.is_trading_enabled}
                value={grossProfit}
                onChange={(e) => setGrossProfit(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white py-2.5 px-4 text-sm font-mono font-bold text-slate-900 focus:border-emerald-600 focus:outline-none disabled:opacity-50 shadow-xs"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">MT5 Deal Ticket:</label>
                <input
                  type="text"
                  value={dealTicket}
                  onChange={(e) => setDealTicket(e.target.value)}
                  placeholder="Masalan: 774190"
                  className="w-full rounded-xl border border-slate-300 bg-white py-2.5 px-3 text-xs font-mono text-slate-900 shadow-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Izoh:</label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="XAUUSD Buy"
                  className="w-full rounded-xl border border-slate-300 bg-white py-2.5 px-3 text-xs text-slate-900 shadow-xs"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submittingTrade || pool.status !== 'ACTIVE' || !pool.is_trading_enabled}
              className="w-full rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 py-3 text-xs font-black text-white hover:from-emerald-500 hover:to-teal-600 transition disabled:opacity-40 cursor-pointer shadow-sm"
            >
              {submittingTrade ? 'Taqsimlanmoqda...' : 'Sessiyani Yakunlash va Taqsimlash'}
            </button>
          </form>
        </div>

        {/* 2. Strategy & MT5 Settings */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 space-y-4 shadow-sm">
          <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
            <Settings className="h-5 w-5 text-amber-600" />
            <span>Strategiya & Shaffoflik Sozlamalari</span>
          </h3>

          <form onSubmit={handleSaveSettings} className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-700 mb-1">Pool Nomi:</label>
                <input
                  type="text"
                  value={poolName}
                  onChange={(e) => setPoolName(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white py-2 px-3 text-xs font-bold text-slate-900 shadow-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-700 mb-1">Risk Darajasi:</label>
                <select
                  value={riskLevel}
                  onChange={(e) => setRiskLevel(e.target.value as any)}
                  className="w-full rounded-xl border border-slate-300 bg-white py-2 px-3 text-xs font-bold text-slate-900 shadow-xs"
                >
                  <option value="LOW">LOW (Past Risk)</option>
                  <option value="MEDIUM">MEDIUM (O‘rta Risk)</option>
                  <option value="HIGH">HIGH (Yuqori Risk)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-700 mb-1">Savdo Uslubi:</label>
                <input
                  type="text"
                  value={tradingStyle}
                  onChange={(e) => setTradingStyle(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white py-2 px-3 text-xs text-slate-900 shadow-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-700 mb-1">Minimal Sarmoya ($):</label>
                <input
                  type="number"
                  step="1"
                  value={minInvestment}
                  onChange={(e) => setMinInvestment(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white py-2 px-3 text-xs font-mono text-slate-900 shadow-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-700 mb-1">Strategiya Tavsifi:</label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white py-2 px-3 text-xs text-slate-900 shadow-xs"
              />
            </div>

            <div className="grid grid-cols-3 gap-2">
              <input
                type="text"
                placeholder="MT5 Login"
                value={mt5Login}
                onChange={(e) => setMt5Login(e.target.value)}
                className="rounded-xl border border-slate-300 bg-white py-2 px-3 text-xs font-mono text-slate-900 shadow-xs"
              />
              <input
                type="text"
                placeholder="Investor Parol"
                value={mt5InvestorPass}
                onChange={(e) => setMt5InvestorPass(e.target.value)}
                className="rounded-xl border border-slate-300 bg-white py-2 px-3 text-xs font-mono text-slate-900 shadow-xs"
              />
              <input
                type="text"
                placeholder="Server"
                value={mt5Server}
                onChange={(e) => setMt5Server(e.target.value)}
                className="rounded-xl border border-slate-300 bg-white py-2 px-3 text-xs text-slate-900 shadow-xs"
              />
            </div>

            <button
              type="submit"
              disabled={savingSettings}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 py-2.5 text-xs font-black text-slate-950 hover:from-amber-400 hover:to-amber-500 transition cursor-pointer shadow-sm"
            >
              <Save className="h-4 w-4" />
              <span>{savingSettings ? 'Saqlanmoqda...' : 'Sozlamalarni Saqlash'}</span>
            </button>
          </form>
        </div>
      </div>

      {/* Investors in Trader's Pool */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-base font-black text-slate-900 mb-4">Sizga Mablag‘ Ajratgan Investorlar ({data.investors.length})</h3>
        {data.investors.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs whitespace-nowrap">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 uppercase font-bold">
                  <th className="py-3 px-4">Investor</th>
                  <th className="py-3 px-4">Units</th>
                  <th className="py-3 px-4">Joriy Qiymat ($)</th>
                  <th className="py-3 px-4">Pool Ulushi (%)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.investors.map((inv, i) => (
                  <tr key={i} className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-bold text-slate-900">{inv.investor_label}</td>
                    <td className="py-3 px-4 font-mono text-slate-600">{inv.units}</td>
                    <td className="py-3 px-4 font-mono font-bold text-emerald-700">${inv.current_value_usd}</td>
                    <td className="py-3 px-4 font-mono text-amber-800">{inv.share_percent}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-xs text-slate-500 py-4 text-center">Hozircha sizning strategiyangizga sarmoya ajratgan investor yo‘q.</p>
        )}
      </div>
    </div>
  );
};
