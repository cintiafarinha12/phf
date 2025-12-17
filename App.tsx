
import React, { useState, Suspense, useCallback, memo, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HelmetProvider } from 'react-helmet-async';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { Process } from './components/Process';
import { Contact } from './components/Contact';
import { ServiceDetail } from './components/ServiceDetail';
import { EasterEgg } from './components/EasterEgg';
import { CookieBanner } from './components/CookieBanner';
import { AnalyticsLoader } from './components/AnalyticsLoader';
import { TermsOfUse } from './components/TermsOfUse';
import { PrivacyPolicy } from './components/PrivacyPolicy';
import { Blog } from './components/Blog';
import { AccessibilityMenu } from './components/AccessibilityMenu';
import { BottomNav } from './components/BottomNav';
import { MobileMenu } from './components/MobileMenu';
import { ServicePackage, ViewType } from './types';
import { ContentProvider, useContent } from './contexts/ContentContext'; 
import { ProjectProvider } from './contexts/ProjectContext'; 
import { AuthModal } from './components/AuthModal';
import { ClientPortal } from './components/ClientPortal';
import { AdminDashboard } from './components/AdminDashboard';
import { supabase } from './lib/supabaseClient';
import { api } from './lib/api';

const Chatbot = React.lazy(() => import('./components/Chatbot').then(module => ({ default: module.Chatbot })));
const Footer = React.lazy(() => import('./components/Footer').then(module => ({ default: module.Footer })));
const PerformanceHud = React.lazy(() => import('./components/PerformanceHud').then(module => ({ default: module.PerformanceHud })));
const FAQ = React.lazy(() => import('./components/FAQ').then(module => ({ default: module.FAQ })));

const HeroMemo = memo(Hero);
const AboutMemo = memo(About);
const ServicesMemo = memo(Services);
const PortfolioMemo = memo(Portfolio);
const ProcessMemo = memo(Process);
const ContactMemo = memo(Contact);

function AppContent() {
  const { content } = useContent(); 
  const { analytics: ANALYTICS_CONFIG, performance: PERFORMANCE_CONFIG } = content;

  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<ServicePackage | null>(null);
  const [triggerEasterEgg, setTriggerEasterEgg] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [authRole, setAuthRole] = useState<'guest' | 'client' | 'admin'>('guest');

  // Bloqueio de scroll quando modais/menus estão ativos
  useEffect(() => {
    if (isChatOpen || isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.touchAction = 'none';
    } else {
      document.body.style.overflow = 'unset';
      document.body.style.touchAction = 'auto';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
      document.body.style.touchAction = 'auto';
    };
  }, [isChatOpen, isMobileMenuOpen]);

  useEffect(() => {
    document.documentElement.classList.remove('dark');
  }, []);

  useEffect(() => {
    const checkUser = async () => {
        const { data: { session } } = await supabase.auth.getSession();
        if (session) {
            const { data: profile } = await supabase.from('profiles').select('role').eq('id', session.user.id).single();
            const role = profile?.role || 'client';
            setAuthRole(role);
            if (currentView === 'home' || currentView === 'login') {
                setCurrentView(role === 'admin' ? 'admin-dashboard' : 'client-portal');
            }
        }
    };
    checkUser();
  }, []);

  const handleNavigate = useCallback((view: ViewType) => {
    setSelectedService(null);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCurrentView(view);
  }, []);

  const handleLoginSuccess = (role: 'admin' | 'client') => {
      setAuthRole(role);
      setCurrentView(role === 'admin' ? 'admin-dashboard' : 'client-portal');
  };

  const handleLogout = async () => {
      await api.auth.logout();
      setAuthRole('guest');
      setCurrentView('home');
  };

  const isSystemView = ['login', 'admin-dashboard', 'client-portal'].includes(currentView);

  const pageVariants = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 }
  };

  return (
    <HelmetProvider>
        <div className="min-h-screen relative font-sans bg-white flex flex-col text-gray-900 overflow-x-hidden touch-manipulation">
            <AnalyticsLoader measurementId={ANALYTICS_CONFIG.GA_MEASUREMENT_ID} />

            <AnimatePresence mode="wait">
                {isSystemView ? (
                    <motion.div key="system-shell" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex-grow flex flex-col bg-gray-50">
                        {currentView === 'login' && <AuthModal onClose={() => handleNavigate('home')} onLoginSuccess={handleLoginSuccess} />}
                        {currentView === 'admin-dashboard' && <AdminDashboard onLogout={handleLogout} onNavigate={handleNavigate} />}
                        {currentView === 'client-portal' && <ClientPortal onLogout={handleLogout} onNavigate={handleNavigate} isAdmin={authRole === 'admin'} />}
                    </motion.div>
                ) : (
                    <motion.div key="website-shell" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex-grow flex flex-col">
                        <Header currentView={currentView} onNavigate={handleNavigate} onLogoClick={() => setTriggerEasterEgg(true)} />
                        
                        <main className="flex-grow will-change-transform">
                            <AnimatePresence mode="wait" initial={false}>
                                {selectedService ? (
                                    <motion.div key="service-detail" variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.2 }}>
                                        <ServiceDetail service={selectedService} onBack={() => setSelectedService(null)} onHire={() => setIsChatOpen(true)} />
                                    </motion.div>
                                ) : (
                                    <motion.div key={currentView} variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.2 }}>
                                        {currentView === 'home' && <HeroMemo onNavigate={handleNavigate} onOpenChat={() => setIsChatOpen(true)} />}
                                        {currentView === 'about' && <div className="pt-20 min-h-screen"><AboutMemo onNavigate={handleNavigate} /></div>}
                                        {currentView === 'services' && <div className="pt-20 min-h-screen"><ServicesMemo onSelectService={setSelectedService} /></div>}
                                        {currentView === 'portfolio' && <div className="pt-20 min-h-screen"><PortfolioMemo onOpenChat={() => setIsChatOpen(true)} onNavigate={handleNavigate} /></div>}
                                        {currentView === 'process' && <div className="pt-20 min-h-screen"><ProcessMemo onOpenChat={() => setIsChatOpen(true)} /></div>}
                                        {currentView === 'contact' && <div className="pt-20 min-h-screen"><ContactMemo /></div>}
                                        {currentView === 'faq' && <div className="pt-20 min-h-screen"><Suspense fallback={null}><FAQ onOpenChat={() => setIsChatOpen(true)} /></Suspense></div>}
                                        {currentView === 'blog' && <div className="min-h-screen"><Blog onNavigate={handleNavigate} /></div>}
                                        {currentView === 'terms' && <TermsOfUse onNavigate={handleNavigate} />}
                                        {currentView === 'privacy' && <PrivacyPolicy onNavigate={handleNavigate} />}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </main>

                        <Suspense fallback={null}><Footer onNavigate={handleNavigate} /></Suspense>
                        <BottomNav currentView={currentView} onNavigate={handleNavigate} onOpenChat={() => setIsChatOpen(true)} onToggleMenu={() => setIsMobileMenuOpen(true)} />
                        <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} onNavigate={handleNavigate} />
                        
                        <Suspense fallback={null}>
                            <Chatbot isOpen={isChatOpen} setIsOpen={setIsChatOpen} onNavigate={handleNavigate} contextService={selectedService} />
                        </Suspense>

                        <EasterEgg externalTrigger={triggerEasterEgg} onClose={() => setTriggerEasterEgg(false)} />
                        <CookieBanner />
                        <AccessibilityMenu />
                    </motion.div>
                )}
            </AnimatePresence>

            {PERFORMANCE_CONFIG.ENABLE_PERFORMANCE_HUD && <Suspense fallback={null}><PerformanceHud /></Suspense>}
        </div>
    </HelmetProvider>
  );
}

const App = () => (
  <ContentProvider>
    <ProjectProvider>
        <AppContent />
    </ProjectProvider>
  </ContentProvider>
);

export default App;
