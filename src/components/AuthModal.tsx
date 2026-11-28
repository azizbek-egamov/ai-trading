import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useModalKeyEvents } from '../hooks/useModalKeyEvents';
import { useModalAnimation } from '../hooks/useModalAnimation';
import { formatUzbekPhone, cleanUzbekPhone, isValidUzbekPhone } from '../utils/phone';
import { api } from '../services/api';
import {
  X,
  Lock,
  Phone,
  User,
  Share2,
  AlertCircle,
  KeyRound,
  CheckCircle2,
  ArrowLeft,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  initialMode: 'login' | 'register';
  onClose: () => void;
  onOpenOferta?: () => void;
  onOpenOnboarding?: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  initialMode,
  onClose,
  onOpenOnboarding,
}) => {
  const { login, register } = useAuth();
  const [mode, setMode] = useState<'login' | 'register' | 'forgot'>(initialMode);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('+998 ');
  const [password, setPassword] = useState('');
  const [refCode, setRefCode] = useState('');
  
  // Forgot password states
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const { isRendered, triggerClose, backdropClasses, cardClasses } = useModalAnimation({
    isOpen,
    onClose,
  });

  useEffect(() => {
    setMode(initialMode);
    setError(null);
    setSuccessMessage(null);
    setOtpSent(false);
    if (!phone || phone.trim() === '+998' || phone.trim() === '') {
      setPhone('+998 ');
    }
  }, [initialMode, isOpen]);

  const modalRef = useModalKeyEvents<HTMLDivElement>({
    isOpen,
    onClose: triggerClose,
    enableEnterNavigation: true,
  });

  if (!isRendered) return null;

  const handleSendResetOTP = async () => {
    setError(null);
    if (!isValidUzbekPhone(phone)) {
      setError("Iltimos, telefon raqamini to‘liq kiriting (+998 XX XXX XX XX)");
      return;
    }
    setLoading(true);
    const rawPhone = cleanUzbekPhone(phone);
    try {
      const res = await api.post('/users/auth/send-otp/', {
        phone: rawPhone,
        purpose: 'RESET_PASSWORD'
      });
      setOtpSent(true);
      setSuccessMessage(res.data.message || "Tasdiqlash kodi telefoningizga yuborildi.");
      if (res.data.debug_otp) {
        setOtpCode(res.data.debug_otp);
      }
    } catch (err: any) {
      setError(err.response?.data?.error || "SMS yuborishda xatolik yuz berdi.");
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!otpCode || otpCode.length < 6) {
      setError("6 xonali tasdiqlash kodini kiriting.");
      return;
    }
    if (newPassword.length < 6) {
      setError("Yangi parol kamida 6 ta belgidan iborat bo‘lishi kerak.");
      return;
    }
    setLoading(true);
    const rawPhone = cleanUzbekPhone(phone);
    try {
      await api.post('/users/auth/reset-password/', {
        phone: rawPhone,
        code: otpCode,
        new_password: newPassword
      });
      setSuccessMessage("Parolingiz muvaffaqiyatli yangilandi! Endi yangi parol bilan kirishingiz mumkin.");
      setMode('login');
      setPassword(newPassword);
    } catch (err: any) {
      setError(err.response?.data?.error || "Parolni yangilashda xatolik yuz berdi.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (mode === 'forgot') {
      return handleResetPassword(e);
    }

    if (!isValidUzbekPhone(phone)) {
      setError("Iltimos, telefon raqamini to‘liq kiriting (+998 XX XXX XX XX)");
      return;
    }

    setLoading(true);
    const rawPhone = cleanUzbekPhone(phone);

    if (mode === 'login') {
      const res = await login(rawPhone, password);
      setLoading(false);
      if (res.success) {
        triggerClose();
      } else {
        setError(res.error || 'Kirishda xatolik yuz berdi.');
      }
    } else {
      const res = await register(fullName, rawPhone, password, refCode);
      setLoading(false);
      if (res.success) {
        triggerClose();
      } else {
        setError(res.error || 'Ro‘yxatdan o‘tishda xatolik yuz berdi.');
      }
    }
  };

  return (
    <div
      onClick={(e) => { if (e.target === e.currentTarget) triggerClose(); }}
      className={backdropClasses}
    >
      <div
        ref={modalRef}
        className={`${cardClasses} relative w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto`}
      >
        {/* Top ambient glow */}
        <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 h-36 w-80 rounded-full bg-emerald-500/10 blur-3xl" />
        
        {/* Close Button */}
        <button
          onClick={triggerClose}
          className="absolute right-5 top-5 text-slate-400 hover:text-slate-700 transition cursor-pointer p-1 rounded-lg hover:bg-slate-100"
          aria-label="Yopish"
        >
          <X className="h-5 w-5" />
        </button>

        {/* ============================================================== */}
        {/* HEADER: FORGOT PASSWORD HOLATIDA ALOHIDA SPATIOUS HEADER        */}
        {/* ============================================================== */}
        {mode === 'forgot' ? (
          <div className="mb-6 flex items-center justify-between pb-4 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-50 border border-amber-200 text-amber-600">
                <KeyRound className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-black text-slate-900">Parolni Tiklash</h3>
                <p className="text-xs text-slate-500">SMS orqali xavfsiz tiklash</p>
              </div>
            </div>
            
            <button
              type="button"
              onClick={() => { setMode('login'); setError(null); setSuccessMessage(null); }}
              className="text-xs font-bold text-slate-600 hover:text-slate-900 flex items-center gap-1.5 transition cursor-pointer px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-amber-600" />
              <span>Kirishga qaytish</span>
            </button>
          </div>
        ) : (
          /* ============================================================== */
          /* HEADER: LOGIN & REGISTER TABS (2 TA TUGMALI TOZA SEGMENTED TAB) */
          /* ============================================================== */
          <div className="grid grid-cols-2 p-1.5 bg-slate-100 rounded-2xl border border-slate-200 mb-6 gap-1">
            <button
              type="button"
              onClick={() => { setMode('login'); setError(null); setSuccessMessage(null); }}
              className={`py-2.5 text-center text-xs sm:text-sm font-black rounded-xl transition cursor-pointer ${
                mode === 'login'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
              }`}
            >
              Tizimga Kirish
            </button>
            <button
              type="button"
              onClick={() => {
                if (onOpenOnboarding) {
                  onClose();
                  onOpenOnboarding();
                } else {
                  setMode('register');
                  setError(null);
                  setSuccessMessage(null);
                }
              }}
              className={`py-2.5 text-center text-xs sm:text-sm font-black rounded-xl transition cursor-pointer ${
                mode === 'register'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
              }`}
            >
              Ro‘yxatdan O‘tish
            </button>
          </div>
        )}

        {/* Error Alert */}
        {error && (
          <div className="mb-4 flex items-center gap-2.5 rounded-xl bg-rose-50 border border-rose-200 p-3.5 text-xs text-rose-800 animate-fade-in">
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
            <span className="leading-relaxed">{error}</span>
          </div>
        )}

        {/* Success Alert */}
        {successMessage && (
          <div className="mb-4 flex items-center gap-2.5 rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 text-xs text-emerald-800 animate-fade-in">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
            <span className="leading-relaxed">{successMessage}</span>
          </div>
        )}

        {/* ============================================================== */}
        {/* 1. FORGOT PASSWORD FORM (KENG, BO'SH VA QULAY DIZAYN)          */}
        {/* ============================================================== */}
        {mode === 'forgot' ? (
          <form onSubmit={handleResetPassword} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-2">
                Telefon Raqamingiz:
              </label>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <div className="relative flex-1">
                  <Phone className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400 pointer-events-none" />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(formatUzbekPhone(e.target.value))}
                    placeholder="+998 90 123 45 67"
                    className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-10 pr-3 text-sm text-slate-900 font-mono tracking-wider font-bold focus:border-amber-500 focus:outline-none transition shadow-xs"
                  />
                </div>
                <button
                  type="button"
                  disabled={loading || otpSent}
                  onClick={handleSendResetOTP}
                  className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs font-bold text-amber-700 hover:bg-amber-100 transition disabled:opacity-50 cursor-pointer whitespace-nowrap shrink-0 shadow-xs flex items-center justify-center gap-1.5"
                >
                  {loading ? 'Yuborilmoqda...' : otpSent ? '✓ Kod yuborildi' : 'Kod olish'}
                </button>
              </div>
            </div>

            {otpSent && (
              <div className="space-y-4 pt-2 border-t border-slate-200 animate-fade-in">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-2">
                    SMS Tasdiqlash Kodi (6 xonali):
                  </label>
                  <div className="relative">
                    <KeyRound className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400 pointer-events-none" />
                    <input
                      type="text"
                      required
                      maxLength={6}
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                      placeholder="123456"
                      className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-10 pr-4 text-base text-slate-900 font-mono tracking-widest text-center font-bold focus:border-amber-500 focus:outline-none shadow-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-2">
                    Yangi Parol:
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400 pointer-events-none" />
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Kamida 6 ta belgi kiriting"
                      className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-400 focus:border-amber-500 focus:outline-none transition shadow-xs"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 py-3.5 text-sm font-black text-slate-950 shadow-md hover:from-amber-400 hover:to-amber-500 transition disabled:opacity-50 cursor-pointer"
                >
                  {loading ? 'Yangilanmoqda...' : 'Yangi Parolni Saqlash'}
                </button>
              </div>
            )}

            <div className="pt-2 text-center">
              <button
                type="button"
                onClick={() => { setMode('login'); setError(null); }}
                className="text-xs font-bold text-slate-600 hover:text-slate-900 transition cursor-pointer"
              >
                ← Kirish sahifasiga qaytish
              </button>
            </div>
          </form>
        ) : (
          /* ============================================================== */
          /* 2. LOGIN & REGISTER FORM                                       */
          /* ============================================================== */
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                  To‘liq Ism-Familiya:
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400 pointer-events-none" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Masalan: Sardorbek Vaisov"
                    className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-400 focus:border-emerald-600 focus:outline-none transition shadow-xs"
                  />
                </div>
              </div>
            )}

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold uppercase text-slate-700">
                  Telefon Raqam:
                </label>
                <span className="text-[10px] text-slate-500 font-mono">UZ (+998)</span>
              </div>
              <div className="relative">
                <Phone className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400 pointer-events-none" />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(formatUzbekPhone(e.target.value))}
                  placeholder="+998 90 123 45 67"
                  className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-10 pr-4 text-sm text-slate-900 font-mono tracking-wider font-bold focus:border-emerald-600 focus:outline-none transition shadow-xs"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold uppercase text-slate-700">
                  Parol:
                </label>
                {mode === 'login' && (
                  <button
                    type="button"
                    onClick={() => { setMode('forgot'); setError(null); }}
                    className="text-[11px] font-bold text-emerald-700 hover:underline cursor-pointer"
                  >
                    Parolni unutdingizmi?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400 pointer-events-none" />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Kamida 6 ta belgi"
                  className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-400 focus:border-emerald-600 focus:outline-none transition shadow-xs"
                />
              </div>
            </div>

            {mode === 'register' && (
              <>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                    Taklif (Referal) Kodi (Ixtiyoriy):
                  </label>
                  <div className="relative">
                    <Share2 className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400 pointer-events-none" />
                    <input
                      type="text"
                      value={refCode}
                      onChange={(e) => setRefCode(e.target.value)}
                      placeholder="Masalan: XF-JASUR-77"
                      className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-400 focus:border-emerald-600 focus:outline-none font-mono uppercase transition shadow-xs"
                    />
                  </div>
                </div>

                {/* TARGET="_BLANK" BILAN YANGI TABDA OCHILUVCHI OFERTA HAVOLASI */}
                <div className="pt-2 text-[11px] text-slate-600 leading-relaxed">
                  Ro‘yxatdan o‘tish orqali siz loyihaning{' '}
                  <a
                    href="/oferta"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-700 font-bold underline hover:text-emerald-800 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>Ommaviy oferta va shartlariga</span>
                    <ExternalLink className="h-3 w-3 inline text-emerald-700" />
                  </a>{' '}
                  rozilik bildirasiz.
                </div>
              </>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 py-3.5 text-sm font-black text-white shadow-md hover:from-emerald-500 hover:to-teal-600 transition disabled:opacity-50 mt-2 cursor-pointer"
            >
              {loading ? 'Bajarilmoqda...' : mode === 'login' ? 'Kabinetga Kirish' : 'Ro‘yxatdan O‘tish'}
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
