import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from '../context/LanguageContext';
import { useLoading } from '../context/LoadingContext';
import {
  Award,
  User as UserIcon,
  LogOut,
  LogIn,
  UserPlus,
  Zap,
  Menu,
  X,
  FileText,
  ChevronDown,
  ArrowUpRight,
  Wallet,
  ArrowDownLeft,
  Sparkles,
  Copy,
  Check,
  Radio,
  BookOpen,
  Lock,
  Home,
  TrendingUp,
  Layers
} from 'lucide-react';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onOpenAuth: (mode: 'login' | 'register') => void;
  onOpenOferta: () => void;
  onOpenDeposit?: () => void;
  onOpenWithdraw?: () => void;
  onOpenProp?: () => void;
  onOpenOnboarding?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPath,
  onNavigate,
  onOpenAuth,
  onOpenOferta,
  onOpenDeposit,
  onOpenWithdraw,
  onOpenProp,
  onOpenOnboarding,
}) => {
  const { user, isAuthenticated, logout } = useAuth();
  const { t } = useTranslation();
  const { isLoaded } = useLoading();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false);
  const [copiedRef, setCopiedRef] = useState(false);

  const userMenuRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const hoverTimeoutRef = useRef<any>(null);

  // Tashqariga bosilganda dropdownlarni yopish
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setUserDropdownOpen(false);
      }
      if (servicesRef.current && !servicesRef.current.contains(event.target as Node)) {
        setServicesMenuOpen(false);
      }
    };

    const handleEscKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setUserDropdownOpen(false);
        setServicesMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscKey);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscKey);
    };
  }, []);

  // Hover boshqaruvi (Dropdown darhol yo'qolib ketmasligi uchun nozik timeout bilan)
  const handleMouseEnter = () => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    setUserDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setUserDropdownOpen(false);
    }, 200);
  };

  // Foydalanuvchi bosh harflari (Avatar)
  const getInitials = (name?: string) => {
    if (!name) return 'XF';
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  const handleCopyReferral = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!user?.referral_code) return;
    const refLink = `${window.location.origin}/?ref=${user.referral_code}`;
    navigator.clipboard.writeText(refLink);
    setCopiedRef(true);
    setTimeout(() => setCopiedRef(false), 2000);
  };

  const handleServiceClick = (path: string) => {
    setServicesMenuOpen(false);
    setMobileMenuOpen(false);
    if (!isAuthenticated && path !== '/leaderboard') {
      onOpenAuth('login');
    } else {
      onNavigate(path);
    }
  };

  return (
    <header className={`sticky top-0 z-50 border-b border-slate-200 bg-white transition-all shadow-xs ${
      isLoaded ? 'animate-navbar-entrance' : 'opacity-0 -translate-y-4'
    }`}>
      <div className="relative z-50 mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between px-3 sm:px-6 lg:px-6 xl:px-8 bg-white">
        
        {/* 1. Official Brand Logo (Chap qism) */}
        <button
          onClick={() => { onNavigate('/'); setMobileMenuOpen(false); }}
          className="flex items-center gap-2.5 xl:gap-3 text-left group cursor-pointer focus:outline-none shrink-0"
        >
          <img
            src="/images/logo.png"
            alt="Xorazm Forex Logo"
            className="h-10 w-10 xl:h-11 xl:w-11 object-contain drop-shadow-sm group-hover:scale-105 transition-transform duration-300 shrink-0"
          />
          <div className="shrink-0">
            <div className="flex items-center gap-1.5 xl:gap-2">
              <span className="text-lg xl:text-xl font-black tracking-tight text-slate-900 group-hover:text-emerald-600 transition-colors whitespace-nowrap">
                XORAZM FOREX
              </span>
              <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[8px] xl:text-[9px] font-black uppercase text-emerald-700 border border-emerald-200 whitespace-nowrap">
                COPYTRADE
              </span>
            </div>
            <span className="hidden xl:block text-[10px] font-bold uppercase tracking-[0.22em] text-slate-500 whitespace-nowrap">
              Trading Academy & Invest
            </span>
          </div>
        </button>

        {/* 2. Desktop Asosiy Menyu (Markaz - Erkin, keng va nafas oluvchi) */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2 shrink-0">
          <button
            onClick={() => onNavigate('/')}
            className={`px-3 py-1.5 xl:px-4 xl:py-2 rounded-xl text-xs xl:text-sm font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
              currentPath === '/'
                ? 'bg-slate-100 text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            {t('nav.home')}
          </button>

          <button
            onClick={() => onNavigate('/traders')}
            className={`px-3 py-1.5 xl:px-4 xl:py-2 rounded-xl text-xs xl:text-sm font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
              currentPath === '/traders'
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 shadow-xs'
                : 'text-slate-600 hover:text-emerald-600 hover:bg-emerald-50/50'
            }`}
          >
            Treyderlar
          </button>

          <button
            onClick={() => onNavigate('/rounds')}
            className={`px-3 py-1.5 xl:px-4 xl:py-2 rounded-xl text-xs xl:text-sm font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
              currentPath === '/rounds'
                ? 'bg-blue-50 text-blue-700 border border-blue-200 shadow-xs'
                : 'text-slate-600 hover:text-blue-600 hover:bg-blue-50/50'
            }`}
          >
            Yig‘imlar
          </button>

          {/* Xizmatlar & Ekotizim Dropdown (Signallar, Akademiya, Prop, Reyting) */}
          <div className="relative shrink-0" ref={servicesRef}>
            <button
              onClick={() => setServicesMenuOpen(!servicesMenuOpen)}
              className={`px-3 py-1.5 xl:px-4 xl:py-2 rounded-xl text-xs xl:text-sm font-bold whitespace-nowrap shrink-0 transition-all flex items-center gap-1.5 cursor-pointer ${
                ['/signals', '/academy', '/prop', '/leaderboard'].includes(currentPath)
                  ? 'bg-amber-50 text-amber-900 border border-amber-200 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-500 shrink-0" />
              <span>Xizmatlar</span>
              <ChevronDown className={`h-3 w-3 text-slate-400 transition-transform ${servicesMenuOpen ? 'rotate-180' : ''}`} />
            </button>

            {servicesMenuOpen && (
              <>
                {/* Ekranning istalgan joyiga bosilganda darhol yopilishi uchun to'liq ekranli shaffof qatlam */}
                <div
                  className="fixed inset-0 z-40 bg-transparent cursor-default"
                  onClick={(e) => {
                    e.stopPropagation();
                    setServicesMenuOpen(false);
                  }}
                />
                <div className="absolute left-0 mt-2 w-80 rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl z-50 animate-fade-in divide-y divide-slate-100">
                  <div className="p-1 space-y-1">
                  
                  {/* 1. Signallar */}
                  <button
                    onClick={() => handleServiceClick('/signals')}
                    className={`w-full flex items-start gap-3 p-2.5 rounded-xl text-left transition cursor-pointer ${
                      currentPath === '/signals' ? 'bg-sky-50 text-sky-900' : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-100 text-sky-600 shrink-0 mt-0.5">
                      <Radio className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-black text-slate-900">Signallar</span>
                          <span className="rounded bg-sky-100 px-1.5 py-0.5 text-[9px] font-black text-sky-700">LIVE</span>
                        </div>
                        {!isAuthenticated && (
                          <Lock className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                        )}
                      </div>
                      <span className="text-[11px] text-slate-500 block leading-tight">Jonli tahlillar & Telegram signallari</span>
                    </div>
                  </button>

                  {/* 2. Akademiya */}
                  <button
                    onClick={() => handleServiceClick('/academy')}
                    className={`w-full flex items-start gap-3 p-2.5 rounded-xl text-left transition cursor-pointer ${
                      currentPath === '/academy' ? 'bg-indigo-50 text-indigo-900' : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600 shrink-0 mt-0.5">
                      <BookOpen className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-black text-slate-900">Akademiya</span>
                          <span className="rounded bg-indigo-100 px-1.5 py-0.5 text-[9px] font-black text-indigo-700">BEPUL</span>
                        </div>
                        {!isAuthenticated && (
                          <Lock className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                        )}
                      </div>
                      <span className="text-[11px] text-slate-500 block leading-tight">Video darsliklar va amaliy qo‘llanmalar</span>
                    </div>
                  </button>

                  {/* 3. Prop Imtihon */}
                  <button
                    onClick={() => handleServiceClick('/prop')}
                    className={`w-full flex items-start gap-3 p-2.5 rounded-xl text-left transition cursor-pointer ${
                      currentPath === '/prop' ? 'bg-amber-50 text-amber-900' : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100 text-amber-700 shrink-0 mt-0.5">
                      <Zap className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-black text-slate-900">Prop Imtihon</span>
                          <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[9px] font-black text-amber-800">100 000 so‘m</span>
                        </div>
                        {!isAuthenticated && (
                          <Lock className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                        )}
                      </div>
                      <span className="text-[11px] text-slate-500 block leading-tight">Imtihondan o‘tib $10 000 kapital oling</span>
                    </div>
                  </button>

                  {/* 4. Reyting / Leaderboard (Har doim ochiq) */}
                  <button
                    onClick={() => handleServiceClick('/leaderboard')}
                    className={`w-full flex items-start gap-3 p-2.5 rounded-xl text-left transition cursor-pointer ${
                      currentPath === '/leaderboard' ? 'bg-slate-100 text-slate-900' : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 shrink-0 mt-0.5">
                      <Award className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="text-xs font-black text-slate-900 block">Reyting (Leaderboard)</span>
                      <span className="text-[11px] text-slate-500 block leading-tight">Top treyderlar va oylik natijalar</span>
                    </div>
                  </button>

                </div>
              </div>
            </>
          )}
          </div>

          <button
            onClick={() => onNavigate('/oferta')}
            className={`px-3 py-1.5 xl:px-4 xl:py-2 rounded-xl text-xs xl:text-sm font-bold whitespace-nowrap shrink-0 transition flex items-center gap-1.5 cursor-pointer ${
              currentPath === '/oferta'
                ? 'bg-slate-100 text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <FileText className="h-3.5 w-3.5 xl:h-4 xl:w-4 text-slate-400 shrink-0" />
            <span className="whitespace-nowrap">{t('nav.oferta')}</span>
          </button>
        </nav>

        {/* 3. O'ng tomon: Profil Dropdown / Kirish */}
        <div className="hidden lg:flex items-center gap-2 xl:gap-3 shrink-0">

          {/* Autentifikatsiya holati */}
          {isAuthenticated ? (
            /* FOYDALANUVCHI PROFIL CHIP VA TOOLTIP/DROPDOWN MENYU */
            <div
              className="relative shrink-0"
              ref={userMenuRef}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              {/* Trigger Chip (Ism va Balans) */}
              <button
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className={`flex items-center gap-2 xl:gap-3 rounded-2xl border px-2.5 py-1.5 xl:px-3 xl:py-1.5 transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  userDropdownOpen || currentPath === '/cabinet'
                    ? 'border-emerald-500 bg-white shadow-md shadow-emerald-500/10 ring-1 ring-emerald-500/30'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 shadow-2xs'
                }`}
              >
                {/* Avatar Icon / Initials */}
                <div className="flex h-8 w-8 xl:h-9 xl:w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 font-black text-xs text-white shadow-sm shrink-0">
                  {getInitials(user?.full_name)}
                </div>

                {/* Name & Quick Balances */}
                <div className="text-left whitespace-nowrap shrink-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-slate-900 max-w-[90px] xl:max-w-[150px] truncate block">
                      {user?.full_name}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] xl:text-[11px] font-semibold font-mono whitespace-nowrap">
                    <span className="text-emerald-600 font-bold">${user?.current_value_usd || '0.00'}</span>
                    <span className="text-slate-400">•</span>
                    <span className="text-amber-600 font-bold flex items-center gap-0.5 whitespace-nowrap">
                      <Sparkles className="h-2.5 w-2.5 shrink-0" />
                      {user?.xp_points || 0} XP
                    </span>
                  </div>
                </div>

                <ChevronDown className={`h-3.5 w-3.5 text-slate-400 transition-transform duration-200 shrink-0 ${userDropdownOpen ? 'rotate-180 text-emerald-600' : ''}`} />
              </button>

              {/* Interaktiv Profil Tooltip / Popover Dropdown Card */}
              {userDropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40 bg-transparent cursor-default"
                    onClick={(e) => {
                      e.stopPropagation();
                      setUserDropdownOpen(false);
                    }}
                  />
                  <div className="absolute right-0 top-full mt-2 w-80 rounded-3xl border border-slate-200 bg-white p-4 shadow-2xl z-50 animate-fade-in ring-1 ring-slate-900/5">
                  
                  {/* Profil Boshi: Foydalanuvchi Tafsilotlari */}
                  <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-800 font-black text-base text-white shadow-sm">
                      {getInitials(user?.full_name)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="text-sm font-black text-slate-900 truncate">
                        {user?.full_name}
                      </h4>
                      <p className="text-xs font-mono text-slate-500">
                        {user?.phone}
                      </p>
                      <span className={`inline-block mt-0.5 text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                        user?.role === 'TRADER'
                          ? 'bg-blue-50 text-blue-700 border border-blue-200'
                          : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      }`}>
                        {user?.role === 'TRADER' ? t('user.role_trader') : t('user.role_investor')}
                      </span>
                    </div>
                  </div>

                  {/* Moliyaviy Holat Qisqacha Qutisi */}
                  <div className="my-3 grid grid-cols-2 gap-2 rounded-2xl bg-slate-50 p-2.5 border border-slate-200">
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                        {t('user.portfolio')}
                      </span>
                      <span className="text-sm font-black text-emerald-600 font-mono">
                        ${user?.current_value_usd || '0.00'}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                        {t('user.points')}
                      </span>
                      <span className="text-sm font-black text-amber-600 font-mono">
                        {user?.xp_points || 0} XP
                      </span>
                    </div>
                  </div>

                  {/* Referal Karta (Bir bosishda nusxalash) */}
                  {user?.referral_code && (
                    <div
                      onClick={handleCopyReferral}
                      className="mb-3 flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 border border-slate-200 text-xs font-semibold text-slate-700 hover:border-slate-300 cursor-pointer group transition"
                      title="Referal havolani nusxalash"
                    >
                      <div className="flex items-center gap-1.5">
                        <span className="text-slate-500">{t('user.referral_code')}:</span>
                        <span className="font-mono font-bold text-emerald-700">{user.referral_code}</span>
                      </div>
                      <div className="flex items-center gap-1 text-[11px] text-slate-500 group-hover:text-slate-900">
                        {copiedRef ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-600" />
                            <span className="text-emerald-600 font-bold">{t('user.copied')}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>5%</span>
                          </>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Amallar Ro'yxati */}
                  <div className="space-y-1">
                    {/* 1. Asosiy Shaxsiy Kabinetga O'tish */}
                    <button
                      onClick={() => {
                        onNavigate('/cabinet');
                        setUserDropdownOpen(false);
                      }}
                      className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition cursor-pointer group"
                    >
                      <div className="flex items-center gap-2.5">
                        <UserIcon className="h-4 w-4 text-emerald-600 group-hover:scale-110 transition-transform" />
                        <span>{t('user.cabinet')}</span>
                      </div>
                      <ArrowUpRight className="h-3.5 w-3.5 text-emerald-600" />
                    </button>

                    {/* 2. Tezkor Depozit Qilish */}
                    {onOpenDeposit && (
                      <button
                        onClick={() => {
                          onOpenDeposit();
                          setUserDropdownOpen(false);
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition cursor-pointer"
                      >
                        <Wallet className="h-4 w-4 text-emerald-600" />
                        <span>{t('user.deposit')}</span>
                      </button>
                    )}

                    {/* 3. Tezkor Pul Yechish */}
                    {onOpenWithdraw && (
                      <button
                        onClick={() => {
                          onOpenWithdraw();
                          setUserDropdownOpen(false);
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition cursor-pointer"
                      >
                        <ArrowDownLeft className="h-4 w-4 text-blue-600" />
                        <span>{t('user.withdraw')}</span>
                      </button>
                    )}

                    {/* 4. Prop Imtihon */}
                    {onOpenProp && (
                      <button
                        onClick={() => {
                          onOpenProp();
                          setUserDropdownOpen(false);
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-amber-800 hover:bg-amber-50 transition cursor-pointer"
                      >
                        <Zap className="h-4 w-4 text-amber-500" />
                        <span>{t('user.prop')}</span>
                      </button>
                    )}
                  </div>

                  {/* Chiqish Tugmasi */}
                  <div className="mt-3 pt-2 border-t border-slate-100">
                    <button
                      onClick={() => {
                        logout();
                        setUserDropdownOpen(false);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold text-rose-600 hover:text-rose-700 hover:bg-rose-50 transition cursor-pointer"
                    >
                      <LogOut className="h-4 w-4" />
                      <span>{t('nav.logout')}</span>
                    </button>
                  </div>
                </div>
              </>
            )}
            </div>
          ) : (
            /* Tizimga Kirmagan Mehmonga Kirish/Ro'yxatdan o'tish tugmalari */
            <div className="flex items-center gap-1.5 xl:gap-2 shrink-0">
              {onOpenOnboarding && (
                <button
                  type="button"
                  onClick={onOpenOnboarding}
                  className="hidden sm:flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-2 xl:px-4 xl:py-2.5 text-xs font-black text-emerald-800 hover:border-emerald-400 hover:bg-emerald-100 transition cursor-pointer whitespace-nowrap shrink-0 shadow-2xs"
                >
                  <Sparkles className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                  <span className="whitespace-nowrap">Kvest (30s)</span>
                </button>
              )}
              <button
                onClick={() => onOpenAuth('login')}
                className="flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 xl:px-4 xl:py-2.5 text-xs font-bold text-slate-800 hover:border-slate-400 hover:bg-slate-50 transition cursor-pointer whitespace-nowrap shrink-0 shadow-2xs"
              >
                <LogIn className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                <span className="whitespace-nowrap">{t('nav.login')}</span>
              </button>
              <button
                onClick={() => onOpenAuth('register')}
                className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 px-3.5 py-2 xl:px-5 xl:py-2.5 text-xs font-black text-white shadow-md shadow-emerald-600/20 transition hover:from-emerald-500 hover:to-teal-600 cursor-pointer whitespace-nowrap shrink-0"
              >
                <UserPlus className="h-3.5 w-3.5 shrink-0" />
                <span className="whitespace-nowrap">{t('nav.register')}</span>
              </button>
            </div>
          )}
        </div>

        {/* 4. Mobil & Planshet Boshqaruvi (lg dan kichik ekranlar) */}
        <div className="lg:hidden flex items-center gap-2">
          {/* Agar avtorizatsiyalangan bo'lsa mobil avatar chipi */}
          {isAuthenticated && (
            <button
              onClick={() => {
                onNavigate('/cabinet');
                setMobileMenuOpen(false);
              }}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white font-bold text-xs"
              title="Kabinetga o'tish"
            >
              {getInitials(user?.full_name)}
            </button>
          )}

          {/* Hamburger Menu Tugmasi */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-800 cursor-pointer hover:bg-slate-50 transition shadow-2xs relative z-50"
            aria-label="Menyu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5 text-slate-900" /> : <Menu className="h-5 w-5 text-slate-800" />}
          </button>
        </div>
      </div>

      {/* 5. Mobil & Planshet Responsive Drawer Menu */}
      {mobileMenuOpen && (
        <>
          {/* Orqa fon xiralashishi - Header tepasida emas, faqat pastida chiqadi */}
          <div
            className="fixed inset-0 top-16 sm:top-20 bg-slate-900/60 backdrop-blur-sm z-30 lg:hidden animate-fade-in"
            onClick={() => setMobileMenuOpen(false)}
          />

          <div className="fixed inset-x-0 top-16 sm:top-20 z-40 lg:hidden border-b border-slate-200 bg-white p-4 sm:p-5 space-y-3 animate-fade-in shadow-2xl max-h-[calc(100vh-4rem)] sm:max-h-[calc(100vh-5rem)] overflow-y-auto">
            
            {/* Foydalanuvchi kartasi (agar tizimga kirgan bo'lsa) */}
            {isAuthenticated ? (
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 mb-4">
                <div className="flex items-center gap-3 pb-3 border-b border-slate-200">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 font-bold text-white text-sm">
                    {getInitials(user?.full_name)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="block text-sm font-bold text-slate-900 truncate">{user?.full_name}</span>
                    <span className="block text-xs font-mono text-slate-500">{user?.phone}</span>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between text-xs">
                  <div>
                    <span className="block text-[10px] font-bold uppercase text-slate-500">{t('user.portfolio')}</span>
                    <span className="text-base font-black text-emerald-600 font-mono">${user?.current_value_usd || '0.00'}</span>
                  </div>
                  <div className="text-right">
                    <span className="block text-[10px] font-bold uppercase text-slate-500">{t('user.points')}</span>
                    <span className="text-base font-black text-amber-600 font-mono">{user?.xp_points || 0} XP</span>
                  </div>
                </div>

                {/* Kabinetga tezkor o'tish tugmasi */}
                <button
                  onClick={() => {
                    onNavigate('/cabinet');
                    setMobileMenuOpen(false);
                  }}
                  className="mt-3 w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 text-white font-bold text-xs shadow-md shadow-emerald-600/20 cursor-pointer"
                >
                  <UserIcon className="h-4 w-4" />
                  <span>{t('user.cabinet')}</span>
                </button>
              </div>
            ) : null}

            {/* Asosiy navigatsiya havolalari */}
            <div className="space-y-1">
              <button
                onClick={() => { onNavigate('/'); setMobileMenuOpen(false); }}
                className={`w-full text-left p-3 rounded-xl text-sm font-bold flex items-center gap-2.5 transition cursor-pointer ${
                  currentPath === '/' ? 'bg-slate-100 text-slate-900' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Home className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>{t('nav.home')}</span>
              </button>

              <button
                onClick={() => { onNavigate('/traders'); setMobileMenuOpen(false); }}
                className={`w-full text-left p-3 rounded-xl text-sm font-bold flex items-center gap-2.5 transition cursor-pointer ${
                  currentPath === '/traders' ? 'bg-emerald-50 text-emerald-700' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <TrendingUp className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>Treyderlar (Marketplace)</span>
              </button>
              
              <button
                onClick={() => { onNavigate('/rounds'); setMobileMenuOpen(false); }}
                className={`w-full text-left p-3 rounded-xl text-sm font-bold flex items-center gap-2.5 transition cursor-pointer ${
                  currentPath === '/rounds' ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Layers className="h-4 w-4 text-blue-600 shrink-0" />
                <span>Yig‘imlar (Collection Rounds)</span>
              </button>

              <button
                onClick={() => handleServiceClick('/signals')}
                className={`w-full text-left p-3 rounded-xl text-sm font-bold flex items-center justify-between transition cursor-pointer ${
                  currentPath === '/signals' ? 'bg-sky-50 text-sky-800' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Radio className="h-4 w-4 text-sky-600" />
                  <span>Jonli Signallar (Telegram)</span>
                </div>
                {!isAuthenticated && (
                  <Lock className="h-4 w-4 text-amber-500 shrink-0" />
                )}
              </button>

              <button
                onClick={() => handleServiceClick('/academy')}
                className={`w-full text-left p-3 rounded-xl text-sm font-bold flex items-center justify-between transition cursor-pointer ${
                  currentPath === '/academy' ? 'bg-indigo-50 text-indigo-800' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <BookOpen className="h-4 w-4 text-indigo-600" />
                  <span>Treyding Akademiyasi (Darsliklar)</span>
                </div>
                {!isAuthenticated && (
                  <Lock className="h-4 w-4 text-amber-500 shrink-0" />
                )}
              </button>

              <button
                onClick={() => handleServiceClick('/prop')}
                className={`w-full text-left p-3 rounded-xl text-sm font-bold flex items-center justify-between transition cursor-pointer ${
                  currentPath === '/prop' ? 'bg-amber-50 text-amber-800' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Zap className="h-4 w-4 text-amber-500" />
                  <span>{t('nav.prop')}</span>
                </div>
                {!isAuthenticated && (
                  <Lock className="h-4 w-4 text-amber-500 shrink-0" />
                )}
              </button>

              <button
                onClick={() => handleServiceClick('/leaderboard')}
                className={`w-full text-left p-3 rounded-xl text-sm font-bold flex items-center gap-2.5 transition cursor-pointer ${
                  currentPath === '/leaderboard' ? 'bg-slate-100 text-slate-900' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Award className="h-4 w-4 text-amber-500" />
                <span>{t('nav.leaderboard')}</span>
              </button>

              <button
                onClick={() => { onNavigate('/oferta'); setMobileMenuOpen(false); }}
                className={`w-full text-left p-3 rounded-xl text-sm font-bold flex items-center gap-2.5 transition cursor-pointer ${
                  currentPath === '/oferta' ? 'bg-slate-100 text-slate-900' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <FileText className="h-4 w-4 text-slate-400" />
                <span>{t('nav.oferta')}</span>
              </button>
            </div>

            {/* Autentifikatsiya amallari */}
            {isAuthenticated ? (
              <div className="pt-3 border-t border-slate-200 space-y-2">
                <button
                  onClick={() => { logout(); setMobileMenuOpen(false); }}
                  className="w-full text-left p-3 rounded-xl text-sm font-bold text-rose-600 hover:bg-rose-50 flex items-center gap-2 transition"
                >
                  <LogOut className="h-4 w-4" />
                  <span>{t('nav.logout')}</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-200">
                <button
                  onClick={() => { onOpenAuth('login'); setMobileMenuOpen(false); }}
                  className="py-3 rounded-xl border border-slate-300 bg-white text-center text-xs font-bold text-slate-800 hover:bg-slate-50 transition shadow-2xs"
                >
                  {t('nav.login')}
                </button>
                <button
                  onClick={() => { onOpenAuth('register'); setMobileMenuOpen(false); }}
                  className="py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 text-center text-xs font-bold text-white shadow-md shadow-emerald-600/20 transition"
                >
                  {t('nav.register')}
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </header>
  );
};
