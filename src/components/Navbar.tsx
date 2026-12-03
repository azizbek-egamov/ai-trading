import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from '../context/LanguageContext';
import { useLoading } from '../context/LoadingContext';
import { useModalAnimation } from '../hooks/useModalAnimation';
import {
  Award,
  User as UserIcon,
  LogOut,
  ChevronDown,
  ArrowUpRight,
  Wallet,
  ArrowDownLeft,
  Copy,
  Check,
  Home,
  TrendingUp,
  DollarSign,
  Zap,
  BookOpen,
  FileText,
  Menu,
  X,
  ArrowRight,
  Bot,
  Send,
  Globe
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

export type NavSectionKey = 'asosiy' | 'imkoniyatlar' | 'statistika' | 'tarif' | 'leaderlar' | 'faq' | 'oferta';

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

  const [activeSection, setActiveSection] = useState<NavSectionKey>(() => {
    if (currentPath === '/leaderboard') return 'leaderlar';
    if (currentPath === '/oferta') return 'oferta';
    return 'asosiy';
  });
  const activeSectionRef = useRef<NavSectionKey>(activeSection);
  activeSectionRef.current = activeSection;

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
  const [copiedRef, setCopiedRef] = useState(false);

  const userMenuRef = useRef<HTMLDivElement>(null);
  const hoverTimeoutRef = useRef<any>(null);
  const isProgrammaticScroll = useRef(false);
  const scrollStopTimer = useRef<any>(null);
  const ticking = useRef(false);

  // Robust Viewport-based Section Detection (Using getBoundingClientRect)
  const determineActiveSection = useCallback(() => {
    if (currentPath !== '/') return;

    // 1. If at the very top of the page
    if (window.scrollY < 120) {
      setActiveSection('asosiy');
      return;
    }

    // 2. If scrolled to the bottom of the page
    const isBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 70;
    if (isBottom) {
      setActiveSection('faq');
      return;
    }

    // Trigger checkpoint at user's natural viewing height (upper 35% of viewport)
    const checkpoint = window.innerHeight * 0.35;

    const sections: { id: string; key: NavSectionKey }[] = [
      { id: 'imkoniyatlar', key: 'imkoniyatlar' },
      { id: 'statistika', key: 'statistika' },
      { id: 'leaderboard', key: 'leaderlar' },
      { id: 'faq', key: 'faq' },
    ];

    // Priority 1: Checkpoint is directly inside the section boundaries
    for (const sec of sections) {
      const el = document.getElementById(sec.id);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= checkpoint && rect.bottom > checkpoint) {
          // If in TwoTracksSection and user previously clicked 'tarif', keep 'tarif' active
          if (sec.key === 'imkoniyatlar' && activeSectionRef.current === 'tarif') {
            return;
          }
          setActiveSection(sec.key);
          return;
        }
      }
    }

    // Priority 2: Closest section above checkpoint (handles gaps/paddings between sections)
    let closestKey: NavSectionKey | null = null;
    let closestDist = Infinity;

    for (const sec of sections) {
      const el = document.getElementById(sec.id);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= checkpoint) {
          const dist = checkpoint - rect.top;
          if (dist < closestDist) {
            closestDist = dist;
            closestKey = sec.key;
          }
        }
      }
    }

    if (closestKey) {
      if (closestKey === 'imkoniyatlar' && activeSectionRef.current === 'tarif') {
        return;
      }
      setActiveSection(closestKey);
    } else {
      setActiveSection('asosiy');
    }
  }, [currentPath]);

  // Sync route changes with active section
  useEffect(() => {
    if (currentPath === '/leaderboard') {
      setActiveSection('leaderlar');
    } else if (currentPath === '/oferta') {
      setActiveSection('oferta');
    } else if (currentPath === '/') {
      determineActiveSection();
    }
  }, [currentPath, determineActiveSection]);

  // Real-time Smooth Scroll Listener with zero freezing
  useEffect(() => {
    if (currentPath !== '/') return;

    const unlockProgrammatic = () => {
      isProgrammaticScroll.current = false;
      if (scrollStopTimer.current) clearTimeout(scrollStopTimer.current);
    };

    window.addEventListener('wheel', unlockProgrammatic, { passive: true });
    window.addEventListener('touchstart', unlockProgrammatic, { passive: true });
    window.addEventListener('touchmove', unlockProgrammatic, { passive: true });
    window.addEventListener('keydown', unlockProgrammatic, { passive: true });
    window.addEventListener('mousedown', unlockProgrammatic, { passive: true });

    const handleScroll = () => {
      // If auto-scrolling from click, keep active section until scroll animation settles
      if (isProgrammaticScroll.current) {
        if (scrollStopTimer.current) clearTimeout(scrollStopTimer.current);
        scrollStopTimer.current = setTimeout(() => {
          isProgrammaticScroll.current = false;
          determineActiveSection();
        }, 120);
        return;
      }

      // Real-time 60fps/120fps smooth update on manual scrolling
      if (!ticking.current) {
        window.requestAnimationFrame(() => {
          determineActiveSection();
          ticking.current = false;
        });
        ticking.current = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('wheel', unlockProgrammatic);
      window.removeEventListener('touchstart', unlockProgrammatic);
      window.removeEventListener('touchmove', unlockProgrammatic);
      window.removeEventListener('keydown', unlockProgrammatic);
      window.removeEventListener('mousedown', unlockProgrammatic);
      if (scrollStopTimer.current) clearTimeout(scrollStopTimer.current);
    };
  }, [currentPath, determineActiveSection]);

  // Click outside to close user dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setUserDropdownOpen(false);
      }
    };

    const handleEscKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setUserDropdownOpen(false);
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

  const handleMouseEnter = () => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    setUserDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setUserDropdownOpen(false);
    }, 200);
  };

  const getInitials = (name?: string) => {
    if (!name) return 'XF';
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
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

  const handleNavClick = (sectionKey: NavSectionKey, targetId?: string, targetPath?: string) => {
    setActiveSection(sectionKey);
    activeSectionRef.current = sectionKey;
    closeMobileMenu();

    if (targetPath) {
      onNavigate(targetPath);
      return;
    }

    if (currentPath !== '/') {
      onNavigate('/');
      setTimeout(() => {
        if (!targetId || targetId === 'asosiy' || targetId === 'hero') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          const el = document.getElementById(targetId);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 150);
      return;
    }

    // Set programmatic scroll lock only for the smooth animation period
    isProgrammaticScroll.current = true;
    if (scrollStopTimer.current) clearTimeout(scrollStopTimer.current);
    scrollStopTimer.current = setTimeout(() => {
      isProgrammaticScroll.current = false;
    }, 1000);

    if (!targetId || targetId === 'asosiy' || targetId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const el = document.getElementById(targetId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const getNavLinkClass = (sectionKey: NavSectionKey) => {
    const isActive = activeSection === sectionKey;
    return `px-3.5 py-1.5 rounded-full text-xs xl:text-sm transition-all cursor-pointer whitespace-nowrap ${
      isActive
        ? 'bg-gradient-to-r from-[#ff2a44] to-[#d60029] text-white shadow-[0_0_18px_rgba(255,42,68,0.5)] font-bold border border-[#ff2a44]/80'
        : 'text-[#9ca3af] hover:text-white hover:bg-white/[0.08] font-medium'
    }`;
  };

  return (
    <header className={`sticky top-0 z-50 border-b border-[rgba(255,42,68,0.22)] bg-[#06070a]/95 backdrop-blur-xl transition-all shadow-[0_4px_30px_rgba(0,0,0,0.85)] ${
      isLoaded ? 'animate-navbar-entrance' : 'opacity-0 -translate-y-4'
    }`}>
      <div className="relative z-50 mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between px-3 sm:px-6 lg:px-6 xl:px-8">
        
        {/* 1. Brand Logo: XF AI by XORAZM FOREX */}
        <button
          onClick={() => handleNavClick('asosiy', 'asosiy')}
          className="flex items-center gap-2.5 xl:gap-3 text-left group cursor-pointer focus:outline-none shrink-0"
        >
          <div className="flex items-center gap-2">
            <span className="text-xl sm:text-2xl font-black font-['Unbounded',sans-serif] tracking-tight text-white group-hover:text-[#ff2a44] transition-colors whitespace-nowrap">
              XF <span className="text-[#ff2a44] drop-shadow-[0_0_15px_rgba(255,42,68,0.6)]">AI</span>
            </span>
          </div>
          <div className="hidden sm:block border-l border-white/10 pl-2.5 -my-1">
            <span className="text-[9px] font-mono font-bold uppercase tracking-[0.2em] text-[#9ca3af] whitespace-nowrap block">
              by XORAZM FOREX
            </span>
          </div>
        </button>

        {/* 2. Desktop Navigation Menu with ACTIVE HIGHLIGHT on click/scroll */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5 shrink-0 bg-[#0d0f15]/90 border border-white/10 rounded-full px-3 py-1.5 backdrop-blur-md shadow-inner">
          <button
            onClick={() => handleNavClick('asosiy', 'asosiy')}
            className={getNavLinkClass('asosiy')}
          >
            Asosiy
          </button>

          <button
            onClick={() => handleNavClick('imkoniyatlar', 'imkoniyatlar')}
            className={getNavLinkClass('imkoniyatlar')}
          >
            Imkoniyatlar
          </button>

          <button
            onClick={() => handleNavClick('statistika', 'statistika')}
            className={getNavLinkClass('statistika')}
          >
            Statistika
          </button>

          <button
            onClick={() => handleNavClick('tarif', 'tarif')}
            className={getNavLinkClass('tarif')}
          >
            Tarif
          </button>

          <button
            onClick={() => handleNavClick('leaderlar', 'leaderboard', '/leaderboard')}
            className={getNavLinkClass('leaderlar')}
          >
            Leaderlar
          </button>

          <button
            onClick={() => handleNavClick('faq', 'faq')}
            className={getNavLinkClass('faq')}
          >
            FAQ
          </button>

          <button
            onClick={() => handleNavClick('oferta', undefined, '/oferta')}
            className={getNavLinkClass('oferta')}
          >
            Oferta
          </button>
        </nav>

        {/* 3. Right Side: Auth / Cabinet Controls */}
        <div className="hidden lg:flex items-center gap-2 xl:gap-3 shrink-0">
          {isAuthenticated ? (
            <div
              className="relative shrink-0 flex items-center gap-3"
              ref={userMenuRef}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              {/* Shaxsiy Kabinet CTA Button */}
              <button
                onClick={() => onNavigate('/cabinet')}
                className="rounded-full bg-gradient-to-r from-[#ff2a44] to-[#d60029] hover:from-[#ff4158] hover:to-[#ff2a44] px-4 py-2 text-xs font-bold text-white shadow-[0_0_20px_rgba(255,42,68,0.35)] transition-all hover:scale-105 active:scale-95 cursor-pointer flex items-center gap-1.5"
              >
                <UserIcon className="h-3.5 w-3.5 text-white" />
                <span>Shaxsiy kabinet</span>
              </button>

              {/* User Avatar Chip */}
              <button
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className={`flex items-center gap-2 rounded-2xl border px-2.5 py-1.5 transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  userDropdownOpen || currentPath === '/cabinet'
                    ? 'border-[#ff2a44] bg-[#141722] shadow-md shadow-[#ff2a44]/20'
                    : 'border-white/10 bg-[#0d0f15] hover:border-[#ff2a44]/50'
                }`}
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#ff2a44] to-[#99001a] font-black text-xs text-white shadow-sm shrink-0">
                  {getInitials(user?.full_name)}
                </div>
                <div className="text-left whitespace-nowrap shrink-0">
                  <span className="text-xs font-bold text-white max-w-[100px] truncate block">
                    {user?.full_name}
                  </span>
                  <span className="text-[10px] text-emerald-400 font-mono font-bold">
                    ${(parseFloat(user?.current_value_usd || '0') + parseFloat(user?.wallet_balance_usd || '0')).toFixed(2)}
                  </span>
                </div>
                <ChevronDown className={`h-3 w-3 text-[#9ca3af] transition-transform duration-200 ${userDropdownOpen ? 'rotate-180 text-[#ff2a44]' : ''}`} />
              </button>

              {/* Dropdown Menu */}
              {userDropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40 bg-transparent cursor-default"
                    onClick={(e) => {
                      e.stopPropagation();
                      setUserDropdownOpen(false);
                    }}
                  />
                  <div className="absolute right-0 top-full mt-2 w-72 rounded-2xl border border-[rgba(255,42,68,0.25)] bg-[#0d0f15] p-3.5 shadow-2xl z-50 animate-fade-in text-white">
                    <div className="flex items-center gap-3 pb-3 border-b border-white/10">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#ff2a44] to-[#99001a] font-black text-sm text-white">
                        {getInitials(user?.full_name)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className="text-xs font-bold text-white truncate">{user?.full_name}</h4>
                        <p className="text-[11px] font-mono text-[#9ca3af]">{user?.phone}</p>
                        <span className="inline-block mt-0.5 text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded-full bg-[#ff2a44]/15 text-[#ff596f] border border-[#ff2a44]/30">
                          {user?.role === 'TRADER' ? 'Treyder' : 'Investor'}
                        </span>
                      </div>
                    </div>

                    {/* Quick Referral */}
                    {user?.referral_code && (
                      <div
                        onClick={handleCopyReferral}
                        className="my-2.5 flex items-center justify-between rounded-xl bg-black/40 px-3 py-2 border border-white/10 text-xs text-[#d1d5db] hover:border-[#ff2a44]/40 cursor-pointer transition"
                      >
                        <span className="text-[11px] text-[#9ca3af]">Referal (5%):</span>
                        <div className="flex items-center gap-1 font-mono font-bold text-[#ff596f]">
                          {copiedRef ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-400" />
                              <span className="text-emerald-400">Nusxalandi</span>
                            </>
                          ) : (
                            <>
                              <span>{user.referral_code}</span>
                              <Copy className="h-3 w-3 text-[#9ca3af]" />
                            </>
                          )}
                        </div>
                      </div>
                    )}

                    <div className="space-y-1">
                      <button
                        onClick={() => {
                          onNavigate('/cabinet');
                          setUserDropdownOpen(false);
                        }}
                        className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold text-white bg-[#ff2a44]/15 hover:bg-[#ff2a44]/25 border border-[#ff2a44]/30 transition cursor-pointer"
                      >
                        <span className="flex items-center gap-2">
                          <UserIcon className="h-4 w-4 text-[#ff2a44]" />
                          Kabinetga o'tish
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#ff2a44]" />
                      </button>

                      {onOpenDeposit && (
                        <button
                          onClick={() => {
                            onOpenDeposit();
                            setUserDropdownOpen(false);
                          }}
                          className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-[#d1d5db] hover:text-white hover:bg-white/[0.06] transition cursor-pointer"
                        >
                          <Wallet className="h-4 w-4 text-emerald-400" />
                          <span>Sarmoya kiritish</span>
                        </button>
                      )}

                      {onOpenWithdraw && (
                        <button
                          onClick={() => {
                            onOpenWithdraw();
                            setUserDropdownOpen(false);
                          }}
                          className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-[#d1d5db] hover:text-white hover:bg-white/[0.06] transition cursor-pointer"
                        >
                          <ArrowDownLeft className="h-4 w-4 text-[#ff2a44]" />
                          <span>Pul yechish (Har juma)</span>
                        </button>
                      )}
                    </div>

                    <div className="mt-2 pt-2 border-t border-white/10">
                      <button
                        onClick={() => {
                          logout();
                          setUserDropdownOpen(false);
                        }}
                        className="w-full flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold text-rose-400 hover:bg-rose-500/10 transition cursor-pointer"
                      >
                        <LogOut className="h-3.5 w-3.5" />
                        <span>Chiqish</span>
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          ) : (
            /* Guest Actions: Kirish + Ro'yxatdan o'tish -> */
            <div className="flex items-center gap-2 xl:gap-3 shrink-0">
              <button
                onClick={() => onOpenAuth('login')}
                className="text-xs xl:text-sm font-semibold text-[#9ca3af] hover:text-white px-3.5 py-1.5 rounded-full hover:bg-white/[0.05] transition cursor-pointer"
              >
                Kirish
              </button>
              
              <button
                type="button"
                onClick={() => onOpenAuth('register')}
                className="rounded-full bg-gradient-to-r from-[#ff2a44] to-[#d60029] hover:from-[#ff4158] hover:to-[#ff2a44] px-4 xl:px-5 py-2 text-xs xl:text-sm font-bold text-white shadow-[0_0_20px_rgba(255,42,68,0.4)] transition-all hover:scale-105 active:scale-95 cursor-pointer flex items-center gap-1.5"
              >
                <span>Ro'yxatdan o'tish</span>
                <ArrowRight className="h-3.5 w-3.5 text-white" />
              </button>
            </div>
          )}
        </div>

        {/* 4. Mobile Menu Button */}
        <div className="lg:hidden flex items-center gap-2">
          {isAuthenticated && (
            <button
              onClick={() => {
                onNavigate('/cabinet');
                setMobileMenuOpen(false);
              }}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#ff2a44] to-[#99001a] text-white font-bold text-xs shadow-md shadow-[#ff2a44]/25"
            >
              {getInitials(user?.full_name)}
            </button>
          )}

          <button
            onClick={() => {
              if (mobileMenuOpen) closeMobileMenu();
              else setMobileMenuOpen(true);
            }}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[rgba(255,42,68,0.25)] bg-[#0d0f15] text-white cursor-pointer hover:bg-[#141722] transition shadow-md relative z-50"
            aria-label="Menyu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5 text-white" /> : <Menu className="h-5 w-5 text-white" />}
          </button>
        </div>
      </div>

      {/* 5. Mobile Drawer with Active Highlighting */}
      {isMobileRendered && (
        <>
          <div
            className={`fixed inset-0 top-16 sm:top-20 bg-black/80 backdrop-blur-md z-30 lg:hidden ${
              isMobileClosing ? 'modal-backdrop-exit pointer-events-none' : 'modal-backdrop-enter'
            }`}
            onClick={closeMobileMenu}
          />

          <div className={`fixed inset-x-0 top-16 sm:top-20 z-40 lg:hidden border-b border-[rgba(255,42,68,0.2)] bg-[#090b10]/95 backdrop-blur-2xl p-4 sm:p-5 space-y-3 shadow-2xl max-h-[calc(100vh-4rem)] sm:max-h-[calc(100vh-5rem)] overflow-y-auto text-white ${
            isMobileClosing ? 'modal-drawer-exit pointer-events-none' : 'modal-drawer-enter'
          }`}>
            {isAuthenticated && (
              <div className="rounded-2xl border border-[rgba(255,42,68,0.25)] bg-[#0d0f15] p-3.5 mb-3">
                <div className="flex items-center gap-3 pb-2.5 border-b border-white/10">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#ff2a44] to-[#99001a] font-bold text-white text-xs">
                    {getInitials(user?.full_name)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="block text-sm font-bold text-white truncate font-['Unbounded',sans-serif]">{user?.full_name}</span>
                    <span className="block text-xs font-mono text-[#9ca3af]">{user?.phone}</span>
                  </div>
                </div>
                <div className="mt-2.5 flex items-center justify-between text-xs font-mono">
                  <span className="text-[#9ca3af]">Balans:</span>
                  <span className="font-bold text-emerald-400 text-sm">
                    ${(parseFloat(user?.current_value_usd || '0') + parseFloat(user?.wallet_balance_usd || '0')).toFixed(2)}
                  </span>
                </div>
                <button
                  onClick={() => {
                    onNavigate('/cabinet');
                    closeMobileMenu();
                  }}
                  className="mt-3 w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-[#ff2a44] to-[#d60029] text-white font-bold text-xs shadow-md shadow-[#ff2a44]/30 cursor-pointer"
                >
                  <UserIcon className="h-4 w-4" />
                  <span>Shaxsiy kabinet</span>
                </button>
              </div>
            )}

            <div className="space-y-1">
              <button
                onClick={() => handleNavClick('asosiy', 'asosiy')}
                className={`w-full text-left p-3 rounded-xl text-sm flex items-center gap-2.5 transition cursor-pointer ${
                  activeSection === 'asosiy'
                    ? 'bg-gradient-to-r from-[#ff2a44] to-[#d60029] text-white border border-[#ff2a44]/80 shadow-[0_0_15px_rgba(255,42,68,0.4)] font-bold'
                    : 'text-[#9ca3af] hover:bg-white/[0.06] hover:text-white font-medium'
                }`}
              >
                <Home className="h-4 w-4" />
                <span>Asosiy</span>
              </button>

              <button
                onClick={() => handleNavClick('imkoniyatlar', 'imkoniyatlar')}
                className={`w-full text-left p-3 rounded-xl text-sm flex items-center gap-2.5 transition cursor-pointer ${
                  activeSection === 'imkoniyatlar'
                    ? 'bg-gradient-to-r from-[#ff2a44] to-[#d60029] text-white border border-[#ff2a44]/80 shadow-[0_0_15px_rgba(255,42,68,0.4)] font-bold'
                    : 'text-[#9ca3af] hover:bg-white/[0.06] hover:text-white font-medium'
                }`}
              >
                <Zap className="h-4 w-4" />
                <span>Imkoniyatlar</span>
              </button>

              <button
                onClick={() => handleNavClick('statistika', 'statistika')}
                className={`w-full text-left p-3 rounded-xl text-sm flex items-center gap-2.5 transition cursor-pointer ${
                  activeSection === 'statistika'
                    ? 'bg-gradient-to-r from-[#ff2a44] to-[#d60029] text-white border border-[#ff2a44]/80 shadow-[0_0_15px_rgba(255,42,68,0.4)] font-bold'
                    : 'text-[#9ca3af] hover:bg-white/[0.06] hover:text-white font-medium'
                }`}
              >
                <TrendingUp className="h-4 w-4" />
                <span>Statistika</span>
              </button>

              <button
                onClick={() => handleNavClick('tarif', 'tarif')}
                className={`w-full text-left p-3 rounded-xl text-sm flex items-center gap-2.5 transition cursor-pointer ${
                  activeSection === 'tarif'
                    ? 'bg-gradient-to-r from-[#ff2a44] to-[#d60029] text-white border border-[#ff2a44]/80 shadow-[0_0_15px_rgba(255,42,68,0.4)] font-bold'
                    : 'text-[#9ca3af] hover:bg-white/[0.06] hover:text-white font-medium'
                }`}
              >
                <DollarSign className="h-4 w-4" />
                <span>Tarif</span>
              </button>

              <button
                onClick={() => handleNavClick('leaderlar', 'leaderboard', '/leaderboard')}
                className={`w-full text-left p-3 rounded-xl text-sm flex items-center gap-2.5 transition cursor-pointer ${
                  activeSection === 'leaderlar'
                    ? 'bg-gradient-to-r from-[#ff2a44] to-[#d60029] text-white border border-[#ff2a44]/80 shadow-[0_0_15px_rgba(255,42,68,0.4)] font-bold'
                    : 'text-[#9ca3af] hover:bg-white/[0.06] hover:text-white font-medium'
                }`}
              >
                <Award className="h-4 w-4" />
                <span>Leaderlar</span>
              </button>

              <button
                onClick={() => handleNavClick('faq', 'faq')}
                className={`w-full text-left p-3 rounded-xl text-sm flex items-center gap-2.5 transition cursor-pointer ${
                  activeSection === 'faq'
                    ? 'bg-gradient-to-r from-[#ff2a44] to-[#d60029] text-white border border-[#ff2a44]/80 shadow-[0_0_15px_rgba(255,42,68,0.4)] font-bold'
                    : 'text-[#9ca3af] hover:bg-white/[0.06] hover:text-white font-medium'
                }`}
              >
                <BookOpen className="h-4 w-4" />
                <span>FAQ</span>
              </button>

              <button
                onClick={() => handleNavClick('oferta', undefined, '/oferta')}
                className={`w-full text-left p-3 rounded-xl text-sm flex items-center gap-2.5 transition cursor-pointer ${
                  activeSection === 'oferta'
                    ? 'bg-gradient-to-r from-[#ff2a44] to-[#d60029] text-white border border-[#ff2a44]/80 shadow-[0_0_15px_rgba(255,42,68,0.4)] font-bold'
                    : 'text-[#9ca3af] hover:bg-white/[0.06] hover:text-white font-medium'
                }`}
              >
                <FileText className="h-4 w-4" />
                <span>Oferta</span>
              </button>

              <div className="pt-2 border-t border-white/10 space-y-1.5">
                <a
                  href="https://t.me/xorazmforexadminAI_bot"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-left p-3 rounded-xl text-xs font-bold text-cyan-300 bg-cyan-950/20 border border-cyan-500/30 flex items-center justify-between transition"
                >
                  <span className="flex items-center gap-2">
                    <Bot className="h-4 w-4 text-cyan-400" />
                    <span>AI bilan Gaplashish</span>
                  </span>
                  <Send className="h-3.5 w-3.5 text-cyan-400" />
                </a>

                <a
                  href="https://t.me/xfprop"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-left p-3 rounded-xl text-xs font-bold text-emerald-300 bg-emerald-950/20 border border-emerald-500/30 flex items-center justify-between transition"
                >
                  <span className="flex items-center gap-2">
                    <Globe className="h-4 w-4 text-emerald-400" />
                    <span>Jonli Admin (@xfprop)</span>
                  </span>
                  <Send className="h-3.5 w-3.5 text-emerald-400" />
                </a>
              </div>
            </div>

            {isAuthenticated ? (
              <div className="pt-3 border-t border-white/10">
                <button
                  onClick={() => { logout(); closeMobileMenu(); }}
                  className="w-full text-left p-3 rounded-xl text-sm font-bold text-rose-400 hover:bg-rose-500/15 flex items-center gap-2 transition cursor-pointer"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Chiqish</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/10">
                <button
                  onClick={() => { onOpenAuth('login'); closeMobileMenu(); }}
                  className="py-3 rounded-xl border border-white/15 bg-white/5 text-center text-xs font-bold text-white hover:bg-white/10 transition cursor-pointer"
                >
                  Kirish
                </button>
                <button
                  onClick={() => { onOpenAuth('register'); closeMobileMenu(); }}
                  className="py-3 rounded-xl bg-gradient-to-r from-[#ff2a44] to-[#d60029] text-center text-xs font-bold text-white shadow-lg shadow-[#ff2a44]/30 transition cursor-pointer"
                >
                  Ro'yxatdan o'tish
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </header>
  );
};
