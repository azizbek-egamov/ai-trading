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
        deal_ticket: dealTicket,
        notes,
      });
      setTxMsg({
        type: 'ok',
        text: `Sessiya muvaffaqiyatli yakunlandi! Sizga +$${res.data.trader_cut_usd} sof komissiya shaxsiy hamyoningizga o‘tkazildi. Yangi NAV: $${res.data.new_nav}`,
      });
      setGrossProfit('50.00');
      setDealTicket('');
      setNotes('');
      loadCabinet();
      onRefreshParent();
    } catch (err: any) {
      setTxMsg({ type: 'err', text: err.response?.data?.error || "Savdo natijasini kiritishda xatolik." });
    } finally {
      setSubmittingTrade(false);
    }
  };

  if (loading) {
    return (
      <div className="ld-card !rounded-3xl p-12 text-center text-xs font-mono text-[#8fa2c6]">
        Treyder kabineti ma'lumotlari yuklanmoqda...
      </div>
    );
  }

  if (!data?.has_pool || !data?.pool) {
    return (
      <div className="ld-card !rounded-3xl p-8 sm:p-12 text-center space-y-4">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400/15 border border-amber-400/35 text-amber-300">
          <Award className="h-7 w-7" />
        </div>
        <h3 className="text-xl font-bold text-white font-display">Treyder Kabineti Hali Faollashtirilmagan</h3>
        <p className="text-xs sm:text-sm text-[#8fa2c6] max-w-md mx-auto font-sans">
          Treyder sifatida o‘z sarmoya fondingizni ochish va investorlar mablag‘ini boshqarish uchun avval 100 000 so‘mlik Prop Imtihondan o‘tishingiz kerak.
        </p>
        <button
          onClick={onOpenProp}
          className="ld-btn !py-2.5 !px-6 text-xs font-bold cursor-pointer font-sans"
        >
          100 000 so‘mlik Imtihonga Yozilish
        </button>
      </div>
    );
  }

  const pool = data.pool;

  return (
    <div className="space-y-6 text-[#eaf2ff]">
      {/* Status Banner */}
      <div
        className={`rounded-2xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md ${
          pool.status === 'ACTIVE'
            ? 'border-emerald-400/30 bg-[#091f1c] text-emerald-300'
            : pool.status === 'PENDING_APPROVAL'
            ? 'border-amber-400/30 bg-[#1e1a14] text-amber-300'
            : 'border-rose-400/30 bg-[#241216] text-rose-300'
        }`}
      >
        <div className="flex items-center gap-3 text-xs font-sans">
          {pool.status === 'ACTIVE' ? (
            <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
          ) : pool.status === 'PENDING_APPROVAL' ? (
            <Clock className="h-5 w-5 text-amber-400 shrink-0" />
          ) : (
            <ShieldAlert className="h-5 w-5 text-rose-400 shrink-0" />
          )}
          <span>
            {pool.status === 'ACTIVE' && "Treyder Pool FAOL! Investorlar sizga mablag‘ ajratishi va siz savdo natijalarini kiritishingiz mumkin."}
            {pool.status === 'PENDING_APPROVAL' && "Pool yaratilgan va Katta Admin tasdig‘ini kutmoqda. Hozir strategiya tavsifi va MT5 investor parolingizni to‘ldirib qo‘ying."}
            {pool.status === 'FROZEN' && "Treyder Pool Katta Admin tomonidan vaqtincha MUZLATILGAN."}
            {pool.status === 'SUSPENDED' && "Treyder Pool Katta Admin tomonidan YOPILGAN."}
          </span>
        </div>
        <span className="rounded-full bg-[#080e1e] border border-[rgba(120,180,255,0.2)] px-3 py-1 text-[10px] font-mono font-bold uppercase text-[#3fe0ff] shadow-inner">
          {pool.status}
        </span>
      </div>

      {txMsg && (
        <div
          className={`rounded-2xl border p-4 text-xs font-mono font-bold flex items-center gap-2.5 ${
            txMsg.type === 'ok'
              ? 'border-emerald-400/30 bg-emerald-500/15 text-emerald-300'
              : 'border-rose-400/30 bg-rose-500/15 text-rose-300'
          }`}
        >
          {txMsg.type === 'ok' ? <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" /> : <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />}
          <span>{txMsg.text}</span>
        </div>
      )}

      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="ld-card !rounded-2xl !p-5">
          <span className="text-[10px] font-mono font-bold uppercase text-[#8fa2c6] flex items-center justify-between">
            <span>Boshqarilayotgan Kapital</span>
            <DollarSign className="h-4 w-4 text-[#3fe0ff]" />
          </span>
          <strong className="text-2xl font-bold text-white font-mono mt-2 block">
            ${Number(pool.total_equity_usd).toLocaleString()}
          </strong>
          <span className="text-[11px] text-[#5e6f92] font-mono">Limit: ${Number(pool.max_equity_cap_usd).toLocaleString()}</span>
        </div>

        <div className="ld-card !rounded-2xl !p-5">
          <span className="text-[10px] font-mono font-bold uppercase text-[#8fa2c6] flex items-center justify-between">
            <span>Pool NAV & HWM</span>
            <TrendingUp className="h-4 w-4 text-amber-400" />
          </span>
          <strong className="text-2xl font-bold text-amber-300 font-mono mt-2 block">${pool.current_nav}</strong>
          <span className="text-[11px] text-[#5e6f92] font-mono">HWM: ${pool.nav_high_water_mark}</span>
        </div>

        <div className="ld-card !rounded-2xl !p-5">
          <span className="text-[10px] font-mono font-bold uppercase text-[#8fa2c6] flex items-center justify-between">
            <span>Mening Investorlarim</span>
            <Users className="h-4 w-4 text-[#3d95ff]" />
          </span>
          <strong className="text-2xl font-bold text-white font-mono mt-2 block">{pool.total_investors_count} ta</strong>
          <span className="text-[11px] text-[#5e6f92] font-mono">{pool.total_units} Units</span>
        </div>

        <div className="ld-card !rounded-2xl !p-5">
          <span className="text-[10px] font-mono font-bold uppercase text-[#8fa2c6] flex items-center justify-between">
            <span>Treyder Komissiyam ({pool.trader_fee_percent}%)</span>
            <Award className="h-4 w-4 text-emerald-400" />
          </span>
          <strong className="text-2xl font-bold text-emerald-400 font-mono mt-2 block">
            +${pool.total_trader_earned_usd}
          </strong>
          <span className="text-[11px] text-[#5e6f92] font-sans">Hamyoningizga tushadi</span>
        </div>
      </div>

      {/* Main Grid: Trade Entry + Strategy Settings */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* 1. Execute Session */}
        <div className="ld-card !rounded-3xl !p-6 space-y-4 shadow-2xl">
          <h3 className="text-base font-bold text-white flex items-center gap-2 font-display">
            <TrendingUp className="h-5 w-5 text-emerald-400" />
            <span>Savdo Natijasini Kiritish ({pool.xf_fee_percent}% XF / {pool.trader_fee_percent}% Siz / 50% Inv)</span>
          </h3>

          <form onSubmit={handleExecuteTrade} className="space-y-4">
            <div>
              <label className="block text-xs font-mono font-bold uppercase text-[#8fa2c6] mb-1">Yalpi Foyda / Zarar (USD):</label>
              <input
                type="number"
                step="0.01"
                required
                disabled={pool.status !== 'ACTIVE' || !pool.is_trading_enabled}
                value={grossProfit}
                onChange={(e) => setGrossProfit(e.target.value)}
                className="w-full rounded-xl border border-[rgba(120,180,255,0.18)] bg-[#070e1e] py-2.5 px-4 text-sm font-mono font-bold text-white focus:border-[#3fe0ff] focus:outline-none disabled:opacity-50 shadow-inner"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-mono font-bold uppercase text-[#8fa2c6] mb-1">MT5 Deal Ticket:</label>
                <input
                  type="text"
                  value={dealTicket}
                  onChange={(e) => setDealTicket(e.target.value)}
                  placeholder="Masalan: 774190"
                  className="w-full rounded-xl border border-[rgba(120,180,255,0.18)] bg-[#070e1e] py-2.5 px-3 text-xs font-mono text-white shadow-inner"
                />
              </div>
              <div>
                <label className="block text-xs font-mono font-bold uppercase text-[#8fa2c6] mb-1">Izoh:</label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="XAUUSD Buy"
                  className="w-full rounded-xl border border-[rgba(120,180,255,0.18)] bg-[#070e1e] py-2.5 px-3 text-xs text-white shadow-inner font-sans"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submittingTrade || pool.status !== 'ACTIVE' || !pool.is_trading_enabled}
              className="ld-btn w-full !py-3 text-xs font-bold tracking-wide transition disabled:opacity-40 cursor-pointer font-sans"
            >
              {submittingTrade ? 'Taqsimlanmoqda...' : 'Sessiyani Yakunlash va Taqsimlash'}
            </button>
          </form>
        </div>

        {/* 2. Strategy & MT5 Settings */}
        <div className="ld-card !rounded-3xl !p-6 space-y-4 shadow-2xl">
          <h3 className="text-base font-bold text-white flex items-center gap-2 font-display">
            <Settings className="h-5 w-5 text-amber-400" />
            <span>Strategiya & Shaffoflik Sozlamalari</span>
          </h3>

          <form onSubmit={handleSaveSettings} className="space-y-3 font-sans">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-mono font-bold uppercase text-[#8fa2c6] mb-1">Pool Nomi:</label>
                <input
                  type="text"
                  value={poolName}
                  onChange={(e) => setPoolName(e.target.value)}
                  className="w-full rounded-xl border border-[rgba(120,180,255,0.18)] bg-[#070e1e] py-2 px-3 text-xs font-bold text-white shadow-inner font-display"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono font-bold uppercase text-[#8fa2c6] mb-1">Risk Darajasi:</label>
                <select
                  value={riskLevel}
                  onChange={(e) => setRiskLevel(e.target.value as any)}
                  className="w-full rounded-xl border border-[rgba(120,180,255,0.18)] bg-[#070e1e] py-2 px-3 text-xs font-bold text-white shadow-inner font-mono"
                >
                  <option value="LOW" className="bg-[#091122]">LOW (Past Risk)</option>
                  <option value="MEDIUM" className="bg-[#091122]">MEDIUM (O‘rta Risk)</option>
                  <option value="HIGH" className="bg-[#091122]">HIGH (Yuqori Risk)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-mono font-bold uppercase text-[#8fa2c6] mb-1">Savdo Uslubi:</label>
                <input
                  type="text"
                  value={tradingStyle}
                  onChange={(e) => setTradingStyle(e.target.value)}
                  className="w-full rounded-xl border border-[rgba(120,180,255,0.18)] bg-[#070e1e] py-2 px-3 text-xs text-white shadow-inner"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono font-bold uppercase text-[#8fa2c6] mb-1">Minimal Sarmoya ($):</label>
                <input
                  type="number"
                  step="1"
                  value={minInvestment}
                  onChange={(e) => setMinInvestment(e.target.value)}
                  className="w-full rounded-xl border border-[rgba(120,180,255,0.18)] bg-[#070e1e] py-2 px-3 text-xs font-mono text-white shadow-inner"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-mono font-bold uppercase text-[#8fa2c6] mb-1">Strategiya Tavsifi:</label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full rounded-xl border border-[rgba(120,180,255,0.18)] bg-[#070e1e] py-2 px-3 text-xs text-white shadow-inner"
              />
            </div>

            <div className="grid grid-cols-3 gap-2">
              <input
                type="text"
                placeholder="MT5 Login"
                value={mt5Login}
                onChange={(e) => setMt5Login(e.target.value)}
                className="rounded-xl border border-[rgba(120,180,255,0.18)] bg-[#070e1e] py-2 px-3 text-xs font-mono text-white shadow-inner"
              />
              <input
                type="text"
                placeholder="Investor Parol"
                value={mt5InvestorPass}
                onChange={(e) => setMt5InvestorPass(e.target.value)}
                className="rounded-xl border border-[rgba(120,180,255,0.18)] bg-[#070e1e] py-2 px-3 text-xs font-mono text-white shadow-inner"
              />
              <input
                type="text"
                placeholder="Server"
                value={mt5Server}
                onChange={(e) => setMt5Server(e.target.value)}
                className="rounded-xl border border-[rgba(120,180,255,0.18)] bg-[#070e1e] py-2 px-3 text-xs text-white shadow-inner font-mono"
              />
            </div>

            <button
              type="submit"
              disabled={savingSettings}
              className="w-full flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 py-2.5 text-xs font-bold text-slate-950 hover:from-amber-400 hover:to-amber-500 transition cursor-pointer shadow-[0_10px_25px_rgba(245,158,11,0.25)]"
            >
              <Save className="h-4 w-4" />
              <span>{savingSettings ? 'Saqlanmoqda...' : 'Sozlamalarni Saqlash'}</span>
            </button>
          </form>
        </div>
      </div>

      {/* Investors in Trader's Pool */}
      <div className="ld-card !rounded-3xl !p-6 shadow-2xl">
        <h3 className="text-base font-bold text-white font-display mb-4">Sizga Mablag‘ Ajratgan Investorlar ({data.investors.length})</h3>
        {data.investors.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs whitespace-nowrap">
              <thead>
                <tr className="border-b border-[rgba(120,180,255,0.12)] text-[#8fa2c6] uppercase font-mono font-bold">
                  <th className="py-3 px-4">Investor</th>
                  <th className="py-3 px-4">Units</th>
                  <th className="py-3 px-4">Joriy Qiymat ($)</th>
                  <th className="py-3 px-4">Pool Ulushi (%)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[rgba(120,180,255,0.08)] font-mono">
                {data.investors.map((inv, i) => (
                  <tr key={i} className="hover:bg-[#101b38]/50 transition">
                    <td className="py-3 px-4 font-bold text-white font-sans">{inv.investor_label}</td>
                    <td className="py-3 px-4 text-[#cad8f0]">{inv.units}</td>
                    <td className="py-3 px-4 font-bold text-emerald-400">${inv.current_value_usd}</td>
                    <td className="py-3 px-4 text-amber-300">{inv.share_percent}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-xs text-[#8fa2c6] py-4 text-center font-sans">Hozircha sizning strategiyangizga sarmoya ajratgan investor yo‘q.</p>
        )}
      </div>
    </div>
  );
};
