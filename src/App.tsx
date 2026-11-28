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
import { OfertaPage } from './pages/OfertaPage';

import { CheckCircle2, AlertTriangle, X, Loader2, Lock } from 'lucide-react';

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
      <div className="mx-auto max-w-xl py-24 px-4 text-center animate-fade-in">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-amber-50 text-amber-600 border border-amber-200 shadow-sm mb-4">
          <Lock className="h-8 w-8" />
        </div>
        <span className="inline-block rounded-full bg-amber-100 border border-amber-300 px-3 py-1 text-xs font-black uppercase text-amber-800 mb-2">
          A'zolik talab qilinadi
        </span>
        <h3 className="text-2xl font-black text-slate-900">{title} bo‘limi yopiq</h3>
        <p className="text-sm text-slate-600 mt-2 max-w-md mx-auto leading-relaxed">
          Ushbu xizmatdan to‘liq foydalanish uchun shaxsiy hisobingizga kiring yoki bepul ro‘yxatdan o‘ting.
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            onClick={onLogin}
            className="rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 px-6 py-3 text-xs font-black text-white shadow-md hover:from-emerald-500 hover:to-teal-600 cursor-pointer transition"
          >
            Tizimga Kirish
          </button>
        </div>
      </div>
    );
  }
  return <>{children}</>;
};

const AppContent: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, user } = useAuth();
  const { latestAlert, clearAlert } = useWebSocket();
  const { t } = useTranslation();
  const { setIsLoaded } = useLoading();

  // Modals
  const [authModal, setAuthModal] = useState<{ isOpen: boolean; mode: 'login' | 'register' }>({
    isOpen: false,
    mode: 'login',
  });
  const [onboardingModalOpen, setOnboardingModalOpen] = useState(false);
  const [depositModalOpen, setDepositModalOpen] = useState(false);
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

    // Check referral query param on mount
    const params = new URLSearchParams(window.location.search);
    const ref = params.get('ref');
    if (ref && !isAuthenticated) {
      setOnboardingModalOpen(true);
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
      setOnboardingModalOpen(true);
    } else {
      setAuthModal({ isOpen: true, mode: 'login' });
    }
  };

  const handleOpenDeposit = (targetPool?: InvestmentPool) => {
    if (!isAuthenticated) {
      setAuthModal({ isOpen: true, mode: 'login' });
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
      setAuthModal({ isOpen: true, mode: 'login' });
    } else {
      setPropModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 selection:bg-emerald-100 selection:text-emerald-900 flex flex-col justify-between">
      
      {/* 1. Seamless XF Loading Screen Animation */}
      <LoadingScreen onLoaded={() => setIsLoaded(true)} />

      {/* Global WebSocket Alert Banner */}
      {latestAlert && (
        <div className="fixed top-24 right-5 z-50 max-w-md animate-fade-in">
          <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-xl backdrop-blur-xl">
            {latestAlert.type === 'PROFIT' ? (
              <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
            ) : (
              <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
            )}
            <div className="min-w-0 pr-2">
              <strong className="block text-xs font-black text-slate-900 uppercase tracking-wider">
                {latestAlert.title}
              </strong>
              <p className="text-xs text-slate-600 mt-0.5 leading-snug">
                {latestAlert.message}
              </p>
            </div>
            <button
              onClick={clearAlert}
              className="text-slate-400 hover:text-slate-600 transition shrink-0 cursor-pointer"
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
        onOpenOnboarding={() => setOnboardingModalOpen(true)}
      />

      {/* Main Content Areas with smooth page transition */}
      <main className="flex-1 page-enter" key={location.pathname}>
        <Routes>
          {/* 1. Nafas Oluvchi, Toza va Zamonaviy Landing Page */}
          <Route
            path="/"
            element={
              <>
                {/* 1. Hero Qismi va Jonli Ekotizim Statistikasi */}
                <HeroSection
                  pool={pool}
                  onOpenOnboarding={() => setOnboardingModalOpen(true)}
                  onOpenDeposit={() => handleOpenDeposit()}
                  onGoToProp={() => {
                    if (!isAuthenticated) {
                      handleOpenAuth('login');
                    } else {
                      navigate('/prop');
                    }
                  }}
                  onGoToMarketplace={() => navigate('/traders')}
                  onGoToSignals={() => {
                    if (!isAuthenticated) {
                      handleOpenAuth('login');
                    } else {
                      navigate('/signals');
                    }
                  }}
                  onGoToAcademy={() => {
                    if (!isAuthenticated) {
                      handleOpenAuth('login');
                    } else {
                      navigate('/academy');
                    }
                  }}
                />

                {/* 2. Investorlar uchun: Shaffof Daromad Kalkulyatori (50/50 Model) */}
                <section className="py-16 md:py-20 bg-white border-t border-slate-200">
                  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <InvestmentCalculator onOpenDeposit={() => handleOpenDeposit()} />
                  </div>
                </section>

                {/* 3. Treyderlar uchun: Signallar/Akademiya va 100k Prop Imtihon */}
                <TradersEcosystemCard
                  onGoToSignals={() => {
                    if (!isAuthenticated) {
                      handleOpenAuth('login');
                    } else {
                      navigate('/signals');
                    }
                  }}
                  onGoToAcademy={() => {
                    if (!isAuthenticated) {
                      handleOpenAuth('login');
                    } else {
                      navigate('/academy');
                    }
                  }}
                  onOpenPropModal={() => {
                    if (!isAuthenticated) {
                      handleOpenAuth('login');
                    } else {
                      handleOpenPropModal();
                    }
                  }}
                />

                {/* 4. 3 Oddiy Qadamda Qanday Ishlaydi? */}
                <HowItWorksSection
                  onOpenRegister={() => handleOpenAuth('register')}
                />

                {/* 5. Ko'p Beriladigan Muhim Savollar (FAQ) */}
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

          {/* 2. Prop-Trading Section Page (Faqat a'zolar uchun) */}
          <Route
            path="/prop"
            element={
              <ProtectedServiceRoute title="Prop Imtihon" onLogin={() => handleOpenAuth('login')}>
                <div className="pt-6">
                  <PropTradingSection onOpenPropModal={handleOpenPropModal} />
                  <FeaturesSection />
                </div>
              </ProtectedServiceRoute>
            }
          />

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
                <div className="mx-auto max-w-md px-4 py-24 text-center">
                  <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                    <h2 className="text-xl font-black text-slate-900 mb-2">Kabinetga kirish</h2>
                    <p className="text-sm text-slate-600 mb-6">
                      Investitsiya hisobingiz va daromadlaringizni ko‘rish uchun tizimga kiring.
                    </p>
                    <button
                      onClick={() => handleOpenAuth('login')}
                      className="w-full rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 py-3 text-sm font-black text-white hover:from-emerald-500 hover:to-teal-600 transition shadow-sm cursor-pointer"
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
        onClose={() => setOnboardingModalOpen(false)}
        onFinishInvestor={(plannedAmount, strategy) => {
          loadData();
          if (strategy === 'MULTI') {
            navigate('/traders');
          } else {
            handleOpenDeposit();
          }
        }}
        onFinishTrader={() => {
          loadData();
          handleOpenPropModal();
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
          alert("100 000 so‘mlik to‘lov chekingiz qabul qilindi! To‘lov tasdiqlanishi bilan kabinetingizga MT5 Demo login va parol chiqadi.");
        }}
      />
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
