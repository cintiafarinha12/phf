
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, ArrowRight, AlertCircle, ArrowLeft, Shield } from 'lucide-react';
import { Button } from './Button';
import { InteractiveBackground } from './InteractiveBackground';
import { api } from '../lib/api'; 

interface AuthModalProps {
  onClose: () => void;
  onLoginSuccess: (role: 'admin' | 'client') => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ onClose, onLoginSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
        const response = await api.auth.login(email, password);
        
        if (response.role === 'admin') {
            handleLoginSuccess('admin');
        } else {
            handleLoginSuccess('client');
        }
    } catch (err: any) {
        setError(err.message || 'Falha na autenticação. Verifique seus dados.');
    } finally {
        setLoading(false);
    }
  };

  // Helper para redirecionar internamente
  const handleLoginSuccess = (role: 'admin' | 'client') => {
      onLoginSuccess(role);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[#0a0a0a] relative overflow-hidden font-sans">
        {/* Background Animado Exclusivo */}
        <div className="absolute inset-0 z-0">
            <InteractiveBackground theme="dark" />
            <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></div>
        </div>

        <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            className="relative w-full max-w-md bg-white dark:bg-[#0F1115] rounded-[2.5rem] shadow-2xl border border-white/10 overflow-hidden z-10"
        >
            <div className="p-8 md:p-10">
                
                {/* Logo / Back Button */}
                <div className="flex justify-between items-center mb-10">
                    <button 
                        onClick={onClose}
                        className="flex items-center gap-2 text-gray-400 hover:text-primary-500 transition-colors text-xs font-bold uppercase tracking-widest"
                    >
                        <ArrowLeft size={16} /> Voltar ao Site
                    </button>
                    <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary-600/20">
                        <Shield size={20} />
                    </div>
                </div>

                <div className="mb-10">
                    <h2 className="text-3xl font-display font-bold text-gray-900 dark:text-white tracking-tight mb-2">
                        Bem-vindo de volta
                    </h2>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">
                        Acesse seu painel de controle e acompanhe seus projetos.
                    </p>
                </div>

                {error && (
                    <motion.div 
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-8 p-4 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800 rounded-2xl flex items-center gap-3 text-red-600 dark:text-red-400 text-sm font-medium"
                    >
                        <AlertCircle size={18} className="shrink-0" />
                        {error}
                    </motion.div>
                )}

                <form onSubmit={handleAuth} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] ml-1">E-mail Corporativo</label>
                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input 
                                type="email" 
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-2xl py-4 pl-12 pr-4 text-gray-900 dark:text-white placeholder-gray-400 focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 outline-none transition-all font-medium"
                                placeholder="nome@empresa.com"
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] ml-1">Chave de Segurança</label>
                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input 
                                type="password" 
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-2xl py-4 pl-12 pr-4 text-gray-900 dark:text-white placeholder-gray-400 focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 outline-none transition-all font-medium"
                                placeholder="••••••••"
                                required
                            />
                        </div>
                    </div>

                    <div className="flex justify-end pt-2">
                        <button type="button" className="text-xs font-bold text-primary-600 hover:text-primary-700 transition-colors uppercase tracking-widest">
                            Recuperar Acesso
                        </button>
                    </div>

                    <Button 
                        type="submit" 
                        className="w-full shadow-2xl shadow-primary-600/30 py-5 rounded-2xl font-bold text-base" 
                        isLoading={loading}
                        rightIcon={<ArrowRight size={20} />}
                    >
                        Entrar no Sistema
                    </Button>
                </form>

                <div className="mt-12 pt-8 border-t border-gray-100 dark:border-gray-800 flex items-center justify-center gap-4">
                    <div className="flex -space-x-2">
                        <div className="w-8 h-8 rounded-full border-2 border-white dark:border-gray-900 bg-gray-200 overflow-hidden">
                             <img src="https://i.imgur.com/TNMBi27.jpeg" alt="Support" className="w-full h-full object-cover" />
                        </div>
                    </div>
                    <p className="text-[10px] text-gray-400 max-w-[200px] leading-tight font-medium">
                        Problemas com acesso? Fale com seu gerente de projeto.
                    </p>
                </div>
            </div>
        </motion.div>

        {/* Floating Decorative Elements */}
        <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-primary-600/10 rounded-full blur-[100px] -translate-y-1/2 -z-0"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px] -z-0"></div>
    </div>
  );
};
