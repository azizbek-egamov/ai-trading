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
  const [refCode, setRefCode] = useState(() => localStorage.getItem('xf_ref') || '');
  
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
    const storedRef = localStorage.getItem('xf_ref') || '';
    if (storedRef) setRefCode(storedRef);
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
    setSuccessMessage(null);

    if (!otpCode || otpCode.length < 6) {
      setError("Iltimos, 6 xonali SMS kodini to‘liq kiriting.");
      return;
    }

    if (!newPassword || newPassword.length < 6) {
      setError("Yangi parol kamida 6 ta belgidan iborat bo‘lishi kerak.");
      return;
    }

    setLoading(true);
    const rawPhone = cleanUzbekPhone(phone);

    try {
      const res = await api.post('/users/auth/reset-password/', {
        phone: rawPhone,
        otp_code: otpCode,
        new_password: newPassword,
      });

      setSuccessMessage(res.data.message || "Parolingiz muvaffaqiyatli yangilandi! Endi yangi parol bilan kirishingiz mumkin.");
      setTimeout(() => {
        setMode('login');
        setPassword('');
        setError(null);
        setSuccessMessage(null);
        setOtpSent(false);
        setOtpCode('');
        setNewPassword('');
      }, 2000);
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
        className={`${cardClasses} relative w-full max-w-lg rounded-3xl border border-[rgba(120,180,255,0.25)] bg-[#091122]/95 backdrop-blur-2xl p-5 sm:p-7 md:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.8)] max-h-[92vh] overflow-y-auto text-[#eaf2ff] my-auto`}
      >
        {/* Top ambient glow */}
        <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 h-36 w-80 rounded-full bg-[#3fe0ff]/10 blur-3xl" />
        
        {/* Close Button */}
        <button
          onClick={triggerClose}
          className="absolute right-4 top-4 sm:right-5 sm:top-5 text-[#8fa2c6] hover:text-white transition cursor-pointer p-2 rounded-xl hover:bg-[#121c38] z-20"
          aria-label="Yopish"
        >
          <X className="h-5 w-5" />
        </button>

        {/* ============================================================== */}
        {/* HEADER: FORGOT PASSWORD HOLATIDA ALOHIDA SPATIOUS HEADER        */}
        {/* ============================================================== */}
        {mode === 'forgot' ? (
          <div className="mb-6 flex items-center justify-between pb-4 border-b border-[rgba(120,180,255,0.15)]">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-400/15 border border-amber-400/35 text-amber-300">
                <KeyRound className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-white font-display">Parolni Tiklash</h3>
                <p className="text-xs text-[#8fa2c6] font-sans">SMS orqali xavfsiz tiklash</p>
              </div>
            </div>
            
            <button
              type="button"
              onClick={() => { setMode('login'); setError(null); setSuccessMessage(null); }}
              className="text-xs font-mono font-bold text-[#cad8f0] hover:text-white flex items-center gap-1.5 transition cursor-pointer px-3 py-1.5 rounded-xl border border-[rgba(120,180,255,0.2)] bg-[#0e172e] hover:bg-[#152342]"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-amber-400" />
              <span>Kirishga qaytish</span>
            </button>
          </div>
        ) : (
          /* ============================================================== */
          /* HEADER: LOGIN & REGISTER TABS (2 TA TUGMALI TOZA SEGMENTED TAB) */
          /* ============================================================== */
          <div className="grid grid-cols-2 p-1.5 bg-[#060b17] rounded-2xl border border-[rgba(120,180,255,0.18)] mb-6 gap-1">
            <button
              type="button"
              onClick={() => { setMode('login'); setError(null); setSuccessMessage(null); }}
              className={`py-2.5 text-center text-xs sm:text-sm font-bold rounded-xl transition cursor-pointer font-sans whitespace-nowrap truncate ${
                mode === 'login'
                  ? 'bg-[#3d95ff] text-white shadow-[0_0_20px_rgba(61,149,255,0.4)]'
                  : 'text-[#8fa2c6] hover:text-white hover:bg-[#101b38]'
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
              className={`py-2.5 text-center text-xs sm:text-sm font-bold rounded-xl transition cursor-pointer font-sans whitespace-nowrap truncate ${
                mode === 'register'
                  ? 'bg-[#3d95ff] text-white shadow-[0_0_20px_rgba(61,149,255,0.4)]'
                  : 'text-[#8fa2c6] hover:text-white hover:bg-[#101b38]'
              }`}
            >
              Ro‘yxatdan O‘tish
            </button>
          </div>
        )}

        {/* Error Alert */}
        {error && (
          <div className="mb-4 flex items-center gap-2.5 rounded-xl bg-rose-500/15 border border-rose-400/30 p-3.5 text-xs text-rose-300 animate-fade-in font-sans">
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
            <span className="leading-relaxed">{error}</span>
          </div>
        )}

        {/* Success Alert */}
        {successMessage && (
          <div className="mb-4 flex items-center gap-2.5 rounded-xl bg-emerald-500/15 border border-emerald-400/30 p-3.5 text-xs text-emerald-300 animate-fade-in font-sans">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
            <span className="leading-relaxed">{successMessage}</span>
          </div>
        )}

        {/* ============================================================== */}
        {/* 1. FORGOT PASSWORD FORM                                        */}
        {/* ============================================================== */}
        {mode === 'forgot' ? (
          <form onSubmit={handleResetPassword} className="space-y-4">
            <div>
              <label className="block text-xs font-mono font-bold uppercase text-[#8fa2c6] mb-2">
                Telefon Raqamingiz:
              </label>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <div className="relative flex-1">
                  <Phone className="absolute left-3.5 top-3.5 h-4 w-4 text-[#5e6f92] pointer-events-none" />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(formatUzbekPhone(e.target.value))}
                    placeholder="+998 90 123 45 67"
                    className="w-full rounded-xl border border-[rgba(120,180,255,0.18)] bg-[#070e1e] py-3 pl-10 pr-3 text-sm text-white font-mono tracking-wider font-bold focus:border-[#3fe0ff] focus:outline-none transition shadow-inner"
                  />
                </div>
                <button
                  type="button"
                  disabled={loading || otpSent}
                  onClick={handleSendResetOTP}
                  className="rounded-xl border border-amber-400/35 bg-amber-400/15 px-4 py-3 text-xs font-mono font-bold text-amber-300 hover:bg-amber-400/25 transition disabled:opacity-50 cursor-pointer whitespace-nowrap shrink-0 shadow-xs flex items-center justify-center gap-1.5"
                >
                  {loading ? 'Yuborilmoqda...' : otpSent ? '✓ Kod yuborildi' : 'Kod olish'}
                </button>
              </div>
            </div>

            {otpSent && (
              <div className="space-y-4 pt-3 border-t border-[rgba(120,180,255,0.15)] animate-fade-in">
                <div>
                  <label className="block text-xs font-mono font-bold uppercase text-[#8fa2c6] mb-2">
                    SMS Tasdiqlash Kodi (6 xonali):
                  </label>
                  <div className="relative">
                    <KeyRound className="absolute left-3.5 top-3.5 h-4 w-4 text-[#5e6f92] pointer-events-none" />
                    <input
                      type="text"
                      required
                      maxLength={6}
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                      placeholder="123456"
                      className="w-full rounded-xl border border-[rgba(120,180,255,0.18)] bg-[#070e1e] py-3 pl-10 pr-4 text-base text-white font-mono tracking-widest text-center font-bold focus:border-[#3fe0ff] focus:outline-none shadow-inner"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold uppercase text-[#8fa2c6] mb-2">
                    Yangi Parol:
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-3.5 h-4 w-4 text-[#5e6f92] pointer-events-none" />
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Kamida 6 ta belgi kiriting"
                      className="w-full rounded-xl border border-[rgba(120,180,255,0.18)] bg-[#070e1e] py-3 pl-10 pr-4 text-sm text-white placeholder-[#5e6f92] focus:border-[#3fe0ff] focus:outline-none transition shadow-inner font-sans"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-full bg-gradient-to-r from-amber-500 to-amber-600 py-3.5 text-sm font-bold text-slate-950 shadow-[0_10px_25px_rgba(245,158,11,0.3)] hover:from-amber-400 hover:to-amber-500 transition disabled:opacity-50 cursor-pointer font-sans"
                >
                  {loading ? 'Yangilanmoqda...' : 'Yangi Parolni Saqlash'}
                </button>
              </div>
            )}

            <div className="pt-2 text-center">
              <button
                type="button"
                onClick={() => { setMode('login'); setError(null); }}
                className="text-xs font-mono text-[#8fa2c6] hover:text-white transition cursor-pointer"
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
                <label className="block text-xs font-mono font-bold uppercase text-[#8fa2c6] mb-1.5">
                  To‘liq Ism-Familiya:
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3.5 h-4 w-4 text-[#5e6f92] pointer-events-none" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Masalan: Sardorbek Vaisov"
                    className="w-full rounded-xl border border-[rgba(120,180,255,0.18)] bg-[#070e1e] py-3 pl-10 pr-4 text-sm text-white placeholder-[#5e6f92] focus:border-[#3fe0ff] focus:outline-none transition shadow-inner font-sans"
                  />
                </div>
              </div>
            )}

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-mono font-bold uppercase text-[#8fa2c6]">
                  Telefon Raqam:
                </label>
                <span className="text-[10px] text-[#5e6f92] font-mono">UZ (+998)</span>
              </div>
              <div className="relative">
                <Phone className="absolute left-3.5 top-3.5 h-4 w-4 text-[#5e6f92] pointer-events-none" />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(formatUzbekPhone(e.target.value))}
                  placeholder="+998 90 123 45 67"
                  className="w-full rounded-xl border border-[rgba(120,180,255,0.18)] bg-[#070e1e] py-3 pl-10 pr-4 text-sm text-white font-mono tracking-wider font-bold focus:border-[#3fe0ff] focus:outline-none transition shadow-inner"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-mono font-bold uppercase text-[#8fa2c6]">
                  Parol:
                </label>
                {mode === 'login' && (
                  <button
                    type="button"
                    onClick={() => { setMode('forgot'); setError(null); }}
                    className="text-[11px] font-mono font-bold text-[#3fe0ff] hover:underline cursor-pointer"
                  >
                    Parolni unutdingizmi?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3.5 h-4 w-4 text-[#5e6f92] pointer-events-none" />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Kamida 6 ta belgi"
                  className="w-full rounded-xl border border-[rgba(120,180,255,0.18)] bg-[#070e1e] py-3 pl-10 pr-4 text-sm text-white placeholder-[#5e6f92] focus:border-[#3fe0ff] focus:outline-none transition shadow-inner font-sans"
                />
              </div>
            </div>

            {mode === 'register' && (
              <>
                <div>
                  <label className="block text-xs font-mono font-bold uppercase text-[#8fa2c6] mb-1.5">
                    Taklif (Referal) Kodi (Ixtiyoriy):
                  </label>
                  <div className="relative">
                    <Share2 className="absolute left-3.5 top-3.5 h-4 w-4 text-[#5e6f92] pointer-events-none" />
                    <input
                      type="text"
                      value={refCode}
                      onChange={(e) => setRefCode(e.target.value)}
                      placeholder="Masalan: XF-JASUR-77"
                      className="w-full rounded-xl border border-[rgba(120,180,255,0.18)] bg-[#070e1e] py-3 pl-10 pr-4 text-sm text-white placeholder-[#5e6f92] focus:border-[#3fe0ff] focus:outline-none font-mono uppercase transition shadow-inner"
                    />
                  </div>
                </div>

                <div className="pt-2 text-[11px] text-[#8fa2c6] leading-relaxed font-sans">
                  Ro‘yxatdan o‘tish orqali siz loyihaning{' '}
                  <a
                    href="/oferta"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#3fe0ff] font-bold underline hover:text-white inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>Ommaviy oferta va shartlariga</span>
                    <ExternalLink className="h-3 w-3 inline text-[#3fe0ff]" />
                  </a>{' '}
                  rozilik bildirasiz.
                </div>
              </>
            )}

            <button
              type="submit"
              disabled={loading}
              className="ld-btn w-full !py-3.5 text-sm font-bold tracking-wide transition disabled:opacity-50 mt-3 cursor-pointer font-sans"
            >
              {loading ? 'Bajarilmoqda...' : mode === 'login' ? 'Kabinetga Kirish' : 'Ro‘yxatdan O‘tish'}
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
