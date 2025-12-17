
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle, MessageSquare, Sparkles, ShieldCheck, Zap, Globe, Lock, Smartphone } from 'lucide-react';
import { SectionTitle } from './SectionTitle';
import { SEO } from './SEO';
import { Button } from './Button';
import { SmartText } from './SmartText';
import { useContent } from '../contexts/ContentContext';
import { AnimatedIcon } from './AnimatedIcon';
// Fix: Added missing import for CONTACT_CONFIG
import { CONTACT_CONFIG } from '../constants';

interface FAQProps {
  onOpenChat: () => void;
}

// Mapeamento de ícones para as perguntas específicas do config.ts
const FAQ_ICONS: Record<number, any> = {
    0: Zap,        // Tecnologia React
    1: Sparkles,   // Engenharia IA
    2: ShieldCheck,// Pagamento 50/50
    3: Lock,       // Código Fonte
    4: Globe,      // Hospedagem
    5: Smartphone  // Mobile First
};

export const FAQ: React.FC<FAQProps> = ({ onOpenChat }) => {
  const { content } = useContent();
  const faqData = content.faq;
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-white relative overflow-hidden">
      <SEO 
        title="Perguntas Frequentes - FAQ" 
        description="Tire suas dúvidas sobre desenvolvimento de sites de alta performance, prazos, custos e tecnologias modernas."
        faq={faqData} 
      />

      {/* Decorative background elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-[0.02] pointer-events-none">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(#7c3aed 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 max-w-4xl relative z-10">
        <SectionTitle 
          title="Dúvidas Frequentes" 
          subtitle="Tudo o que você precisa saber para transformar sua visão em uma interface de elite."
        />

        <div className="space-y-5">
          {faqData.map((item, index) => {
            const isOpen = openIndex === index;
            const Icon = FAQ_ICONS[index] || HelpCircle;
            
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.05 }}
                className={`group border rounded-[1.5rem] transition-all duration-500 overflow-hidden ${
                    isOpen 
                    ? 'border-primary-200 bg-primary-50/20 shadow-2xl shadow-primary-900/5' 
                    : 'border-gray-100 bg-white hover:border-primary-100 hover:shadow-xl hover:shadow-gray-200/40'
                }`}
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex items-center gap-4 p-6 text-left focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <div className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-500 ${
                      isOpen ? 'bg-primary-600 text-white rotate-6' : 'bg-gray-50 text-gray-400 group-hover:text-primary-500 group-hover:bg-primary-50'
                  }`}>
                      <Icon size={20} strokeWidth={2.5} />
                  </div>

                  <span className={`flex-1 text-base md:text-lg font-bold tracking-tight transition-colors duration-300 ${isOpen ? 'text-primary-900' : 'text-gray-700'}`}>
                    {item.question}
                  </span>

                  <div className={`p-1.5 rounded-full transition-all duration-500 ${isOpen ? 'bg-primary-100 text-primary-600 rotate-180' : 'bg-gray-100 text-gray-400'}`}>
                    <ChevronDown size={18} strokeWidth={3} />
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
                    >
                      <div className="px-6 pb-8 pt-0 ml-14">
                        <div className="h-px w-full bg-primary-100/50 mb-6" />
                        <p className="text-gray-600 leading-relaxed text-base md:text-lg font-light">
                          <SmartText>{item.answer}</SmartText>
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Banner post-FAQ */}
        <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="mt-16 p-8 md:p-12 rounded-[2.5rem] bg-gray-900 text-white text-center relative overflow-hidden"
        >
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-600/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-600/10 rounded-full blur-[60px] translate-y-1/2 -translate-x-1/2"></div>

            <div className="relative z-10">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl mb-6 border border-white/10">
                    <AnimatedIcon icon={HelpCircle} animation="float" size={32} className="text-primary-400" />
                </div>
                <h4 className="text-2xl md:text-3xl font-display font-bold mb-4 tracking-tight">Sua dúvida ainda não foi respondida?</h4>
                <p className="text-gray-400 mb-10 max-w-lg mx-auto font-light text-lg">
                    Não perca tempo com incertezas. Meu assistente virtual pode simular seu orçamento agora mesmo ou podemos marcar uma call.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Button 
                        size="lg" 
                        onClick={onOpenChat} 
                        className="w-full sm:w-auto px-10 shadow-xl shadow-primary-600/20"
                        rightIcon={<AnimatedIcon icon={MessageSquare} animation="wiggle" size={18} />}
                    >
                        Falar com o Assistente
                    </Button>
                    <button 
                        onClick={() => window.open(`https://wa.me/${CONTACT_CONFIG.WHATSAPP_NUMBER}`, '_blank')}
                        className="text-white hover:text-primary-400 transition-colors font-bold text-sm uppercase tracking-widest px-8 py-4"
                    >
                        WhatsApp Direto
                    </button>
                </div>
            </div>
        </motion.div>

      </div>
    </section>
  );
};
