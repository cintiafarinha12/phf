
import React, { useState, useEffect } from 'react';
import { Code2 } from 'lucide-react';
import { useContent } from '../contexts/ContentContext';
import { NavigationProps, ViewType } from '../types';
import { AnimatedIcon } from './AnimatedIcon';

export const Header: React.FC<NavigationProps> = ({ currentView, onNavigate, onLogoClick }) => {
  const { content } = useContent();
  const rawNavItems = content.navItems;
  const EASTER_EGG_CONFIG = content.easterEgg;
  const isBlogEnabled = content.site.BLOG_ENABLED;

  const [isScrolled, setIsScrolled] = useState(false);
  const [logoClicks, setLogoClicks] = useState(0);

  // Filtragem dinâmica do Blog
  const NAV_ITEMS = rawNavItems.filter(item => item.id !== 'blog' || isBlogEnabled);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (view: ViewType) => {
    onNavigate(view);
  };

  const handleLogoInteraction = (e: React.MouseEvent) => {
    if (!EASTER_EGG_CONFIG.ENABLED) {
        handleNavClick('home');
        return;
    }
    if (logoClicks + 1 >= EASTER_EGG_CONFIG.LOGO_CLICKS_REQUIRED) {
        e.preventDefault();
        setLogoClicks(0);
        if (onLogoClick) onLogoClick();
        return;
    }
    setLogoClicks(prev => prev + 1);
    setTimeout(() => setLogoClicks(0), 1000);
    handleNavClick('home');
  };

  const getHeaderClasses = () => {
      const base = "fixed top-0 w-full z-[49] transition-all duration-300 border-b";
      if (isScrolled) {
          return `${base} bg-white/95 backdrop-blur-md shadow-sm py-3 border-gray-100`;
      }
      return `${base} bg-transparent py-5 border-transparent`;
  };

  return (
    <header className={getHeaderClasses()}>
      <div className="container mx-auto px-4 md:px-8 flex justify-between items-center relative z-50">
        <button 
          onClick={handleLogoInteraction}
          className="flex items-center gap-2 group focus:outline-none select-none cursor-pointer"
        >
          <div className={`bg-primary-600 text-white p-2 rounded-lg transition-all duration-300 shadow-lg shadow-primary-600/20 ${logoClicks > 0 ? 'scale-90 bg-primary-700' : 'group-hover:rotate-12 group-hover:scale-110'}`}>
            <AnimatedIcon icon={Code2} animation={logoClicks > 2 ? "shake" : "pulse"} size={22} />
          </div>
          <span className={`font-display font-bold text-xl md:text-2xl tracking-tight transition-colors duration-300 text-gray-900 group-hover:text-primary-600`}>
            PH<span className="text-primary-600">.static</span>
          </span>
        </button>

        <nav className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
             if (['login', 'admin-dashboard', 'client-portal'].includes(item.id)) return null;
             
             const isActive = currentView === item.id;
             return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-4 py-2 text-sm font-medium transition-colors duration-300 group ${
                  isActive ? 'text-primary-600' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {item.label}
                <span className={`absolute bottom-1 left-4 h-0.5 bg-primary-600 rounded-full transition-all duration-300 ease-out ${
                  isActive ? 'w-[calc(100%-2rem)] opacity-100' : 'w-0 opacity-0 group-hover:w-[calc(100%-2rem)] group-hover:opacity-100'
                }`} />
              </button>
            );
          })}
          
          <button 
            onClick={() => handleNavClick('contact')}
            className="ml-4 px-6 py-2.5 bg-gray-900 text-white rounded-full text-sm font-medium hover:bg-primary-600 hover:-translate-y-0.5 transition-all duration-300 shadow-lg"
          >
            Orçamento
          </button>
        </nav>
      </div>
    </header>
  );
};
