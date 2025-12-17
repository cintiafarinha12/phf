
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Home, Briefcase, Layers, FileText, MessageSquare, Mail, Smartphone, ChevronRight, Zap } from 'lucide-react';
import { ViewType } from '../types';
import { useContent } from '../contexts/ContentContext';
import { AnimatedIcon } from './AnimatedIcon';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (view: ViewType) => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose, onNavigate }) => {
  const { content } = useContent();
  const isBlogEnabled = content.site.BLOG_ENABLED;
  
  const navItems = content.navItems.filter(item => {
      const isSystem = ['login', 'admin-dashboard', 'client-portal', '404', 'faq'].includes(item.id);
      const isBlogHidden = item.id === 'blog' && !isBlogEnabled;
      return !isSystem && !isBlogHidden;
  });

  const handleLinkClick = (view: ViewType) => {
    onNavigate(view);
    onClose();
  };

  const getIcon = (id: string) => {
      switch(id) {
          case 'home': return Home;
          case 'portfolio': return Briefcase;
          case 'services': return Layers;
          case 'blog': return FileText;
          case 'contact': return Mail;
          case 'process': return Smartphone;
          default: return Zap;
      }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100] will-change-opacity"
          />

          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 40, stiffness: 300, mass: 0.6 }}
            className="fixed bottom-0 left-0 w-full bg-white rounded-t-[2rem] shadow-2xl z-[101] overflow-hidden border-t border-gray-100 flex flex-col will-change-transform"
            style={{ transform: 'translateZ(0)', backfaceVisibility: 'hidden' }}
          >
            <div className="flex justify-center pt-3 pb-1" onClick={onClose}>
                <div className="w-12 h-1 bg-gray-200 rounded-full"></div>
            </div>

            <div className="px-6 pt-2 pb-8">
                <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-3">
                        <div className="bg-primary-600 p-1.5 rounded-lg text-white">
                            <AnimatedIcon icon={Zap} animation="pulse" size={16} fill="currentColor" />
                        </div>
                        <h2 className="font-display font-bold text-lg text-gray-900 tracking-tight">Navegação</h2>
                    </div>
                    <button onClick={onClose} className="p-2 bg-gray-50 rounded-full text-gray-400 active:scale-90 transition-transform">
                        <AnimatedIcon icon={X} animation="none" size={20} />
                    </button>
                </div>

                <div className="grid grid-cols-2 gap-3">
                    {navItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => handleLinkClick(item.id)}
                            className="flex flex-col items-center gap-2 w-full p-4 rounded-2xl bg-gray-50 border border-gray-100 active:scale-95 transition-all text-center group touch-manipulation"
                        >
                            <div className="p-2.5 bg-white rounded-xl shadow-sm border border-gray-100 text-gray-400 group-hover:text-primary-600 transition-colors">
                                <AnimatedIcon icon={getIcon(item.id)} animation="pulse" hover={true} size={18} />
                            </div>
                            <span className="text-[11px] font-bold text-gray-700 uppercase tracking-wider">{item.label}</span>
                        </button>
                    ))}
                </div>

                <div className="mt-6 pt-5 border-t border-gray-100">
                    <a 
                        href={`https://wa.me/${content.contact.WHATSAPP_NUMBER}`}
                        target="_blank"
                        className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-green-50 text-green-600 border border-green-100 active:scale-95 transition-transform"
                    >
                        <div className="flex items-center gap-3">
                            <div className="p-1.5 bg-white rounded-lg shadow-sm">
                                <AnimatedIcon icon={MessageSquare} animation="wiggle" size={18} />
                            </div>
                            <span className="text-[10px] font-bold uppercase tracking-[0.1em]">WhatsApp Direto</span>
                        </div>
                        <AnimatedIcon icon={ChevronRight} animation="shake" size={14} />
                    </a>
                </div>

                <div className="mt-6 text-center">
                    <p className="text-[9px] text-gray-300 uppercase tracking-[0.3em] font-bold">PH.static v2.5.0</p>
                </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
