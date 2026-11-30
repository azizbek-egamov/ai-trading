import React, { useState, useEffect, Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { WebSocketProvider, useWebSocket } from './context/WebSocketContext';
import { LanguageProvider, useTranslation } from './context/LanguageContext';
import { LoadingProvider, useLoading } from './context/LoadingContext';
import { api } from './services/api';
import { InvestmentPool, NAVHistoryPoint, TradeSession } from './types';

import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { LivePulseTicker } from './components/LivePulseTicker';
import { LiveNotifications } from './components/LiveNotifications';
import { HeroSection } from './components/HeroSection';
import { TwoTracksSection } from './components/TwoTracksSection';
import { RealResultsSection } from './components/RealResultsSection';
import { InvestmentCalculator } from './components/InvestmentCalculator';
import { TradersEcosystemCard } from './components/TradersEcosystemCard';
import { HowItWorksSection } from './components/HowItWorksSection';
import { FAQSection } from './components/FAQSection';
import { LiveSignalsSection } from './components/LiveSignalsSection';
import { AcademySection } from './components/AcademySection';
import { CollectionRoundsSection } from './components/CollectionRoundsSection';
import { NAVChartSection } from './components/NAVChartSection';
import { TradersMarketplaceSection } from './components/TradersMarketplaceSection';
import { FeaturesSection } from './components/FeaturesSection';
import { PropTradingSection } from './components/PropTradingSection';
import { LeaderboardSection } from './components/LeaderboardSection';
import { Footer } from './components/Footer';

import { AuthModal } from './components/AuthModal';
import { OnboardingModal } from './components/OnboardingModal';
import { DepositModal } from './components/DepositModal';
import { WithdrawModal } from './components/WithdrawModal';
import { PropExamModal } from './components/PropExamModal';
import { AllocateModal } from './components/AllocateModal';
import { PhonePromptModal } from './components/PhonePromptModal';
import { FloatingSupportWidget } from './components/FloatingSupportWidget';
import { OfertaPage } from './pages/OfertaPage';

import { CheckCircle2, AlertTriangle, X, Loader2, Lock, DollarSign, Zap, Coins } from 'lucide-react';

// Lazy loaded heavy components for optimal performance & code splitting
const InvestorCabinet = lazy(() => import('./components/InvestorCabinet').then(m => ({ default: m.InvestorCabinet })));

const FallbackLoader: React.FC = () => (
  <div className="flex min-h-[60vh] items-center justify-center">
    <div className="flex flex-col items-center gap-3">
      <Loader2 className="h-8 w-8 animate-spin text-emerald-600" />
      <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Yuklanmoqda...</span>
    </div>
  </div>
);

// Xizmatlar bo'limi uchun faqat login qilganlarga ruxsat beruvchi himoya komponenti
const ProtectedServiceRoute: React.FC<{ children: React.ReactNode; onLogin: () => void; title: string }> = ({
  children,
  onLogin,
  title,
}) => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return (
      <div className="mx-auto max-w-xl py-24 px-4 text-center animate-fade-in relative z-10">
        <div className="rounded-3xl border border-[rgba(255,42,68,0.25)] bg-[#090b10]/95 backdrop-blur-xl p-8 sm:p-10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-8 -mr-8 w-36 h-36 bg-[#ff2a44]/10 rounded-full blur-2xl pointer-events-none" />
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#ff2a44]/15 text-[#ff2a44] border border-[#ff2a44]/35 shadow-lg mb-4">
            <Lock className="h-8 w-8" />
          </div>
          <span className="inline-block rounded-full bg-[#ff2a44]/15 border border-[#ff2a44]/35 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#ff596f] mb-3 font-mono">
            A'zolik talab qilinadi
          </span>
          <h3 className="text-2xl font-black text-white font-['Unbounded',sans-serif]">{title} bo‘limi yopiq</h3>
          <p className="text-sm text-[#9ca3af] mt-3 max-w-md mx-auto leading-relaxed font-sans">
            Ushbu xizmatdan to‘liq foydalanish uchun shaxsiy hisobingizga kiring yoki bepul ro‘yxatdan o‘ting.
          </p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <button
              onClick={onLogin}
              className="rounded-xl bg-gradient-to-r from-[#ff2a44] to-[#d60029] hover:from-[#ff4158] hover:to-[#ff2a44] px-8 py-3.5 text-xs font-bold text-white shadow-lg shadow-[#ff2a44]/30 cursor-pointer transition transform hover:-translate-y-0.5"
            >
              Tizimga Kirish
            </button>
          </div>
        </div>
      </div>
    );
  }
  return <>{children}</>;
};

const AppContent: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, user, isPhonePromptOpen, setIsPhonePromptOpen } = useAuth();
  const { latestAlert, clearAlert } = useWebSocket();
  const { t } = useTranslation();
  const { setIsLoaded } = useLoading();

  // Modals
  const [authModal, setAuthModal] = useState<{ isOpen: boolean; mode: 'login' | 'register' }>({
    isOpen: false,
    mode: 'login',
  });
  const [onboardingModalOpen, setOnboardingModalOpen] = useState(false);
  const [onboardingRole, setOnboardingRole] = useState<'INVESTOR' | 'TRADER' | null>(null);
  const [depositModalOpen, setDepositModalOpen] = useState(false);
  const [depositInitialAmount, setDepositInitialAmount] = useState<number>(100);
  const [depositTargetPool, setDepositTargetPool] = useState<InvestmentPool | null>(null);
  const [withdrawModalOpen, setWithdrawModalOpen] = useState(false);
  const [propModalOpen, setPropModalOpen] = useState(false);
  const [allocateModalOpen, setAllocateModalOpen] = useState(false);
  const [allocateTargetPool, setAllocateTargetPool] = useState<InvestmentPool | null>(null);

  // Pool & Market Data
  const [pool, setPool] = useState<InvestmentPool | null>(null);
  const [pools, setPools] = useState<InvestmentPool[]>([]);
  const [navHistory, setNavHistory] = useState<NAVHistoryPoint[]>([]);
  const [sessions, setSessions] = useState<TradeSession[]>([]);

  const loadData = () => {
    api.get('/invest/pool/').then((res) => setPool(res.data)).catch(console.error);
    api.get('/invest/pools/').then((res) => setPools(res.data)).catch(console.error);
    api.get('/invest/nav-history/').then((res) => setNavHistory(res.data)).catch(console.error);
    api.get('/invest/sessions/').then((res) => setSessions(res.data)).catch(console.error);
  };

  useEffect(() => {
    loadData();

    // Check referral query param on mount and save to localStorage
    const params = new URLSearchParams(window.location.search);
    const ref = params.get('ref');
    if (ref) {
      localStorage.setItem('xf_ref', ref.trim().toUpperCase());
      if (!isAuthenticated) {
        setOnboardingRole(null);
        setOnboardingModalOpen(true);
      }
    }

    const handleCustomAuthOpen = (e: any) => {
      const mode = e.detail || 'register';
      if (mode === 'register') {
        setOnboardingModalOpen(true);
      } else {
        setAuthModal({ isOpen: true, mode: 'login' });
      }
    };
    window.addEventListener('open-auth-modal', handleCustomAuthOpen);
    return () => window.removeEventListener('open-auth-modal', handleCustomAuthOpen);
  }, []);

  // Majburiy Onboarding: Foydalanuvchi kirgan, lekin kvestdan o'tmagan bo'lsa
  useEffect(() => {
    if (isAuthenticated && user && user.is_onboarded === false) {
      setOnboardingModalOpen(true);
    }
  }, [isAuthenticated, user?.is_onboarded]);

  const handleOpenAuth = (mode: 'login' | 'register') => {
    if (mode === 'register') {
      setOnboardingRole(null);
      setOnboardingModalOpen(true);
    } else {
      setAuthModal({ isOpen: true, mode: 'login' });
    }
  };

  const handleOpenOnboarding = (role?: 'INVESTOR' | 'TRADER') => {
    setOnboardingRole(role || null);
    setOnboardingModalOpen(true);
  };

  const handleOpenDeposit = (targetPool?: InvestmentPool, initialAmount?: number) => {
    if (initialAmount) setDepositInitialAmount(initialAmount);
    if (!isAuthenticated) {
      setOnboardingRole('INVESTOR');
      setOnboardingModalOpen(true);
    } else {
      setDepositTargetPool(targetPool || null);
      setDepositModalOpen(true);
    }
  };

  const handleOpenAllocate = (targetPool?: InvestmentPool) => {
    if (!isAuthenticated) {
      setAuthModal({ isOpen: true, mode: 'login' });
    } else {
      setAllocateTargetPool(targetPool || null);
      setAllocateModalOpen(true);
    }
  };

  const handleOpenWithdraw = () => {
    if (!isAuthenticated) {
      setAuthModal({ isOpen: true, mode: 'login' });
    } else {
      setWithdrawModalOpen(true);
    }
  };

  const handleOpenPropModal = () => {
    if (!isAuthenticated) {
      setOnboardingRole('TRADER');
      setOnboardingModalOpen(true);
    } else {
      setPropModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#060a16] text-[#eaf2ff] selection:bg-[#3d95ff]/30 selection:text-[#3fe0ff] flex flex-col justify-between pb-20 md:pb-0">
      
      {/* 1. Seamless XF Loading Screen Animation */}
      <LoadingScreen onLoaded={() => setIsLoaded(true)} />

      {/* Global WebSocket Alert Banner */}
      {latestAlert && (
        <div className="fixed top-24 right-5 z-50 max-w-md animate-fade-in">
          <div className="flex items-start gap-3 rounded-2xl border border-[rgba(120,180,255,0.25)] bg-[#0e162c]/90 p-4 shadow-2xl backdrop-blur-xl text-[#eaf2ff]">
            {latestAlert.type === 'PROFIT' ? (
              <CheckCircle2 className="h-5 w-5 text-[#3fe0ff] shrink-0 mt-0.5" />
            ) : (
              <AlertTriangle className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
            )}
            <div className="min-w-0 pr-2">
              <strong className="block text-xs font-black text-white uppercase tracking-wider font-mono">
                {latestAlert.title}
              </strong>
              <p className="text-xs text-[#8fa2c6] mt-0.5 leading-snug">
                {latestAlert.message}
              </p>
            </div>
            <button
              onClick={clearAlert}
              className="text-[#8fa2c6] hover:text-white transition shrink-0 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Navigation */}
      <Navbar
        currentPath={location.pathname}
        onNavigate={(path) => navigate(path)}
        onOpenAuth={handleOpenAuth}
        onOpenOferta={() => navigate('/oferta')}
        onOpenDeposit={() => handleOpenDeposit()}
        onOpenWithdraw={handleOpenWithdraw}
        onOpenProp={handleOpenPropModal}
        onOpenOnboarding={handleOpenOnboarding}
      />

      {/* Main Content Areas with smooth page transition */}
      <main className="flex-1 page-enter pb-16 md:pb-0" key={location.pathname}>
        <Routes>
          {/* 1. XF AI Ultra-Clean Landing Page matching Mockup */}
          <Route
            path="/"
            element={
              <>
                {/* 1. Hero: AI headline, Cyber Bull, 4 stats */}
                <HeroSection
                  pool={pool}
                  onOpenOnboarding={handleOpenOnboarding}
                  onOpenDeposit={() => handleOpenDeposit()}
                />

                {/* 2. // Siz uchun 2 yo'nalish // (Treyder 100k vs Investor Sarmoya) */}
                <TwoTracksSection
                  onSelectTrader={() => {
                    if (!isAuthenticated) {
                      handleOpenOnboarding('TRADER');
                    } else {
                      handleOpenPropModal();
                    }
                  }}
                  onSelectInvestor={() => {
                    if (!isAuthenticated) {
                      handleOpenOnboarding('INVESTOR');
                    } else {
                      handleOpenDeposit();
                    }
                  }}
                />

                {/* 3. Real Natijalar (+48.75% green chart, 78.4% Win Rate, 146 trades) */}
                <RealResultsSection />

                {/* 4. Top Investorlar Leaderboard */}
                <LeaderboardSection />

                {/* 5. Qanday ishlaydi? 4-Step Horizontal Banner */}
                <HowItWorksSection
                  onOpenRegister={() => handleOpenAuth('register')}
                />

                {/* 6. Ko'p Beriladigan Savollar (FAQ) */}
                <FAQSection />
              </>
            }
          />

          {/* 1.2 Live Signals Dedicated Page (Faqat a'zolar uchun) */}
          <Route
            path="/signals"
            element={
              <ProtectedServiceRoute title="Jonli Signallar" onLogin={() => handleOpenAuth('login')}>
                <div className="pt-4">
                  <LiveSignalsSection />
                </div>
              </ProtectedServiceRoute>
            }
          />

          {/* 1.3 Trading Academy Dedicated Page (Faqat a'zolar uchun) */}
          <Route
            path="/academy"
            element={
              <ProtectedServiceRoute title="Treyding Akademiyasi" onLogin={() => handleOpenAuth('login')}>
                <div className="pt-4">
                  <AcademySection />
                </div>
              </ProtectedServiceRoute>
            }
          />

          {/* 1.5 Collection Rounds Dedicated Page */}
          <Route
            path="/rounds"
            element={
              <div className="pt-4">
                <CollectionRoundsSection
                  pools={pools}
                  onOpenAllocateModal={(pId) => {
                    const p = pools.find(x => x.id === pId);
                    handleOpenAllocate(p);
                  }}
                />
              </div>
            }
          />

          {/* 2. Prop Route Redirect to Signals */}
          <Route path="/prop" element={<Navigate to="/signals" replace />} />

          {/* 2.5 Traders Marketplace Page */}
          <Route
            path="/traders"
            element={
              <div className="pt-4">
                <TradersMarketplaceSection
                  pools={pools}
                  onAllocateToPool={(p) => handleOpenAllocate(p)}
                />
              </div>
            }
          />

          {/* 3. Leaderboard Page */}
          <Route
            path="/leaderboard"
            element={
              <div className="pt-6">
                <LeaderboardSection />
              </div>
            }
          />

          {/* 4. Investor Cabinet (Protected) */}
          <Route
            path="/cabinet"
            element={
              isAuthenticated ? (
                <Suspense fallback={<FallbackLoader />}>
                  <InvestorCabinet
                    pools={pools}
                    onOpenDeposit={() => handleOpenDeposit()}
                    onOpenWithdraw={handleOpenWithdraw}
                    onOpenProp={handleOpenPropModal}
                    onOpenAllocate={(p) => handleOpenAllocate(p)}
                    onRefreshMarket={loadData}
                  />
                </Suspense>
              ) : (
                <div className="mx-auto max-w-md px-4 py-24 text-center relative z-10">
                  <div className="rounded-3xl border border-[rgba(255,42,68,0.25)] bg-[#090b10]/95 backdrop-blur-xl p-8 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 bg-[#ff2a44]/10 rounded-full blur-2xl pointer-events-none" />
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#ff2a44]/15 text-[#ff2a44] border border-[#ff2a44]/35 mb-4 shadow-inner">
                      <Lock className="h-7 w-7" />
                    </div>
                    <h2 className="text-xl font-bold text-white mb-2 font-['Unbounded',sans-serif]">Kabinetga kirish</h2>
                    <p className="text-xs sm:text-sm text-[#9ca3af] mb-6 leading-relaxed font-sans">
                      Investitsiya hisobingiz va daromadlaringizni kuzatish uchun tizimga kiring.
                    </p>
                    <button
                      onClick={() => handleOpenAuth('login')}
                      className="w-full rounded-xl bg-gradient-to-r from-[#ff2a44] to-[#d60029] hover:from-[#ff4158] hover:to-[#ff2a44] py-3.5 text-xs font-bold text-white transition shadow-lg shadow-[#ff2a44]/30 cursor-pointer transform hover:-translate-y-0.5"
                    >
                      Kirish
                    </button>
                  </div>
                </div>
              )
            }
          />

          {/* 5. Admin path fallback (No admin hints on client app) */}
          <Route path="/admin" element={<Navigate to="/" replace />} />

          {/* 6. Standalone Oferta & Terms Page */}
          <Route path="/oferta" element={<OfertaPage />} />

          {/* Catch-all redirect to Home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {/* Footer */}
      <Footer
        onOpenOferta={() => navigate('/oferta')}
      />

      {/* Live Activity Ticker */}
      <LiveNotifications />

      {/* Modals */}
      <OnboardingModal
        isOpen={onboardingModalOpen}
        initialRole={onboardingRole}
        onClose={() => setOnboardingModalOpen(false)}
        onFinishInvestor={(plannedAmount) => {
          loadData();
          setDepositInitialAmount(plannedAmount || 100);
          setDepositModalOpen(true);
        }}
        onFinishTrader={() => {
          loadData();
          setPropModalOpen(true);
        }}
      />

      <AuthModal
        isOpen={authModal.isOpen}
        initialMode={authModal.mode}
        onClose={() => setAuthModal({ isOpen: false, mode: 'login' })}
        onOpenOferta={() => window.open('/oferta', '_blank')}
        onOpenOnboarding={() => setOnboardingModalOpen(true)}
      />

      <DepositModal
        isOpen={depositModalOpen}
        initialPool={depositTargetPool}
        initialAmountUsd={depositInitialAmount}
        onClose={() => setDepositModalOpen(false)}
        onSuccess={() => {
          loadData();
          alert("To‘lov chekingiz muvaffaqiyatli qabul qilindi! Admin tasdiqlagach balansingizga tushadi.");
        }}
      />

      <AllocateModal
        isOpen={allocateModalOpen}
        initialPool={allocateTargetPool}
        pools={pools}
        onClose={() => setAllocateModalOpen(false)}
        onNeedTopUp={() => handleOpenDeposit(allocateTargetPool || undefined)}
        onSuccess={() => {
          loadData();
          alert("Mablag‘ tanlangan treyderga muvaffaqiyatli ajratildi!");
        }}
      />

      <WithdrawModal
        isOpen={withdrawModalOpen}
        onClose={() => setWithdrawModalOpen(false)}
        onSuccess={() => {
          loadData();
          alert("Pul yechish so‘rovingiz muvaffaqiyatli qabul qilindi! Tez orada kartangizga o‘tkaziladi.");
        }}
      />

      <PropExamModal
        isOpen={propModalOpen}
        onClose={() => setPropModalOpen(false)}
        onSuccess={() => {
          loadData();
          alert("100 000 so‘mlik to‘lov chekingiz qabul qilindi! To‘lov tasdiqlanishi bilan signallar va darsliklar kabinetingizda ochiladi.");
        }}
      />

      <PhonePromptModal
        isOpen={isPhonePromptOpen}
        onClose={() => setIsPhonePromptOpen(false)}
      />

      {/* Floating Telegram Support & AI Chat Widget */}
      <FloatingSupportWidget />

      {/* Mobile Quick Conversion Floating Bar (Tap-Tap-Tap) */}
      <div
        style={{ paddingBottom: 'calc(0.625rem + env(safe-area-inset-bottom, 0px))' }}
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#06070a]/95 border-t border-[rgba(255,42,68,0.25)] px-3 pt-2.5 backdrop-blur-xl flex items-center justify-between gap-2 shadow-[0_-10px_25px_rgba(0,0,0,0.9)]"
      >
        <button
          type="button"
          onClick={() => handleOpenOnboarding('INVESTOR')}
          className="flex-1 rounded-xl bg-gradient-to-r from-[#ff2a44] to-[#d60029] py-2.5 px-3 text-xs font-bold text-white shadow-lg shadow-[#ff2a44]/30 flex items-center justify-center gap-1.5 font-sans active:scale-95 transition cursor-pointer"
        >
          <Coins className="h-4 w-4" />
          <span>Sarmoya Kiritish</span>
        </button>
        <button
          type="button"
          onClick={() => handleOpenOnboarding('TRADER')}
          className="flex-1 rounded-xl bg-gradient-to-r from-[#1c1829] to-[#12141c] hover:bg-[#1a1e2b] border border-[#ff2a44]/60 py-2.5 px-2 text-xs font-bold text-white shadow-md flex items-center justify-center gap-1 font-sans active:scale-95 transition cursor-pointer"
        >
          <span className="text-sm">👑</span>
          <span>VIP (100k)</span>
          <span className="text-[10px] line-through text-rose-400 font-bold opacity-80 font-mono ml-0.5">900k</span>
        </button>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <AuthProvider>
          <WebSocketProvider>
            <LoadingProvider>
              <AppContent />
            </LoadingProvider>
          </WebSocketProvider>
        </AuthProvider>
      </LanguageProvider>
    </BrowserRouter>
  );
}
