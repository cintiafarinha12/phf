import { Code2, Globe, Rocket, Zap, Palette, Terminal, Briefcase, Search, LayoutTemplate, Settings, Cpu } from 'lucide-react';
import { NavItem, ProcessStep, ServicePackage, Skill, FAQ } from './types';

// ============================================================================
// CONFIGURAÇÕES DE INTEGRAÇÃO
// ============================================================================

/**
 * EmailJS - Configuração para envio de formulários
 * @see https://www.emailjs.com/docs/
 */
export const EMAILJS_CONFIG = {
  SERVICE_ID: "service_dbubiip",
  TEMPLATE_ID: "template_default",
  PUBLIC_KEY: "SUA_PUBLIC_KEY", // TODO: Substituir pela chave real
} as const;

/**
 * Google Analytics - Rastreamento de visitantes
 */
export const ANALYTICS_CONFIG = {
  GA_MEASUREMENT_ID: 'G-XXXXXXXXXX', // TODO: Adicionar ID real
} as const;

// ============================================================================
// INFORMAÇÕES DE CONTATO E LOCALIZAÇÃO
// ============================================================================

export const CONTACT_CONFIG = {
  // Contato Direto
  WHATSAPP_NUMBER: "5561993254324",
  EMAIL: "philippeboechat1@gmail.com",
  
  // Redes Sociais
  INSTAGRAM_URL: "https://instagram.com/philippeboechat",
  GITHUB_URL: "https://github.com",
  
  // Localização (Schema.org)
  ADDRESS_COUNTRY: "BR",
  ADDRESS_REGION: "DF",
  ADDRESS_LOCALITY: "Brasília",
  GEO_LAT: "-15.7975",
  GEO_LONG: "-47.8919",
  PRICE_RANGE: "$$"
} as const;

// ============================================================================
// CONFIGURAÇÕES DO SITE
// ============================================================================

export const SITE_CONFIG = {
  TITLE: "PH.static",
  SUBTITLE: "Portfolio Profissional",
  URL: "https://phstatic.com.br",
  DESCRIPTION: "Construindo interfaces digitais que combinam estética premium, alta performance e resultados estratégicos para o seu negócio.",
  COPYRIGHT: `© ${new Date().getFullYear()} PH.static. Todos os direitos reservados.`,
  BLOG_ENABLED: false
} as const;

/**
 * Configurações de Performance e Debug
 */
export const PERFORMANCE_CONFIG = {
  ENABLE_PERFORMANCE_HUD: true,
  METRICS_UPDATE_INTERVAL: 1000
} as const;

/**
 * Sistema de Notificações
 */
export const NOTIFICATIONS_CONFIG = {
  ENABLED: true,
  ITEMS: [
    {
      id: 'n1',
      type: 'promo' as const,
      icon: 'Zap',
      title: 'Engenharia Aumentada',
      text: 'Descubra como a IA está revolucionando a entrega de software de alta performance.',
      actionLabel: 'Saber Mais',
      actionLink: 'blog'
    },
    {
      id: 'n2',
      type: 'tip' as const,
      icon: 'Lightbulb',
      title: 'Consultoria Gratuita',
      text: 'Agende uma conversa de 15 minutos para avaliar a performance do seu site atual.',
      actionLabel: 'Agendar Agora',
      actionLink: 'contact'
    }
  ]
} as const;

/**
 * Easter Egg - Funcionalidade secreta
 */
export const EASTER_EGG_CONFIG = {
  ENABLED: false,
  ALLOW_RETRY: false,
  KONAMI_CODE: ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'],
  LOGO_CLICKS_REQUIRED: 5,
  SECRET_TOKEN: "IA_MASTER_10",
  CONSOLE_HINT: "🔍 Curious? Try the classic Konami Code or tap the logo 5 times..."
} as const;

// ============================================================================
// NAVEGAÇÃO
// ============================================================================

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', id: 'home' },
  { label: 'Sobre', id: 'about' },
  { label: 'Serviços', id: 'services' },
  { label: 'Portfólio', id: 'portfolio' },
  { label: 'Blog', id: 'blog' },
  { label: 'Processo', id: 'process' },
  { label: 'FAQ', id: 'faq' },
  { label: 'Contato', id: 'contact' },
];

// ============================================================================
// SEÇÃO HERO (PÁGINA INICIAL)
// ============================================================================

export const HERO_CONFIG = {
  STYLE: 'default' as const,
  STATUS_BADGE: "Engenharia Aumentada & Alta Performance",
  
  // Título Principal
  TITLE_PREFIX: "Construo interfaces",
  TITLE_HIGHLIGHT: "de precisão",
  
  // Palavras Dinâmicas (animação rotativa)
  DYNAMIC_WORDS: [
    "Pixel-Perfect",
    "Zero-Latência",
    "Escaláveis",
    "Algorítmicas",
    "Instantâneas",
    "Imersivas",
    "High-End",
    "Robustas"
  ],
  
  // Subtítulo
  SUBTITLE_START: "Expertise humana, precisão algorítmica. Transformo sua visão em código",
  SUBTITLE_HIGHLIGHT_1: "limpo, eficiente",
  SUBTITLE_MIDDLE: " e validado para a ",
  SUBTITLE_HIGHLIGHT_2: "máxima performance",
  SUBTITLE_END: " do seu negócio.",
  
  // Call-to-Actions
  CTA_PRIMARY: "Investir na Próxima Etapa",
  CTA_SECONDARY: "Ver Projetos"
} as const;

/**
 * Modal de Lançamento
 */
export const LAUNCH_MODAL_CONFIG = {
  TITLE: "Pronto para elevar o nível do seu projeto?",
  SUBTITLE: "Especialista em criar Landing Pages e Sites de alta performance que convertem visitantes em clientes.",
  OFFER_DESC: "Aproveite nossa condição especial de lançamento: Diagnóstico de SEO e Performance gratuito para o seu site atual ao solicitar um orçamento.",
  CTA_LABEL: "Garantir Consultoria Gratuita"
} as const;

// ============================================================================
// SEÇÃO SOBRE
// ============================================================================

/**
 * Perfis alternativos para a seção "Sobre"
 * - default: Abordagem tradicional focada em React/TypeScript
 * - ai: Abordagem focada em Engenharia Aumentada com IA
 */
const ABOUT_PROFILES = {
  default: {
    TITLE: "Quem está por trás",
    SUBTITLE: "Mais do que código: parceiro estratégico do seu negócio.",
    PARAGRAPHS: [
      "Olá! Sou o PH, um Engenheiro Frontend Sênior apaixonado por unir design e tecnologia. Minha missão não é apenas \"fazer sites\", mas construir ferramentas digitais que impulsionem vendas e autoridade.",
      "Com especialização profunda no ecossistema React & TypeScript, elimino a complexidade técnica para entregar interfaces limpas, rápidas e prontas para escalar."
    ],
    HIGHLIGHTS: [
      { title: "Qualidade Premium", desc: "Design refinado e código limpo." },
      { title: "Performance Extrema", desc: "Sites otimizados para o Google." }
    ]
  },
  ai: {
    TITLE: "Engenharia Aumentada",
    SUBTITLE: "Onde a expertise sênior encontra a aceleração algorítmica.",
    PARAGRAPHS: [
      "Na era da Inteligência Artificial, meu papel evoluiu de desenvolvedor para Engenheiro-Chefe da Produção. Eu opero sob o paradigma da Engenharia Aumentada, que não é uma opção, mas sim o novo padrão de mercado para velocidade e excelência.",
      "Utilizo o poder da IA como um motor de produção para eliminar o risco e o desperdício de tempo. A automação das tarefas de boilerplate e codificação repetitiva resulta em uma economia de tempo que é reinvestiva diretamente na otimização da arquitetura e na melhoria do UX/UI.",
      "A IA atua como uma camada de QA (Quality Assurance) algorítmico em tempo real. Isso significa que a performance, acessibilidade e as especificações Pixel-Perfect são validadas em cada linha de código. O resultado é a garantia de um produto final zero-bug.",
      "Você contrata meu domínio de anos de mercado e minha visão estratégica; a IA garante a sua velocidade e precisão. O resultado é a entrega de um código de nível C-Suite, com arquitetura sólida e validação tecnológica."
    ],
    HIGHLIGHTS: [
      { title: "Velocidade 10x", desc: "Produção acelerada por IA." },
      { title: "Zero Bugs", desc: "Validação algorítmica constante." }
    ]
  }
} as const;

/**
 * Selecionar perfil: 'default' ou 'ai'
 */
const ABOUT_MODE: keyof typeof ABOUT_PROFILES = 'ai';

export const ABOUT_CONFIG = {
  IMAGE_URL: "https://i.imgur.com/TNMBi27.jpeg",
  EXPERIENCE_YEARS: "Philippe Boechat",
  ...ABOUT_PROFILES[ABOUT_MODE]
} as const;

/**
 * Habilidades Técnicas
 */
export const SKILLS: Skill[] = [
  { name: 'HTML5/CSS3', icon: Code2, color: 'text-orange-500' },
  { name: 'React.js', icon: Zap, color: 'text-blue-500' },
  { name: 'Tailwind CSS', icon: Palette, color: 'text-cyan-500' },
  { name: 'JavaScript', icon: Terminal, color: 'text-yellow-500' },
  { name: 'Responsividade', icon: Globe, color: 'text-green-600' },
];

// ============================================================================
// PACOTES DE SERVIÇOS
// ============================================================================

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: 'essential',
    title: 'Landing Page Express',
    subtitle: 'Página Única de Vendas',
    purpose: 'Ideal para lançar seu produto ou serviço rapidamente na internet.',
    recommendedFor: 'Autônomos, Pequenos Negócios, Promoções.',
    details: 'Uma página focada em conversão, leve e direta ao ponto.',
    price: 'A partir de R$ 900',
    techStack: ['React', 'TailwindCSS', 'Vite'],
    features: [
      'Site de Página Única (One Page)',
      'Totalmente Adaptado para Celular',
      'Arquivo de Edição Fácil (Textos)',
      'Botões de WhatsApp/Contato',
      'Hospedagem Gratuita'
    ],
    icon: Rocket,
    highlight: false,
    fullDescription: "A Landing Page Express é a solução perfeita para quem está começando e precisa de presença digital \"para ontem\".",
    deliverables: [
      "Desenvolvimento em React",
      "Até 4 seções",
      "Arquivo de Configuração",
      "Configuração de Domínio",
      "Links testados"
    ],
    notIncluded: [
      "Painel Administrativo",
      "Criação de Logo",
      "Banco de Dados"
    ],
    timeline: "3 a 7 dias úteis.",
    faqs: [
      { question: "Funciona no celular?", answer: "Sim! Mobile First nativo." }
    ]
  },
  {
    id: 'business',
    title: 'Site Profissional',
    subtitle: 'Presença Digital Completa',
    purpose: 'Para empresas que precisam passar mais credibilidade e informações.',
    recommendedFor: 'Consultórios, Escritórios, Agências.',
    details: 'Site com múltiplas páginas.',
    price: 'A partir de R$ 1.800',
    techStack: ['React', 'Next.js', 'Tailwind', 'Forms'],
    features: [
      'Até 5 Páginas Internas',
      'Arquivo de Edição Fácil',
      'Formulário Funcional',
      'Mapa de Localização',
      'Boas práticas de SEO'
    ],
    icon: Briefcase,
    highlight: true,
    fullDescription: "O Site Profissional é o cartão de visitas digital da sua empresa.",
    deliverables: [
      "Estrutura Multi-páginas",
      "Deploy SSL",
      "Formulário de Contato"
    ],
    notIncluded: [
      "Login de Usuário",
      "E-commerce"
    ],
    timeline: "10 a 15 dias úteis.",
    faqs: []
  },
  {
    id: 'custom',
    title: 'Sob Medida',
    subtitle: 'Projetos Específicos',
    purpose: 'Para demandas que fogem do padrão.',
    recommendedFor: 'Refatoração, Manutenção, Apps Custom.',
    details: 'Orçamento flexível.',
    price: 'A Combinar',
    techStack: ['React', 'JS/TS', 'Tailwind'],
    features: [
      'Desenvolvimento de Interface',
      'Componentes Customizados',
      'Ajustes React',
      'Atualização de Conteúdo',
      'Consultoria Técnica'
    ],
    icon: Settings,
    highlight: false,
    fullDescription: "Se o seu projeto não se encaixa nos pacotes anteriores.",
    deliverables: [
      "Código documentado",
      "Arquivos Zip"
    ],
    notIncluded: [
      "Hospedagem"
    ],
    timeline: "A combinar.",
    faqs: []
  }
];

// ============================================================================
// PROCESSO DE TRABALHO
// ============================================================================

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 1,
    title: 'Briefing',
    description: 'Entendendo seu negócio.',
    checklist: ['Chat', 'Referências'],
    icon: Search
  },
  {
    id: 2,
    title: 'Estrutura',
    description: 'Definindo o visual.',
    checklist: ['Cores', 'Layout'],
    icon: LayoutTemplate
  },
  {
    id: 3,
    title: 'Codificação',
    description: 'Engenharia Aumentada em ação.',
    checklist: ['Aceleração IA', 'QA'],
    icon: Cpu
  },
  {
    id: 4,
    title: 'Entrega',
    description: 'Site no ar e pronto.',
    checklist: ['Testes', 'Deploy'],
    icon: Rocket
  }
];

// ============================================================================
// FAQ (PERGUNTAS FREQUENTES)
// ============================================================================

export const FAQ_DATA: FAQ[] = [
  {
    question: "Por que investir em um site React em vez de WordPress?",
    answer: "WordPress é uma tecnologia de 20 anos atrás. Sites React/Next.js são 'decapitados' (Headless), o que significa que são infinitamente mais rápidos, seguros (sem plugins vulneráveis) e oferecem uma pontuação de Core Web Vitals muito superior, o que impacta diretamente no seu ranking do Google."
  },
  {
    question: "O que é 'Engenharia Aumentada' e como isso me beneficia?",
    answer: "É o uso de Inteligência Artificial para automatizar tarefas repetitivas de código, permitindo que eu foque 100% na estratégia e no design do seu negócio. Para você, isso significa uma entrega 3x mais rápida, com validação de bugs em tempo real e um custo-benefício superior ao desenvolvimento tradicional."
  },
  {
    question: "Como funciona o modelo de pagamento 50/50?",
    answer: "Trabalhamos com total transparência: 50% de sinal para reserva de agenda e início do desenvolvimento, e os 50% restantes apenas na aprovação final do projeto. Isso garante segurança para ambas as partes e compromisso com o resultado."
  },
  {
    question: "Eu terei acesso ao código-fonte ou ficarei preso a mensalidades?",
    answer: "Diferente de plataformas de aluguel (como Wix), aqui o site é 100% seu. Após a entrega final, você recebe o código limpo e documentado. Não cobro taxas de manutenção obrigatórias; você só paga por novos pedidos ou suporte sob demanda."
  },
  {
    question: "Vocês cuidam da hospedagem e do domínio?",
    answer: "Sim! Eu cuido de toda a burocracia técnica. Faço o deploy em infraestruturas de elite (Vercel ou Netlify) com SSL (cadeado de segurança) gratuito e auxílio na configuração do seu domínio .com.br ou .com."
  },
  {
    question: "O site será otimizado para celulares (Responsive Design)?",
    answer: "Trabalho sob a filosofia 'Mobile First'. Seu site é projetado primeiro para a melhor experiência em smartphones e depois escalado para desktops. Isso garante que os 70%+ de acessos vindos do celular tenham uma navegação fluida e rápida."
  }
];

// ============================================================================
// INFORMAÇÕES FINANCEIRAS
// ============================================================================

export const FINANCIAL_NOTE = "50% de sinal para reserva de agenda e 50% na aprovação final.";