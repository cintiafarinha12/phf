import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, CheckSquare, Square, ChevronRight, Clock, ShieldAlert, RefreshCcw, Code2, Bot, Sparkles, HelpCircle, Briefcase, Info } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BudgetData, ChatMessage, ChatOption, ChatbotProps } from '../types';
import { PROCESS_STEPS, CONTACT_CONFIG } from '../constants';
import { CHAT_FLOW, INITIAL_BUDGET, generateWhatsAppLink } from '../chatbotFlow';
import { useCookieConsent } from '../hooks/useCookieConsent';
import { useMobile } from '../hooks/useMobile';
import { AnimatedIcon } from './AnimatedIcon';

const CHAT_TRIGGERS = [
  "Posso ajudar no seu projeto? 👋",
  "Vamos criar algo incrível hoje? 🚀",
  "Dúvidas sobre os pacotes? 🤔",
  "Faça um orçamento sem compromisso! 💰",
  "Transforme sua ideia em site 🌐",
  "Precisa de um Frontend Especialista? 👨‍💻",
  "Bora escalar seu negócio? 📈",
  "Sites rápidos e modernos aqui ⚡",
  "Me chama para conversar! 💬",
  "Qual seu próximo desafio? 🏆"
];

const SUPPORT_KEYWORDS = [
  'ajuda', 'socorro', 'dúvida', 'duvida', 'suporte', 'problema', 
  'não entendi', 'como funciona', 'explica'
];

export const Chatbot: React.FC<ChatbotProps> = ({ isOpen, setIsOpen, onNavigate, contextService, extraElevation, initialMode }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [budgetData, setBudgetData] = useState<BudgetData>(INITIAL_BUDGET);
  
  const [activeTrigger, setActiveTrigger] = useState<string>('');
  const [showTrigger, setShowTrigger] = useState(false);

  const [currentStepId, setCurrentStepId] = useState<string>('');
  const [selectedMultiOptions, setSelectedMultiOptions] = useState<string[]>([]);
  const [chatMode, setChatMode] = useState<'sales' | 'support'>('sales');

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  
  const isMounted = useRef(true);

  const { isVisible: isCookieVisible } = useCookieConsent();
  const isMobile = useMobile();
  
  const getBottomPosition = () => {
    if (isMobile) return 'bottom-[84px]'; 
    if (isCookieVisible || extraElevation) return 'bottom-32';
    return 'bottom-10'; 
  };

  const getWindowBottom = () => {
    if (isMobile) return 'bottom-0';
    if (isCookieVisible || extraElevation) return 'bottom-36';
    return 'bottom-28'; 
  };

  useEffect(() => {
    isMounted.current = true;
    return () => {
      isMounted.current = false;
    };
  }, []);

  const scrollToBottom = () => {
    setTimeout(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, isOpen]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      initializeChat();
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      setShowTrigger(false);
      return;
    }

    let timeoutId: ReturnType<typeof setTimeout>;

    const showRandomMessage = () => {
      if (!isMounted.current) return;
      const randomMsg = CHAT_TRIGGERS[Math.floor(Math.random() * CHAT_TRIGGERS.length)];
      setActiveTrigger(randomMsg);
      setShowTrigger(true);

      timeoutId = setTimeout(() => {
        if (!isMounted.current) return;
        setShowTrigger(false);
        const randomDelay = Math.random() * 12000 + 8000;
        timeoutId = setTimeout(showRandomMessage, randomDelay);
      }, 5000);
    };

    const initialDelay = setTimeout(showRandomMessage, 3000);

    return () => {
      clearTimeout(timeoutId);
      clearTimeout(initialDelay);
    };
  }, [isOpen]);

  const initializeChat = () => {
    setBudgetData(INITIAL_BUDGET);
    setMessages([]);
    
    if (initialMode === 'support') {
        setChatMode('support');
        processStep('support_start', INITIAL_BUDGET);
        return;
    }

    setChatMode('sales');

    if (contextService) {
        setBudgetData(prev => ({ ...prev, projectType: contextService.title }));
        processStep('start_context', { ...INITIAL_BUDGET, projectType: contextService.title });
    } else {
        processStep('start', INITIAL_BUDGET);
    }
  };

  const handleSwitchMode = async (targetMode: 'sales' | 'support') => {
      if (chatMode === targetMode) return;
      setIsTyping(true);
      setMessages([]); 
      setChatMode(targetMode); 
      await new Promise(resolve => setTimeout(resolve, 600)); 
      if (!isMounted.current) return;
      if (targetMode === 'support') {
          processStep('support_start', budgetData);
      } else {
          if (budgetData.name) {
              processStep('welcome_back', budgetData);
          } else {
              processStep('start', INITIAL_BUDGET);
          }
      }
  };

  const processStep = async (stepId: string, currentData: BudgetData) => {
    const step = CHAT_FLOW[stepId];
    if (!step) return;
    setCurrentStepId(stepId);
    if (stepId === 'check_project_type' && currentData.projectType && currentData.projectType !== '') {
         processStep('design_status', currentData);
         return;
    }
    setIsTyping(true);
    await new Promise(resolve => setTimeout(resolve, 600)); 
    if (!isMounted.current) return;
    setIsTyping(false);
    const messageText = typeof step.message === 'function' ? step.message(currentData) : step.message;
    let options = step.options;
    if (step.dynamicOptions) {
        options = step.dynamicOptions(currentData);
    }
    if (step.type === 'process-info') {
         addBotMessage(messageText, 'text', options);
         setTimeout(() => {
             if (!isMounted.current) return;
             addProcessInfoCard();
             setTimeout(() => {
                if(step.nextId && isMounted.current) processStep(step.nextId, currentData);
             }, 5000); 
         }, 800);
         return;
    }
    addBotMessage(messageText, step.type, options);
    if (step.type === 'input') {
        if (step.key && currentData[step.key as keyof BudgetData]) {
            const val = currentData[step.key as keyof BudgetData];
            if (typeof val === 'string') {
                setInputValue(val);
            }
        } else {
            setInputValue('');
        }
        setTimeout(() => inputRef.current?.focus(), 100);
    } else {
        setInputValue('');
    }
  };

  const addBotMessage = (text: string | React.ReactNode, type: any = 'text', options?: ChatOption[]) => {
    setMessages(prev => [...prev, {
      id: Date.now().toString(),
      text,
      isUser: false,
      type,
      options
    }]);
  };

  const addUserMessage = (text: string) => {
    setMessages(prev => [...prev, {
      id: Date.now().toString(),
      text,
      isUser: true
    }]);
  };

  const addProcessInfoCard = () => {
      setMessages(prev => [...prev, {
          id: Date.now().toString(),
          text: '',
          isUser: false,
          type: 'process-info'
      }]);
  };

  const handleInputSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const stepConfig = CHAT_FLOW[currentStepId];
    if (!inputValue.trim() && !stepConfig?.allowSkip) return;
    const value = inputValue;
    if (value.trim()) {
        addUserMessage(value);
    }
    setInputValue('');
    if (value.trim()) {
        const lowerValue = value.toLowerCase();
        const isHeavyInputStep = ['define_audience', 'details', 'reference_note'].includes(currentStepId);
        const isSupportIntent = SUPPORT_KEYWORDS.some(keyword => lowerValue.includes(keyword));
        if (isSupportIntent && chatMode === 'sales' && !isHeavyInputStep) {
            if (value.length < 50) {
                handleSwitchMode('support');
                return;
            }
        }
    }
    const currentStep = CHAT_FLOW[currentStepId];
    const newData = { ...budgetData };
    if (currentStep.key && value.trim()) {
        // @ts-ignore
        newData[currentStep.key] = value;
        setBudgetData(newData);
    }
    if (currentStep.nextId) {
        processStep(currentStep.nextId, newData);
    }
  };

  const handleOptionClick = (option: ChatOption) => {
      if (option.value === 'restart') {
          initializeChat();
          return;
      }
      if (option.value === 'Encerrar') {
          setIsOpen(false);
          return;
      }
      if (option.value === 'SwitchToSupport') {
          handleSwitchMode('support');
          return;
      }
      if (option.value === 'SwitchToSales' || option.value === 'Voltar Projeto') {
          handleSwitchMode('sales');
          return;
      }
      if (option.value === 'finish') {
          const link = generateWhatsAppLink(budgetData);
          window.open(link, '_self');
          return;
      }
      addUserMessage(option.label);
      const currentStep = CHAT_FLOW[currentStepId];
      const newData = { ...budgetData };
      if (currentStep.key) {
           // @ts-ignore
           newData[currentStep.key] = option.value;
      } else if (currentStepId === 'check_project_type') {
           newData.projectType = option.value;
      }
      setBudgetData(newData);
      const nextId = option.nextId || currentStep.nextId;
      if (nextId) {
          processStep(nextId, newData);
      }
  };

  const toggleMultiSelect = (value: string) => {
      setSelectedMultiOptions(prev => 
          prev.includes(value) 
            ? prev.filter(item => item !== value)
            : [...prev, value]
      );
  };

  const confirmMultiSelect = () => {
      const selections = selectedMultiOptions.length > 0 ? selectedMultiOptions : ['Básico'];
      const newData = { ...budgetData, functionalities: selections };
      setBudgetData(newData);
      addUserMessage(`Selecionados: ${selections.join(', ')}`);
      setSelectedMultiOptions([]);
      const currentStep = CHAT_FLOW[currentStepId];
      if (currentStep.nextId) {
          processStep(currentStep.nextId, newData);
      }
  };

  const handleWhatsAppShortcut = () => {
      const text = `Olá! Prefiro pular o chat e falar diretamente com um atendente sobre meu projeto.`;
      const url = `https://wa.me/${CONTACT_CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
      window.open(url, '_blank');
  };

  const renderMessageText = (text: string | React.ReactNode) => {
    if (typeof text !== 'string') return text;
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
        if (part.startsWith('**') && part.endsWith('**')) {
            return <strong key={index} className="font-bold text-gray-900">{part.slice(2, -2)}</strong>;
        }
        return <span key={index}>{part}</span>;
    });
  };

  const currentStep = CHAT_FLOW[currentStepId];

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            className={`fixed right-0 md:right-8 z-[100] w-full md:w-[380px] h-[100dvh] md:h-[600px] bg-white md:rounded-3xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden font-sans transition-all duration-300 ${getWindowBottom()}`}
          >
            {/* Header */}
            <div className={`p-4 flex flex-col gap-3 shadow-md shrink-0 border-b border-gray-100 transition-colors duration-500 ${chatMode === 'support' ? 'bg-indigo-900 text-white' : 'bg-white'}`}>
              <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className={`p-1.5 rounded-lg shadow-inner transition-colors duration-500 ${chatMode === 'support' ? 'bg-indigo-500 text-white' : 'bg-primary-600 text-white'}`}>
                        {chatMode === 'support' ? <HelpCircle size={18} /> : <Code2 size={18} />}
                    </div>
                    <div>
                        <span className={`font-display font-bold text-base leading-none ${chatMode === 'support' ? 'text-white' : 'text-gray-900'}`}>PH<span className={`transition-colors duration-500 ${chatMode === 'support' ? 'text-indigo-300' : 'text-primary-600'}`}>.bot</span></span>
                        <p className={`text-[9px] flex items-center gap-1 mt-0.5 ${chatMode === 'support' ? 'text-indigo-200' : 'text-gray-400'}`}><ShieldAlert size={9} className="text-green-500"/> <span className="uppercase tracking-wide">{chatMode === 'support' ? 'Suporte Técnico' : 'Orçamentos'}</span></p>
                    </div>
                  </div>
                  <div className="flex gap-1">
                      <button onClick={handleWhatsAppShortcut} className="text-green-500 hover:text-green-600 p-1.5 rounded-full transition-colors" title="WhatsApp"><MessageCircle size={16} /></button>
                      <button onClick={initializeChat} className="text-gray-400 hover:text-gray-900 p-1.5 rounded-full transition-colors" title="Reiniciar"><RefreshCcw size={16} /></button>
                      <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-red-500 p-1.5 rounded-full transition-colors" title="Fechar"><X size={20} /></button>
                  </div>
              </div>
              <div className="bg-gray-100 p-1 rounded-xl flex gap-1">
                  <button onClick={() => handleSwitchMode('sales')} className={`flex-1 flex items-center justify-center gap-2 py-1.5 rounded-lg text-[10px] font-bold transition-all duration-300 ${chatMode === 'sales' ? 'bg-white text-gray-900 shadow-md' : 'text-gray-500 hover:text-gray-700'}`}><Briefcase size={10} /> Projetos</button>
                  <button onClick={() => handleSwitchMode('support')} className={`flex-1 flex items-center justify-center gap-2 py-1.5 rounded-lg text-[10px] font-bold transition-all duration-300 ${chatMode === 'support' ? 'bg-white text-indigo-900 shadow-md' : 'text-gray-500 hover:text-gray-700'}`}><Info size={10} /> Dúvidas</button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 bg-gray-50 space-y-4 scroll-smooth relative pb-4 transition-colors duration-300 custom-scrollbar">
              <AnimatePresence mode="popLayout">
                  {messages.map((msg, index) => {
                      const isLastMessage = index === messages.length - 1;
                      return (
                        <motion.div key={msg.id} initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} layout className={`flex flex-col ${msg.isUser ? 'items-end' : 'items-start'}`}>
                          <div className={`flex ${msg.isUser ? 'justify-end' : 'justify-start'} max-w-[90%]`}>
                              {!msg.isUser && msg.type !== 'process-info' && (
                                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold mr-2 mt-auto shrink-0 select-none transition-colors duration-500 ${chatMode === 'support' ? 'bg-indigo-100 text-indigo-600' : 'bg-gray-200 text-gray-600'}`}><AnimatedIcon icon={Bot} animation="bounce" size={14} /></div>
                              )}
                              {msg.type !== 'process-info' && (
                                <div className={`px-3.5 py-2.5 text-xs shadow-sm leading-relaxed whitespace-pre-wrap transition-colors duration-500 ${msg.isUser ? `${chatMode === 'support' ? 'bg-indigo-600' : 'bg-primary-600'} text-white rounded-2xl rounded-br-sm` : 'bg-white text-gray-800 border border-gray-200 rounded-2xl rounded-bl-sm'}`}>{renderMessageText(msg.text)}</div>
                              )}
                          </div>
                          {msg.type === 'process-info' && (
                              <div className="ml-0 md:ml-8 mt-2 w-[95%] bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                                    <div className="bg-primary-50 p-2.5 border-b border-primary-100 flex justify-between items-center"><p className="text-[10px] font-bold text-primary-800 uppercase tracking-wider">Metodologia PH.Dev</p><Clock size={10} className="text-primary-600"/></div>
                                    <div className="p-3.5 space-y-3.5">
                                        {PROCESS_STEPS.map((step, i) => (
                                            <div key={step.id} className="flex gap-3 relative">
                                                {i !== PROCESS_STEPS.length - 1 && <div className="absolute top-6 left-3 w-0.5 h-full bg-gray-100 -z-0"></div>}
                                                <div className="bg-white border-2 border-primary-100 text-primary-600 font-bold w-6 h-6 rounded-full flex items-center justify-center text-[9px] shrink-0 z-10">{step.id}</div>
                                                <div><p className="text-[11px] font-bold text-gray-900">{step.title}</p><p className="text-[9px] text-gray-500 leading-tight mt-0.5">{step.description}</p></div>
                                            </div>
                                        ))}
                                    </div>
                              </div>
                          )}
                          {!msg.isUser && msg.options && msg.type === 'options' && (
                              <div className="flex flex-wrap gap-2 mt-2.5 ml-8 max-w-[90%]">
                                  {msg.options.map((opt, idx) => (
                                      <button key={idx} onClick={() => handleOptionClick(opt)} disabled={!isLastMessage && !['finish', 'review', 'SwitchToSupport', 'SwitchToSales', 'Voltar Projeto'].includes(opt.value)} className={`text-[10px] font-medium py-2 px-3 rounded-xl border shadow-sm transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed text-left bg-white border-gray-200 text-gray-700 hover:bg-gray-50 hover:text-primary-700 hover:border-primary-300`}>{opt.label}</button>
                                  ))}
                              </div>
                          )}
                        </motion.div>
                      );
                  })}
              </AnimatePresence>
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <form onSubmit={handleInputSubmit} className="p-3 bg-white border-t border-gray-100 shrink-0">
               <div className="relative flex items-center">
                   <input ref={inputRef} type="text" value={inputValue} onChange={(e) => setInputValue(e.target.value)} placeholder={currentStep?.inputPlaceholder || "Digite sua resposta..."} disabled={isTyping || currentStep?.type !== 'input'} className="w-full bg-gray-100 text-gray-900 placeholder-gray-500 text-xs rounded-xl py-2.5 pl-4 pr-10 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:bg-white transition-all disabled:opacity-60 disabled:cursor-not-allowed" />
                   <button type="submit" disabled={(!inputValue.trim() && !currentStep?.allowSkip) || isTyping} className={`absolute right-1.5 p-1.5 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm ${chatMode === 'support' ? 'bg-indigo-600 hover:bg-indigo-700' : 'bg-primary-600 hover:bg-primary-700'}`}><Send size={14} /></button>
               </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* TRIGGER BUTTON - POSICIONADO NO LADO DIREITO */}
      {!isOpen && (
        <motion.div 
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className={`hidden md:flex fixed right-4 md:right-8 z-[90] items-center flex-row-reverse transition-all duration-300 ${getBottomPosition()}`}
        >
           {/* TRIGGER BUTTON */}
           <button
             onClick={() => setIsOpen(true)}
             className="group relative flex items-center justify-center w-14 h-14 md:w-16 md:h-16 bg-primary-600 rounded-full text-white shadow-lg shadow-primary-600/30 hover:shadow-primary-600/50 hover:-translate-y-1 transition-all duration-300"
           >
             <span className="absolute inset-[-4px] rounded-full border-2 border-primary-400 opacity-50 animate-ping"></span>
             <span className="absolute inset-0 rounded-full border-2 border-primary-400 opacity-0 group-hover:opacity-100 group-hover:animate-ping duration-1000"></span>
             
             <AnimatedIcon icon={MessageCircle} animation="wiggle" size={32} fill="currentColor" className="relative z-10" />
             
             <span className="absolute top-0 right-0 flex h-4 w-4">
               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
               <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500 border-2 border-white"></span>
             </span>
           </button>

           {/* BALÃO À ESQUERDA DO BOTÃO (ALIVE DESIGN) */}
           <AnimatePresence>
             {showTrigger && (
               <motion.div 
                 initial={{ opacity: 0, x: 20, scale: 0.8 }} 
                 animate={{ opacity: 1, x: 0, scale: 1 }} 
                 exit={{ opacity: 0, x: 20, scale: 0.8, transition: { duration: 0.2 } }} 
                 className={`mr-4 bg-white/90 backdrop-blur-md px-4 py-3 rounded-2xl rounded-br-sm shadow-2xl border border-primary-100 whitespace-nowrap z-[100] flex flex-col gap-1 relative`}
               >
                 {/* Indicador 'Online' */}
                 <div className="flex items-center gap-1.5 mb-1">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                    <span className="text-[8px] font-bold text-gray-400 uppercase tracking-[0.2em]">Online agora</span>
                 </div>

                 <p className="text-xs font-bold text-gray-800 flex items-center gap-2 pr-4">
                    <Sparkles size={12} className="text-primary-500 animate-pulse" />
                    {activeTrigger}
                 </p>

                 {/* Seta do balão para a direita */}
                 <div className="absolute -right-2 top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-r border-b border-primary-100/50 rotate-[-45deg]"></div>
                 
                 {/* Botão fechar sutil */}
                 <button onClick={(e) => { e.stopPropagation(); setShowTrigger(false); }} className="absolute top-1 left-1 p-1 text-gray-300 hover:text-gray-500 transition-colors">
                    <X size={10} />
                 </button>
               </motion.div>
             )}
           </AnimatePresence>
        </motion.div>
      )}
    </>
  );
};