import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from '../context/LanguageContext';
import { useLoading } from '../context/LoadingContext';
import { useModalAnimation } from '../hooks/useModalAnimation';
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
  Layers,
  DollarSign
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
  const {
    isRendered: isMobileRendered,
    isClosing: isMobileClosing,
    triggerClose: closeMobileMenu,
  } = useModalAnimation({
    isOpen: mobileMenuOpen,
    onClose: () => setMobileMenuOpen(false),
    duration: 180,
  });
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
    closeMobileMenu();
    if (!isAuthenticated && path !== '/leaderboard') {
      onOpenAuth('login');
    } else {
      onNavigate(path);
    }
  };

  return (
    <header className={`sticky top-0 z-50 border-b border-[rgba(120,180,255,0.18)] bg-[#060a16]/90 backdrop-blur-xl transition-all shadow-xl ${
      isLoaded ? 'animate-navbar-entrance' : 'opacity-0 -translate-y-4'
    }`}>
      <div className="relative z-50 mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between px-3 sm:px-6 lg:px-6 xl:px-8">
        
        {/* 1. Official Brand Logo (Chap qism) */}
        <button
          onClick={() => { onNavigate('/'); setMobileMenuOpen(false); }}
          className="flex items-center gap-2.5 xl:gap-3 text-left group cursor-pointer focus:outline-none shrink-0"
        >
          <img
            src="/images/logo-white.png"
            alt="Xorazm Forex Logo"
            className="h-9 w-9 xl:h-10 xl:w-10 object-contain drop-shadow-[0_0_12px_rgba(63,224,255,0.4)] group-hover:scale-105 transition-transform duration-300 shrink-0"
          />
          <div className="shrink-0">
            <span className="text-lg xl:text-xl font-display font-black tracking-tight text-white group-hover:text-[#3fe0ff] transition-colors whitespace-nowrap block">
              XORAZM <span className="ld-pri">FOREX</span>
            </span>
            <span className="hidden xl:block text-[9px] font-mono font-bold uppercase tracking-[0.25em] text-[#8fa2c6] whitespace-nowrap -mt-0.5">
              Trading Academy & Invest
            </span>
          </div>
        </button>

        {/* 2. Desktop Asosiy Menyu (Markaziy orolcha) */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5 shrink-0 bg-white/[0.04] border border-white/10 rounded-full px-2 py-1 backdrop-blur-md shadow-inner">
          <button
            onClick={() => onNavigate('/')}
            className={`px-3.5 py-1.5 rounded-full text-xs xl:text-sm font-semibold transition-all cursor-pointer ${
              currentPath === '/'
                ? 'bg-white/10 text-white shadow-sm'
                : 'text-[#8fa2c6] hover:text-white hover:bg-white/[0.05]'
            }`}
          >
            {t('nav.home')}
          </button>

          <button
            onClick={() => onNavigate('/traders')}
            className={`px-3.5 py-1.5 rounded-full text-xs xl:text-sm font-semibold transition-all cursor-pointer ${
              currentPath === '/traders'
                ? 'bg-[#3fe0ff]/15 text-[#3fe0ff] shadow-sm'
                : 'text-[#8fa2c6] hover:text-[#3fe0ff] hover:bg-white/[0.05]'
            }`}
          >
            Treyderlar
          </button>

          <button
            onClick={() => onNavigate('/rounds')}
            className={`px-3.5 py-1.5 rounded-full text-xs xl:text-sm font-semibold transition-all cursor-pointer ${
              currentPath === '/rounds'
                ? 'bg-[#8b7cff]/15 text-[#8b7cff] shadow-sm'
                : 'text-[#8fa2c6] hover:text-[#8b7cff] hover:bg-white/[0.05]'
            }`}
          >
            Yig‘imlar
          </button>

          {/* Xizmatlar & Ekotizim Dropdown (Signallar, Akademiya, Prop, Reyting) */}
          <div className="relative shrink-0" ref={servicesRef}>
            <button
              onClick={() => setServicesMenuOpen(!servicesMenuOpen)}
              className={`px-3.5 py-1.5 rounded-full text-xs xl:text-sm font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                ['/signals', '/academy', '/prop', '/leaderboard'].includes(currentPath)
                  ? 'bg-amber-400/15 text-amber-300 shadow-sm'
                  : 'text-[#8fa2c6] hover:text-white hover:bg-white/[0.05]'
              }`}
            >
              <span>Xizmatlar</span>
              <ChevronDown className={`h-3 w-3 text-[#8fa2c6] transition-transform ${servicesMenuOpen ? 'rotate-180 text-amber-400' : ''}`} />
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
                <div className="absolute left-0 mt-2 w-80 rounded-2xl border border-[rgba(120,180,255,0.22)] bg-[#0e162c] p-2 shadow-2xl z-50 animate-fade-in divide-y divide-[rgba(120,180,255,0.12)]">
                  <div className="p-1 space-y-1">
                  
                  {/* 1. Signallar */}
                  <button
                    onClick={() => handleServiceClick('/signals')}
                    className={`w-full flex items-start gap-3 p-2.5 rounded-xl text-left transition cursor-pointer ${
                      currentPath === '/signals' ? 'bg-[#3d95ff]/15 text-[#3fe0ff]' : 'hover:bg-[#111c36]/80 text-[#eaf2ff]'
                    }`}
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#3d95ff]/20 text-[#3fe0ff] shrink-0 mt-0.5">
                      <Radio className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold text-white">Signallar</span>
                          <span className="rounded bg-[#3d95ff]/20 border border-[#3d95ff]/35 px-1.5 py-0.5 text-[9px] font-mono font-bold text-[#3fe0ff]">LIVE</span>
                        </div>
                        {!isAuthenticated && (
                          <Lock className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                        )}
                      </div>
                      <span className="text-[11px] text-[#8fa2c6] block leading-tight">Jonli tahlillar & Telegram signallari</span>
                    </div>
                  </button>

                  {/* 2. Akademiya */}
                  <button
                    onClick={() => handleServiceClick('/academy')}
                    className={`w-full flex items-start gap-3 p-2.5 rounded-xl text-left transition cursor-pointer ${
                      currentPath === '/academy' ? 'bg-[#8b7cff]/15 text-[#8b7cff]' : 'hover:bg-[#111c36]/80 text-[#eaf2ff]'
                    }`}
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#8b7cff]/20 text-[#8b7cff] shrink-0 mt-0.5">
                      <BookOpen className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold text-white">Akademiya</span>
                          <span className="rounded bg-[#8b7cff]/20 border border-[#8b7cff]/35 px-1.5 py-0.5 text-[9px] font-mono font-bold text-[#8b7cff]">BEPUL</span>
                        </div>
                        {!isAuthenticated && (
                          <Lock className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                        )}
                      </div>
                      <span className="text-[11px] text-[#8fa2c6] block leading-tight">Video darsliklar va amaliy qo‘llanmalar</span>
                    </div>
                  </button>

                  {/* 3. Prop Imtihon */}
                  <button
                    onClick={() => handleServiceClick('/prop')}
                    className={`w-full flex items-start gap-3 p-2.5 rounded-xl text-left transition cursor-pointer ${
                      currentPath === '/prop' ? 'bg-amber-400/15 text-amber-300' : 'hover:bg-[#111c36]/80 text-[#eaf2ff]'
                    }`}
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-400/20 text-amber-300 shrink-0 mt-0.5">
                      <Zap className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold text-white">Prop Imtihon</span>
                          <span className="rounded bg-amber-400/20 border border-amber-400/35 px-1.5 py-0.5 text-[9px] font-mono font-bold text-amber-300">100 000 so‘m</span>
                        </div>
                        {!isAuthenticated && (
                          <Lock className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                        )}
                      </div>
                      <span className="text-[11px] text-[#8fa2c6] block leading-tight">Imtihondan o‘tib $10 000 kapital oling</span>
                    </div>
                  </button>

                  {/* 4. Reyting / Leaderboard (Har doim ochiq) */}
                  <button
                    onClick={() => handleServiceClick('/leaderboard')}
                    className={`w-full flex items-start gap-3 p-2.5 rounded-xl text-left transition cursor-pointer ${
                      currentPath === '/leaderboard' ? 'bg-[#3fe0ff]/15 text-[#3fe0ff]' : 'hover:bg-[#111c36]/80 text-[#eaf2ff]'
                    }`}
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#3fe0ff]/20 text-[#3fe0ff] shrink-0 mt-0.5">
                      <Award className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="text-xs font-bold text-white block">Reyting (Leaderboard)</span>
                      <span className="text-[11px] text-[#8fa2c6] block leading-tight">Top treyderlar va oylik natijalar</span>
                    </div>
                  </button>

                </div>
              </div>
            </>
          )}
          </div>

          <button
            onClick={() => onNavigate('/oferta')}
            className={`px-3.5 py-1.5 rounded-full text-xs xl:text-sm font-semibold transition-all cursor-pointer ${
              currentPath === '/oferta'
                ? 'bg-white/10 text-white shadow-sm'
                : 'text-[#8fa2c6] hover:text-white hover:bg-white/[0.05]'
            }`}
          >
            {t('nav.oferta')}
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
                    ? 'border-[#3fe0ff] bg-[#111c36] shadow-md shadow-[#3fe0ff]/20 ring-1 ring-[#3fe0ff]/30'
                    : 'border-[rgba(120,180,255,0.2)] bg-[#0e162c] hover:border-[rgba(120,180,255,0.4)] hover:bg-[#111c36]'
                }`}
              >
                {/* Avatar Icon / Initials */}
                <div className="flex h-8 w-8 xl:h-9 xl:w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#3d95ff] to-[#1e70eb] font-black text-xs text-white shadow-sm shrink-0">
                  {getInitials(user?.full_name)}
                </div>

                {/* Name & Quick Balances */}
                <div className="text-left whitespace-nowrap shrink-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-white max-w-[90px] xl:max-w-[150px] truncate block">
                      {user?.full_name}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] xl:text-[11px] font-semibold font-mono whitespace-nowrap">
                    <span className="text-[#3fe0ff] font-bold">${user?.current_value_usd || '0.00'}</span>
                    <span className="text-[#5e6f92]">•</span>
                    <span className="text-amber-400 font-bold flex items-center gap-0.5 whitespace-nowrap">
                      <Sparkles className="h-2.5 w-2.5 shrink-0" />
                      {user?.xp_points || 0} XP
                    </span>
                  </div>
                </div>

                <ChevronDown className={`h-3.5 w-3.5 text-[#8fa2c6] transition-transform duration-200 shrink-0 ${userDropdownOpen ? 'rotate-180 text-[#3fe0ff]' : ''}`} />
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
                  <div className="absolute right-0 top-full mt-2 w-80 rounded-3xl border border-[rgba(120,180,255,0.24)] bg-[#0e162c] p-4 shadow-2xl z-50 animate-fade-in text-[#eaf2ff]">
                  
                  {/* Profil Boshi: Foydalanuvchi Tafsilotlari */}
                  <div className="flex items-center gap-3 pb-3 border-b border-[rgba(120,180,255,0.14)]">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#3d95ff] to-[#1e70eb] font-black text-base text-white shadow-sm">
                      {getInitials(user?.full_name)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="text-sm font-bold text-white truncate">
                        {user?.full_name}
                      </h4>
                      <p className="text-xs font-mono text-[#8fa2c6]">
                        {user?.phone}
                      </p>
                      <span className={`inline-block mt-0.5 text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full ${
                        user?.role === 'TRADER'
                          ? 'bg-[#8b7cff]/20 text-[#8b7cff] border border-[#8b7cff]/35'
                          : 'bg-[#3fe0ff]/20 text-[#3fe0ff] border border-[#3fe0ff]/35'
                      }`}>
                        {user?.role === 'TRADER' ? t('user.role_trader') : t('user.role_investor')}
                      </span>
                    </div>
                  </div>

                  {/* Moliyaviy Holat Qisqacha Qutisi */}
                  <div className="my-3 grid grid-cols-2 gap-2 rounded-2xl bg-[#080d1a]/90 p-2.5 border border-white/10">
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-[#8fa2c6]">
                        {t('user.portfolio')}
                      </span>
                      <span className="text-sm font-black text-cyan-400 font-mono">
                        ${user?.current_value_usd || '0.00'}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-[#8fa2c6]">
                        {t('user.points')}
                      </span>
                      <span className="text-sm font-black text-amber-400 font-mono">
                        {user?.xp_points || 0} XP
                      </span>
                    </div>
                  </div>

                  {/* Referal Karta (Bir bosishda nusxalash) */}
                  {user?.referral_code && (
                    <div
                      onClick={handleCopyReferral}
                      className="mb-3 flex items-center justify-between rounded-xl bg-[#080d1a]/90 px-3 py-2 border border-white/10 text-xs font-semibold text-[#d6e3f8] hover:border-cyan-500/40 cursor-pointer group transition"
                      title="Referal havolani nusxalash"
                    >
                      <div className="flex items-center gap-1.5">
                        <span className="text-[#8fa2c6]">{t('user.referral_code')}:</span>
                        <span className="font-mono font-bold text-cyan-400">{user.referral_code}</span>
                      </div>
                      <div className="flex items-center gap-1 text-[11px] text-[#8fa2c6] group-hover:text-white">
                        {copiedRef ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-400" />
                            <span className="text-emerald-400 font-bold">{t('user.copied')}</span>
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
                      className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-cyan-500/80 to-blue-600/80 hover:from-cyan-500 hover:to-blue-600 border border-cyan-400/30 transition shadow-lg shadow-cyan-900/30 cursor-pointer group"
                    >
                      <div className="flex items-center gap-2.5">
                        <UserIcon className="h-4 w-4 text-white group-hover:scale-110 transition-transform" />
                        <span>{t('user.cabinet')}</span>
                      </div>
                      <ArrowUpRight className="h-3.5 w-3.5 text-white/80" />
                    </button>

                    {/* 2. Tezkor Depozit Qilish */}
                    {onOpenDeposit && (
                      <button
                        onClick={() => {
                          onOpenDeposit();
                          setUserDropdownOpen(false);
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-[#d6e3f8] hover:text-white hover:bg-white/[0.06] border border-transparent hover:border-white/10 transition cursor-pointer"
                      >
                        <Wallet className="h-4 w-4 text-emerald-400" />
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
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-[#d6e3f8] hover:text-white hover:bg-white/[0.06] border border-transparent hover:border-white/10 transition cursor-pointer"
                      >
                        <ArrowDownLeft className="h-4 w-4 text-blue-400" />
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
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-amber-300 hover:text-amber-200 hover:bg-amber-400/10 border border-transparent hover:border-amber-400/20 transition cursor-pointer"
                      >
                        <Zap className="h-4 w-4 text-amber-400" />
                        <span>{t('user.prop')}</span>
                      </button>
                    )}
                  </div>

                  {/* Chiqish Tugmasi */}
                  <div className="mt-3 pt-2 border-t border-white/10">
                    <button
                      onClick={() => {
                        logout();
                        setUserDropdownOpen(false);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 border border-rose-500/20 transition cursor-pointer"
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
            /* Tizimga Kirmagan Mehmonga Kirish/Boshlash tugmalari */
            <div className="flex items-center gap-2 xl:gap-3 shrink-0">
              <button
                onClick={() => onOpenAuth('login')}
                className="text-xs xl:text-sm font-semibold text-[#8fa2c6] hover:text-white px-3.5 py-1.5 rounded-full hover:bg-white/[0.05] transition cursor-pointer flex items-center gap-1.5"
              >
                <LogIn className="h-3.5 w-3.5 text-[#8fa2c6]" />
                <span>{t('nav.login')}</span>
              </button>
              
              <button
                type="button"
                onClick={() => onOpenAuth('register')}
                className="rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 px-4 xl:px-5 py-2 text-xs xl:text-sm font-bold text-white shadow-lg shadow-cyan-500/25 transition-all hover:scale-105 active:scale-95 cursor-pointer flex items-center gap-1.5"
              >
                <UserPlus className="h-3.5 w-3.5 text-white" />
                <span>Boshlash</span>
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
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#3d95ff] to-[#1e70eb] text-white font-bold text-xs shadow-md"
              title="Kabinetga o'tish"
            >
              {getInitials(user?.full_name)}
            </button>
          )}

          {/* Hamburger Menu Tugmasi */}
          <button
            onClick={() => {
              if (mobileMenuOpen) {
                closeMobileMenu();
              } else {
                setMobileMenuOpen(true);
              }
            }}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[rgba(120,180,255,0.25)] bg-[#0e162c] text-[#eaf2ff] cursor-pointer hover:bg-[#111c36] transition shadow-md relative z-50"
            aria-label="Menyu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5 text-white" /> : <Menu className="h-5 w-5 text-white" />}
          </button>
        </div>
      </div>

      {/* 5. Mobil & Planshet Responsive Drawer Menu */}
      {isMobileRendered && (
        <>
          {/* Orqa fon xiralashishi - Header tepasida emas, faqat pastida chiqadi */}
          <div
            className={`fixed inset-0 top-16 sm:top-20 bg-[#03060f]/80 backdrop-blur-md z-30 lg:hidden ${
              isMobileClosing ? 'modal-backdrop-exit pointer-events-none' : 'modal-backdrop-enter'
            }`}
            onClick={closeMobileMenu}
          />

          <div className={`fixed inset-x-0 top-16 sm:top-20 z-40 lg:hidden border-b border-white/10 bg-[#0c1427]/95 backdrop-blur-2xl p-4 sm:p-5 space-y-3 shadow-2xl max-h-[calc(100vh-4rem)] sm:max-h-[calc(100vh-5rem)] overflow-y-auto text-white ${
            isMobileClosing ? 'modal-drawer-exit pointer-events-none' : 'modal-drawer-enter'
          }`}>
            
            {/* Foydalanuvchi kartasi (agar tizimga kirgan bo'lsa) */}
            {isAuthenticated ? (
              <div className="rounded-2xl border border-white/10 bg-[#080d1a] p-4 mb-4 shadow-inner">
                <div className="flex items-center gap-3 pb-3 border-b border-white/10">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 font-bold text-white text-sm shadow-md shadow-cyan-500/25">
                    {getInitials(user?.full_name)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="block text-sm font-bold text-white truncate font-['Unbounded',sans-serif]">{user?.full_name}</span>
                    <span className="block text-xs font-mono text-[#7e95b7]">{user?.phone}</span>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between text-xs">
                  <div>
                    <span className="block text-[10px] font-bold uppercase text-[#7e95b7] font-mono">{t('user.portfolio')}</span>
                    <span className="text-base font-black text-emerald-400 font-mono">${user?.current_value_usd || '0.00'}</span>
                  </div>
                  <div className="text-right">
                    <span className="block text-[10px] font-bold uppercase text-[#7e95b7] font-mono">{t('user.points')}</span>
                    <span className="text-base font-black text-amber-400 font-mono">{user?.xp_points || 0} XP</span>
                  </div>
                </div>

                {/* Kabinetga tezkor o'tish tugmasi */}
                <button
                  onClick={() => {
                    onNavigate('/cabinet');
                    closeMobileMenu();
                  }}
                  className="mt-3 w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-xs shadow-lg shadow-cyan-500/25 cursor-pointer"
                >
                  <UserIcon className="h-4 w-4" />
                  <span>{t('user.cabinet')}</span>
                </button>
              </div>
            ) : null}

            {/* Asosiy navigatsiya havolalari */}
            <div className="space-y-1">
              <button
                onClick={() => { onNavigate('/'); closeMobileMenu(); }}
                className={`w-full text-left p-3 rounded-xl text-sm font-bold flex items-center gap-2.5 transition cursor-pointer ${
                  currentPath === '/' ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30' : 'text-[#d6e3f8] hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                <Home className="h-4 w-4 text-cyan-400 shrink-0" />
                <span>{t('nav.home')}</span>
              </button>

              <button
                onClick={() => { onNavigate('/traders'); closeMobileMenu(); }}
                className={`w-full text-left p-3 rounded-xl text-sm font-bold flex items-center gap-2.5 transition cursor-pointer ${
                  currentPath === '/traders' ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30' : 'text-[#d6e3f8] hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                <TrendingUp className="h-4 w-4 text-cyan-400 shrink-0" />
                <span>Treyderlar (Marketplace)</span>
              </button>
              
              <button
                onClick={() => { onNavigate('/rounds'); closeMobileMenu(); }}
                className={`w-full text-left p-3 rounded-xl text-sm font-bold flex items-center gap-2.5 transition cursor-pointer ${
                  currentPath === '/rounds' ? 'bg-purple-500/15 text-purple-300 border border-purple-500/30' : 'text-[#d6e3f8] hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                <Layers className="h-4 w-4 text-purple-400 shrink-0" />
                <span>Yig‘imlar (Collection Rounds)</span>
              </button>

              <button
                onClick={() => handleServiceClick('/signals')}
                className={`w-full text-left p-3 rounded-xl text-sm font-bold flex items-center justify-between transition cursor-pointer ${
                  currentPath === '/signals' ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30' : 'text-[#d6e3f8] hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Radio className="h-4 w-4 text-cyan-400" />
                  <span>Jonli Signallar (Telegram)</span>
                </div>
                {!isAuthenticated && (
                  <Lock className="h-4 w-4 text-amber-400 shrink-0" />
                )}
              </button>

              <button
                onClick={() => handleServiceClick('/academy')}
                className={`w-full text-left p-3 rounded-xl text-sm font-bold flex items-center justify-between transition cursor-pointer ${
                  currentPath === '/academy' ? 'bg-indigo-500/15 text-indigo-300 border border-indigo-500/30' : 'text-[#d6e3f8] hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <BookOpen className="h-4 w-4 text-indigo-400" />
                  <span>Treyding Akademiyasi (Darsliklar)</span>
                </div>
                {!isAuthenticated && (
                  <Lock className="h-4 w-4 text-amber-400 shrink-0" />
                )}
              </button>

              <button
                onClick={() => handleServiceClick('/prop')}
                className={`w-full text-left p-3 rounded-xl text-sm font-bold flex items-center justify-between transition cursor-pointer ${
                  currentPath === '/prop' ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30' : 'text-[#d6e3f8] hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Zap className="h-4 w-4 text-amber-400" />
                  <span>{t('nav.prop')}</span>
                </div>
                {!isAuthenticated && (
                  <Lock className="h-4 w-4 text-amber-400 shrink-0" />
                )}
              </button>

              <button
                onClick={() => handleServiceClick('/leaderboard')}
                className={`w-full text-left p-3 rounded-xl text-sm font-bold flex items-center gap-2.5 transition cursor-pointer ${
                  currentPath === '/leaderboard' ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30' : 'text-[#d6e3f8] hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                <Award className="h-4 w-4 text-amber-400" />
                <span>{t('nav.leaderboard')}</span>
              </button>

              <button
                onClick={() => { onNavigate('/oferta'); closeMobileMenu(); }}
                className={`w-full text-left p-3 rounded-xl text-sm font-bold flex items-center gap-2.5 transition cursor-pointer ${
                  currentPath === '/oferta' ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30' : 'text-[#d6e3f8] hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                <FileText className="h-4 w-4 text-cyan-400" />
                <span>{t('nav.oferta')}</span>
              </button>
            </div>

            {/* Autentifikatsiya amallari */}
            {isAuthenticated ? (
              <div className="pt-3 border-t border-white/10 space-y-2">
                <button
                  onClick={() => { logout(); closeMobileMenu(); }}
                  className="w-full text-left p-3 rounded-xl text-sm font-bold text-rose-400 hover:bg-rose-500/15 flex items-center gap-2 transition cursor-pointer"
                >
                  <LogOut className="h-4 w-4" />
                  <span>{t('nav.logout')}</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/10">
                <button
                  onClick={() => { onOpenAuth('login'); closeMobileMenu(); }}
                  className="py-3 rounded-xl border border-white/15 bg-white/5 text-center text-xs font-bold text-white hover:bg-white/10 transition shadow-inner cursor-pointer"
                >
                  {t('nav.login')}
                </button>
                <button
                  onClick={() => { onOpenAuth('register'); closeMobileMenu(); }}
                  className="py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-center text-xs font-bold text-white shadow-lg shadow-cyan-500/25 transition cursor-pointer"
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
