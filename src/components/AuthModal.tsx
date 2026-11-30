import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useModalKeyEvents } from '../hooks/useModalKeyEvents';
import { useModalAnimation } from '../hooks/useModalAnimation';
import { formatUzbekPhone, isValidUzbekPhone } from '../utils/phone';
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
  Send
} from 'lucide-react';
import { TelegramLoginWidget } from './TelegramLoginWidget';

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
  const { login, register, loginWithTelegram } = useAuth();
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
    const cleanNum = phone.replace(/[^\d+]/g, '');
    setLoading(true);
    try {
      await api.post('/users/auth/forgot-password/request-otp/', { phone: cleanNum });
      setOtpSent(true);
      setSuccessMessage("SMS tasdiqlash kodi telefoningizga yuborildi.");
    } catch (err: any) {
      setError(err.response?.data?.error || "SMS yuborishda xatolik yuz berdi. Raqamni tekshiring.");
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!otpCode || otpCode.length < 4) {
      setError("Iltimos, SMS orqali kelgan tasdiqlash kodini to‘liq kiriting.");
      return;
    }
    if (!newPassword || newPassword.length < 6) {
      setError("Yangi parol kamida 6 ta belgidan iborat bo‘lishi lozim.");
      return;
    }
    setLoading(true);
    try {
      const cleanNum = phone.replace(/[^\d+]/g, '');
      await api.post('/users/auth/forgot-password/confirm-otp/', {
        phone: cleanNum,
        otp_code: otpCode,
        new_password: newPassword,
      });
      setSuccessMessage("Parolingiz muvaffaqiyatli yangilandi! Yangi parol bilan kirishingiz mumkin.");
      setTimeout(() => {
        setMode('login');
        setPassword('');
        setOtpSent(false);
        setOtpCode('');
        setNewPassword('');
        setSuccessMessage(null);
      }, 1500);
    } catch (err: any) {
      setError(err.response?.data?.error || "Tasdiqlash kodi noto‘g‘ri yoki muddati o‘tgan.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMessage(null);

    if (!isValidUzbekPhone(phone)) {
      setError("Iltimos, telefon raqamini to‘liq kiriting (+998 XX XXX XX XX)");
      return;
    }
    if (!password || password.length < 6) {
      setError("Parol kamida 6 ta belgidan iborat bo‘lishi lozim.");
      return;
    }
    if (mode === 'register' && !fullName.trim()) {
      setError("Iltimos, ism va familiyangizni kiriting.");
      return;
    }

    setLoading(true);
    const rawPhone = phone.replace(/[^\d+]/g, '');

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
        className={`${cardClasses} relative w-full max-w-lg rounded-3xl border border-[rgba(255,42,68,0.28)] bg-[#090b10]/95 backdrop-blur-2xl p-5 sm:p-7 md:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.9)] max-h-[92vh] overflow-y-auto text-white my-auto`}
      >
        {/* Top ambient glow */}
        <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 h-36 w-80 rounded-full bg-[#ff2a44]/15 blur-3xl" />
        
        {/* Close Button */}
        <button
          onClick={triggerClose}
          className="absolute right-4 top-4 sm:right-5 sm:top-5 text-[#9ca3af] hover:text-white transition cursor-pointer p-2 rounded-xl hover:bg-white/10 z-20"
          aria-label="Yopish"
        >
          <X className="h-5 w-5" />
        </button>

        {/* HEADER */}
        {mode === 'forgot' ? (
          <div className="mb-6 flex items-center justify-between pb-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#ff2a44]/15 border border-[#ff2a44]/35 text-[#ff2a44]">
                <KeyRound className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-white font-['Unbounded',sans-serif]">Parolni Tiklash</h3>
                <p className="text-xs text-[#9ca3af] font-sans">SMS orqali xavfsiz tiklash</p>
              </div>
            </div>
            
            <button
              type="button"
              onClick={() => { setMode('login'); setError(null); setSuccessMessage(null); }}
              className="text-xs font-mono font-bold text-[#d1d5db] hover:text-white flex items-center gap-1.5 transition cursor-pointer px-3 py-1.5 rounded-xl border border-white/10 bg-[#12141c] hover:bg-[#1a1e2b]"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#ff2a44]" />
              <span>Kirishga qaytish</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 p-1.5 bg-[#0d0f15] rounded-2xl border border-white/10 mb-6 gap-1">
            <button
              type="button"
              onClick={() => { setMode('login'); setError(null); setSuccessMessage(null); }}
              className={`py-2.5 text-center text-xs sm:text-sm font-bold rounded-xl transition cursor-pointer font-sans whitespace-nowrap truncate ${
                mode === 'login'
                  ? 'bg-gradient-to-r from-[#ff2a44] to-[#d60029] text-white shadow-[0_0_20px_rgba(255,42,68,0.4)]'
                  : 'text-[#9ca3af] hover:text-white hover:bg-white/[0.04]'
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
                  ? 'bg-gradient-to-r from-[#ff2a44] to-[#d60029] text-white shadow-[0_0_20px_rgba(255,42,68,0.4)]'
                  : 'text-[#9ca3af] hover:text-white hover:bg-white/[0.04]'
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

        {/* Telegram One-Tap Login */}
        {mode !== 'forgot' && (
          <div className="mb-5 p-4 rounded-2xl bg-[#0c1017] border border-[#24A1DE]/30 shadow-[0_4px_20px_rgba(36,161,222,0.12)]">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#24A1DE]/20 text-[#24A1DE]">
                  <Send className="h-3.5 w-3.5 -rotate-45" />
                </div>
                <span className="text-xs font-bold text-white font-sans">
                  Telegram orqali 1-bosishda kirish
                </span>
              </div>
              <span className="text-[10px] font-mono text-[#24A1DE] px-2 py-0.5 rounded-full bg-[#24A1DE]/15 font-bold">
                Parolsiz / OTP
              </span>
            </div>

            <TelegramLoginWidget
              onAuth={async (tgUser) => {
                setLoading(true);
                setError(null);
                const res = await loginWithTelegram(tgUser);
                setLoading(false);
                if (res.success) {
                  triggerClose();
                } else {
                  setError(res.error || "Telegram orqali kirishda xatolik yuz berdi.");
                }
              }}
            />

            <div className="relative my-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/10" />
              </div>
              <div className="relative flex justify-center text-[10px] uppercase font-mono font-bold text-[#6b7280]">
                <span className="bg-[#0c1017] px-3">yoki telefon raqam bilan</span>
              </div>
            </div>
          </div>
        )}

        {mode === 'forgot' ? (
          <form onSubmit={handleResetPassword} className="space-y-4">
            <div>
              <label className="block text-xs font-mono font-bold uppercase text-[#9ca3af] mb-2">
                Telefon Raqamingiz:
              </label>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <div className="relative flex-1">
                  <Phone className="absolute left-3.5 top-3.5 h-4 w-4 text-[#6b7280] pointer-events-none" />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(formatUzbekPhone(e.target.value))}
                    placeholder="+998 90 123 45 67"
                    className="w-full rounded-xl border border-white/10 bg-[#0d0f15] py-3 pl-10 pr-3 text-sm text-white font-mono tracking-wider font-bold focus:border-[#ff2a44] focus:outline-none transition shadow-inner"
                  />
                </div>
                <button
                  type="button"
                  disabled={loading || otpSent}
                  onClick={handleSendResetOTP}
                  className="rounded-xl border border-[#ff2a44]/35 bg-[#ff2a44]/15 px-4 py-3 text-xs font-mono font-bold text-[#ff596f] hover:bg-[#ff2a44]/25 transition disabled:opacity-50 cursor-pointer whitespace-nowrap shrink-0 shadow-xs flex items-center justify-center gap-1.5"
                >
                  {loading ? 'Yuborilmoqda...' : otpSent ? '✓ Kod yuborildi' : 'Kod olish'}
                </button>
              </div>
            </div>

            {otpSent && (
              <div className="space-y-4 pt-3 border-t border-white/10 animate-fade-in">
                <div>
                  <label className="block text-xs font-mono font-bold uppercase text-[#9ca3af] mb-2">
                    SMS Tasdiqlash Kodi (6 xonali):
                  </label>
                  <div className="relative">
                    <KeyRound className="absolute left-3.5 top-3.5 h-4 w-4 text-[#6b7280] pointer-events-none" />
                    <input
                      type="text"
                      required
                      maxLength={6}
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                      placeholder="123456"
                      className="w-full rounded-xl border border-white/10 bg-[#0d0f15] py-3 pl-10 pr-4 text-base text-white font-mono tracking-widest text-center font-bold focus:border-[#ff2a44] focus:outline-none shadow-inner"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold uppercase text-[#9ca3af] mb-2">
                    Yangi Parol:
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-3.5 h-4 w-4 text-[#6b7280] pointer-events-none" />
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Kamida 6 ta belgi kiriting"
                      className="w-full rounded-xl border border-white/10 bg-[#0d0f15] py-3 pl-10 pr-4 text-sm text-white placeholder-[#6b7280] focus:border-[#ff2a44] focus:outline-none transition shadow-inner font-sans"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-full bg-gradient-to-r from-[#ff2a44] to-[#d60029] hover:from-[#ff4158] hover:to-[#ff2a44] py-3.5 text-sm font-bold text-white shadow-[0_10px_25px_rgba(255,42,68,0.35)] transition disabled:opacity-50 cursor-pointer font-sans"
                >
                  {loading ? 'Yangilanmoqda...' : 'Yangi Parolni Saqlash'}
                </button>
              </div>
            )}

            <div className="pt-2 text-center">
              <button
                type="button"
                onClick={() => { setMode('login'); setError(null); }}
                className="text-xs font-mono text-[#9ca3af] hover:text-white transition cursor-pointer"
              >
                ← Kirish sahifasiga qaytish
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div>
                <label className="block text-xs font-mono font-bold uppercase text-[#9ca3af] mb-1.5">
                  To‘liq Ism-Familiya:
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3.5 h-4 w-4 text-[#6b7280] pointer-events-none" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Masalan: Sardorbek Rahimov"
                    className="w-full rounded-xl border border-white/10 bg-[#0d0f15] py-3 pl-10 pr-4 text-sm text-white placeholder-[#6b7280] focus:border-[#ff2a44] focus:outline-none transition shadow-inner font-sans"
                  />
                </div>
              </div>
            )}

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-mono font-bold uppercase text-[#9ca3af]">
                  Telefon Raqam:
                </label>
                <span className="text-[10px] text-[#6b7280] font-mono">UZ (+998)</span>
              </div>
              <div className="relative">
                <Phone className="absolute left-3.5 top-3.5 h-4 w-4 text-[#6b7280] pointer-events-none" />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(formatUzbekPhone(e.target.value))}
                  placeholder="+998 90 123 45 67"
                  className="w-full rounded-xl border border-white/10 bg-[#0d0f15] py-3 pl-10 pr-4 text-sm text-white font-mono tracking-wider font-bold focus:border-[#ff2a44] focus:outline-none transition shadow-inner"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-mono font-bold uppercase text-[#9ca3af]">
                  Parol:
                </label>
                {mode === 'login' && (
                  <button
                    type="button"
                    onClick={() => { setMode('forgot'); setError(null); }}
                    className="text-[11px] font-mono font-bold text-[#ff596f] hover:underline cursor-pointer"
                  >
                    Parolni unutdingizmi?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3.5 h-4 w-4 text-[#6b7280] pointer-events-none" />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Kamida 6 ta belgi"
                  className="w-full rounded-xl border border-white/10 bg-[#0d0f15] py-3 pl-10 pr-4 text-sm text-white placeholder-[#6b7280] focus:border-[#ff2a44] focus:outline-none transition shadow-inner font-sans"
                />
              </div>
            </div>

            {mode === 'register' && (
              <>
                <div>
                  <label className="block text-xs font-mono font-bold uppercase text-[#9ca3af] mb-1.5">
                    Taklif (Referal) Kodi (Ixtiyoriy):
                  </label>
                  <div className="relative">
                    <Share2 className="absolute left-3.5 top-3.5 h-4 w-4 text-[#6b7280] pointer-events-none" />
                    <input
                      type="text"
                      value={refCode}
                      onChange={(e) => setRefCode(e.target.value)}
                      placeholder="Masalan: XF-JASUR-77"
                      className="w-full rounded-xl border border-white/10 bg-[#0d0f15] py-3 pl-10 pr-4 text-sm text-white placeholder-[#6b7280] focus:border-[#ff2a44] focus:outline-none font-mono uppercase transition shadow-inner"
                    />
                  </div>
                </div>

                <div className="pt-2 text-[11px] text-[#9ca3af] leading-relaxed font-sans">
                  Ro‘yxatdan o‘tish orqali siz loyihaning{' '}
                  <a
                    href="/oferta"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#ff596f] font-bold underline hover:text-white inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>Ommaviy oferta va shartlariga</span>
                    <ExternalLink className="h-3 w-3 inline text-[#ff596f]" />
                  </a>{' '}
                  rozilik bildirasiz.
                </div>
              </>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#ff2a44] to-[#d60029] hover:from-[#ff4158] hover:to-[#ff2a44] text-white font-bold text-sm shadow-[0_10px_25px_rgba(255,42,68,0.4)] transition disabled:opacity-50 mt-3 cursor-pointer font-sans"
            >
              {loading ? 'Bajarilmoqda...' : mode === 'login' ? 'Kabinetga Kirish' : 'Ro‘yxatdan O‘tish'}
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
