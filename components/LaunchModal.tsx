import React from 'react';
import { motion } from 'framer-motion';
import { X, Sparkles, MessageSquare, Zap, Code2, Palette } from 'lucide-react';
import { useContent } from '../contexts/ContentContext';
import { Button } from './Button';
import { AnimatedIcon } from './AnimatedIcon';

interface LaunchModalProps {
  onClose: () => void;
  onOpenChat: () => void;
}

export const LaunchModal: React.FC<LaunchModalProps> = ({ onClose, onOpenChat }) => {
  const { content } = useContent();
  const config = content.launchModal;

  const handleCTAClick = () => {
    onOpenChat();
    onClose();
  };

  const benefits = [
    { icon: Code2, label: 'Código Limpo & Performático', color: 'text-blue-500' },
    { icon: Zap, label: 'Entrega Rápida', color: 'text-yellow-500' },
    { icon: Palette, label: 'Design Moderno', color: 'text-purple-500' },
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-md"
      />

      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="relative w-full max-w-xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-white/20"
      >
        {/* Header Decorativo */}
        <div className="h-24 bg-gradient-to-br from-primary-600 to-primary-700 relative flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
            <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"
            />
            <motion.div 
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/5 rounded-full blur-3xl"
            />
            <AnimatedIcon icon={Sparkles} animation="pulse" size={40} className="text-white relative z-10" />
            
            <button 
                onClick={onClose}
                className="absolute top-4 right-4 p-2 bg-black/10 hover:bg-black/20 rounded-full text-white transition-colors z-20"
            >
                <X size={20} />
            </button>
        </div>

        <div className="p-8 md:p-12">
            <div className="text-center mb-10">
                <h2 className="text-2xl md:text-3xl font-display font-bold text-gray-900 mb-4 tracking-tight">
                    {config.TITLE}
                </h2>
                <p className="text-gray-500 leading-relaxed font-light">
                    {config.SUBTITLE}
                </p>
            </div>

            {/* Benefits Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                {benefits.map((benefit, index) => (
                    <motion.div
                        key={benefit.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-gray-50 rounded-2xl p-4 border border-gray-100 hover:border-primary-200 hover:bg-primary-50/50 transition-all group"
                    >
                        <div className="flex flex-col items-center text-center gap-2">
                            <div className={`${benefit.color} group-hover:scale-110 transition-transform`}>
                                <AnimatedIcon icon={benefit.icon} animation="float" size={24} />
                            </div>
                            <p className="text-xs font-bold text-gray-600 leading-tight">
                                {benefit.label}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Highlight Box */}
            <div className="bg-gradient-to-br from-primary-50 to-blue-50 rounded-3xl p-6 border border-primary-100 relative mb-8">
                <div className="absolute -top-3 left-6 bg-primary-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">
                    Destaque
                </div>
                
                <p className="text-sm text-gray-700 leading-relaxed mt-2 font-medium">
                    {config.OFFER_DESC}
                </p>
            </div>

            {/* CTA */}
            <div className="space-y-4">
                <Button 
                    size="lg" 
                    className="w-full h-16 rounded-2xl shadow-xl shadow-primary-600/20 text-lg font-bold"
                    rightIcon={<AnimatedIcon icon={MessageSquare} animation="wiggle" size={20} />}
                    onClick={handleCTAClick}
                >
                    {config.CTA_LABEL}
                </Button>
                
                <p className="text-center text-[10px] text-gray-400 font-medium tracking-wide">
                    Resposta em até 24 horas • Consulta gratuita
                </p>
            </div>
        </div>
      </motion.div>
    </div>
  );
};