
import React from 'react';
import { Instagram, Mail, Code2, ArrowUpRight, Heart, Github } from 'lucide-react';
import { NavigationProps } from '../types';
import { useContent } from '../contexts/ContentContext';
import { AnimatedIcon } from './AnimatedIcon';

export const Footer: React.FC<Pick<NavigationProps, 'onNavigate'>> = ({ onNavigate }) => {
  const { content } = useContent();
  const CONTACT_CONFIG = content.contact;
  const SITE_CONFIG = content.site;
  const rawNavItems = content.navItems;
  const SERVICE_PACKAGES = content.services;
  const isBlogEnabled = content.site.BLOG_ENABLED;

  // Filtro de navegação respeitando a flag de blog
  const NAV_ITEMS = rawNavItems.filter(item => item.id !== 'blog' || isBlogEnabled);
  const navLinks = NAV_ITEMS.filter(item => !['contact', 'login', 'admin-dashboard', 'client-portal', '404', 'faq'].includes(item.id));

  return (
    <footer className="bg-[#0B0D12] text-gray-400 font-sans pt-16 pb-10 border-t border-gray-800 relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-primary-500/20 to-transparent"></div>
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-16">
          
          <div className="lg:col-span-4 space-y-6">
             <button onClick={() => onNavigate('home')} className="group flex items-center gap-2 focus:outline-none">
                <div className="bg-primary-600 p-2 rounded-xl text-white shadow-lg shadow-primary-600/20">
                   <AnimatedIcon icon={Code2} animation="pulse" size={20} />
                </div>
                <div className="flex flex-col items-start text-left">
                    <span className="text-lg font-display font-bold text-white tracking-tight leading-none">PH<span className="text-primary-600">.static</span></span>
                    <span className="text-[9px] font-medium text-gray-500 uppercase tracking-widest mt-0.5">{SITE_CONFIG.SUBTITLE}</span>
                </div>
             </button>
             <p className="text-gray-400 leading-relaxed max-w-sm text-xs font-light">{SITE_CONFIG.DESCRIPTION}</p>
             <div className="flex gap-3">
                <a href={CONTACT_CONFIG.INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-gray-800 border border-gray-700 flex items-center justify-center text-gray-400 hover:text-primary-400 hover:border-primary-500/50 transition-all duration-300 shadow-sm" aria-label="Instagram">
                    <AnimatedIcon icon={Instagram} animation="bounce" size={16} hover={true} />
                </a>
                <a href={CONTACT_CONFIG.GITHUB_URL} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-gray-800 border border-gray-700 flex items-center justify-center text-gray-400 hover:text-primary-400 hover:border-primary-500/50 transition-all duration-300 shadow-sm" aria-label="GitHub">
                    <AnimatedIcon icon={Github} animation="spin" size={16} hover={true} />
                </a>
             </div>
          </div>

          {/* Colunas ocultas no Mobile, visíveis no Desktop */}
          <div className="lg:col-span-2 lg:col-start-6 hidden md:block">
             <h4 className="text-white font-bold mb-6 text-xs uppercase tracking-widest flex items-center gap-2 before:w-1.5 before:h-1.5 before:bg-primary-600 before:rounded-full">Menu</h4>
             <ul className="space-y-3">
               {navLinks.map((item) => (
                 <li key={item.id}><button onClick={() => onNavigate(item.id)} className="text-sm text-gray-400 hover:text-primary-400 transition-all duration-300 flex items-center gap-3 group w-full text-left font-medium"><span className="group-hover:translate-x-1 transition-transform">{item.label}</span></button></li>
               ))}
             </ul>
          </div>

          <div className="lg:col-span-3 hidden md:block">
             <h4 className="text-white font-bold mb-6 text-xs uppercase tracking-widest flex items-center gap-2 before:w-1.5 before:h-1.5 before:bg-primary-600 before:rounded-full">Serviços</h4>
             <ul className="space-y-3">
                {SERVICE_PACKAGES.map((pkg) => (
                   <li key={pkg.id}><button onClick={() => onNavigate('services')} className="text-sm text-gray-400 hover:text-primary-400 transition-all duration-300 flex items-center justify-between group w-full text-left font-medium"><span>{pkg.title}</span><AnimatedIcon icon={ArrowUpRight} animation="wiggle" size={12} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-primary-500" /></button></li>
                ))}
             </ul>
          </div>

          <div className="lg:col-span-2">
             <h4 className="text-white font-bold mb-6 text-xs uppercase tracking-widest flex items-center gap-2 before:w-1.5 before:h-1.5 before:bg-primary-600 before:rounded-full">Contato</h4>
             <div className="flex flex-col gap-4">
                 <a href={`mailto:${CONTACT_CONFIG.EMAIL}`} className="text-xs font-bold text-gray-300 hover:text-primary-400 transition-colors flex items-center gap-2 group">
                    <AnimatedIcon icon={Mail} animation="float" size={14} className="text-gray-500 group-hover:text-primary-500 transition-colors" />
                    {CONTACT_CONFIG.EMAIL}
                 </a>
                 <button onClick={() => onNavigate('contact')} className="mt-1 text-[10px] font-bold text-white bg-primary-600 hover:bg-primary-700 px-4 py-3 rounded-xl transition-all duration-300 shadow-lg shadow-primary-600/20 text-center uppercase tracking-widest">Iniciar Projeto</button>
             </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-col md:flex-row gap-4 md:gap-8 items-center text-[10px] text-gray-500 font-bold uppercase tracking-wider">
            <p>{SITE_CONFIG.COPYRIGHT}</p>
            <div className="flex gap-4">
                <button onClick={() => onNavigate('privacy')} className="hover:text-white transition-colors">Privacidade</button>
                <button onClick={() => onNavigate('terms')} className="hover:text-white transition-colors">Termos</button>
            </div>
          </div>
          <div className="flex items-center gap-2 text-[10px] text-gray-500 bg-gray-900 px-3 py-1.5 rounded-full border border-gray-800 shadow-sm">
              <span>Desenvolvido com</span><AnimatedIcon icon={Heart} animation="pulse" size={10} className="text-red-500 fill-red-500" /><span>pelo PH</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
