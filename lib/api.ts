
import { supabase } from './supabaseClient';
import { ClientProject, PaymentOrder } from '../types';

/**
 * CAMADA DE SERVIÇO (BACKEND)
 * Esta fachada isola a lógica de dados do UI.
 * Quando você tiver seu backend real, basta atualizar estas funções.
 */
export const api = {
    
    auth: {
        /**
         * Realiza o login via Supabase.
         */
        login: async (email: string, password: string) => {
            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password
            });

            if (error) throw new Error(error.message);

            // Busca o perfil para saber a role
            const { data: profile } = await supabase
                .from('profiles')
                .select('role')
                .eq('id', data.user.id)
                .single();

            return { 
                role: profile?.role || 'client',
                user: data.user
            };
        },

        logout: async () => {
            await supabase.auth.signOut();
        },

        // Fix: Added missing updateProfile method for ClientPortal.tsx
        updateProfile: async (projectId: string, data: { name: string, email: string }) => {
            // In a real application, we would update the user profile in the database.
            // For now, we simulate the operation.
            console.log("Updating profile for project", projectId, data);
            await new Promise(r => setTimeout(r, 500));
            return { success: true };
        },

        // Fix: Added missing changePassword method for ClientPortal.tsx
        changePassword: async (userEmail: string, currentPass: string, newPass: string) => {
            const { error } = await supabase.auth.updateUser({ password: newPass });
            if (error) throw error;
            return { success: true };
        }
    },

    project: {
        /**
         * Busca todos os projetos (Visão Admin).
         */
        getAll: async () => {
            const { data, error } = await supabase
                .from('projects')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;
            return data;
        },

        /**
         * Atualiza um projeto específico.
         */
        update: async (id: string, updates: Partial<ClientProject>) => {
            const { error } = await supabase
                .from('projects')
                .update(updates)
                .eq('id', id);
            
            if (error) throw error;
            return { success: true };
        },

        /**
         * Cria as credenciais e formaliza o início (Edge Function simulada).
         */
        // Fix: Updated signature to accept object instead of string as required by EmailGeneratorModal.tsx
        createAccess: async (projectId: string, data: any) => {
            // Aqui você chamaria uma Edge Function para criar o user no Auth do Supabase
            // e disparar o e-mail de boas vindas.
            console.log(`Formalizando projeto ${projectId}`, data);
            await new Promise(r => setTimeout(r, 1000)); // Simulando rede
            return { success: true };
        }
    },

    // Fix: Added missing payment object for CRM.tsx
    payment: {
        create: async (amount: number, description: string, email: string): Promise<PaymentOrder> => {
            console.log(`Gerando pagamento de R$ ${amount} para ${email}`);
            await new Promise(r => setTimeout(r, 1000));
            return {
                id: `pay_${Date.now()}`,
                description,
                amount,
                status: 'pending',
                expiresAt: new Date(Date.now() + 15 * 60 * 1000).toISOString(),
                pixCode: "00020126360014br.gov.bcb.pix0114+556199325432452040000530398654041.005802BR5916PH-DEVELOPMENT6008BRASILIA62070503***6304ABCD"
            };
        }
    },

    email: {
        /**
         * Envio genérico de e-mails via EmailJS ou SMTP.
         */
        // Fix: Added optional text property to match usage in EmailGeneratorModal.tsx
        send: async (payload: { to: string, subject: string, html: string, text?: string }) => {
            // Lógica preparada para integração
            console.log("Enviando e-mail para:", payload.to);
            return { success: true };
        }
    }
};
