import { Category, Project, Service } from './types';

export const PORTFOLIO_CONTEXT = {
  author: "Ana Clara I. Maximiano",
  role: "Estrategista Digital & Content Creator",
  tagline: "Da escrita criativa à estratégia de dados: conectando marcas ao seu propósito.",
  availability: "Agenda aberta para 2024",
  bio: "Especialista com formação multidisciplinar em Marketing, Social Media, Escrita Criativa e SEO. Crio narrativas que não apenas engajam, mas convertem e posicionam marcas no topo."
};

export const CATEGORIES: Category[] = [
  { id: 'all', label: 'Todos' },
  { id: 'marketing', label: 'Marketing' },
  { id: 'social', label: 'Social Media' },
  { id: 'writing', label: 'Escrita Criativa' },
  { id: 'seo', label: 'SEO & Tráfego' },
];

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Social Media Strategy',
    description: 'Gestão completa: do planejamento de linha editorial à análise de KPIs.',
    iconName: 'instagram'
  },
  {
    id: '2',
    title: 'SEO & Blog Content',
    description: 'Artigos otimizados e estratégia de palavras-chave para rankear no Google.',
    iconName: 'search'
  },
  {
    id: '3',
    title: 'Copywriting & Storytelling',
    description: 'Textos persuasivos para landing pages, e-mails e manifestos de marca.',
    iconName: 'pen-tool'
  },
  {
    id: '4',
    title: 'Consultoria de Branding',
    description: 'Posicionamento estratégico para marcas pessoais e corporativas.',
    iconName: 'target'
  }
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Lançamento Coleção Aurora',
    client: 'Moda Consciente',
    category: 'marketing',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'Planejamento 360º de lançamento de coleção, integrando e-mail marketing, influencers e tráfego pago.',
    challenge: 'A marca precisava aumentar o ticket médio em 20% e atingir um público mais jovem sem perder a essência clássica.',
    solution: 'Desenvolvi uma campanha multicanal focada em "Slow Fashion", utilizando influenciadores de nicho e sequências de e-mail storytelling.',
    tags: ['Campanha', 'Tráfego Pago', 'E-mail Marketing'],
    stats: 'R$ 50k em vendas'
  },
  {
    id: '2',
    title: 'Reels Virais & Trends',
    client: 'Café Urbano',
    category: 'social',
    image: 'https://images.unsplash.com/photo-1616469829581-73993eb86b02?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'Estratégia de vídeo curto focado em retenção e áudio em alta, aumentando o alcance orgânico.',
    challenge: 'O perfil do Instagram estava estagnado e com baixo engajamento nos posts estáticos.',
    solution: 'Implementação de calendário de Reels com roteiros focados em "Edutainment" (Educação + Entretenimento) e uso estratégico de áudios em alta.',
    tags: ['Reels', 'TikTok', 'Roteiro'],
    stats: '+200% Alcance'
  },
  {
    id: '3',
    title: 'Otimização Blog Tech',
    client: 'SaaS Solutions',
    category: 'seo',
    image: 'https://images.unsplash.com/photo-1555421689-491a97ff2040?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'Auditoria técnica de SEO e reescrita de 20 artigos pilares para palavras-chave de cauda longa.',
    challenge: 'O blog tinha muito conteúdo técnico, mas recebia pouco tráfego orgânico do Google.',
    solution: 'Realizei uma pesquisa de palavras-chave (Keyword Research) e otimizei a estrutura H1/H2/H3, meta descriptions e link building interno.',
    tags: ['SEO On-page', 'Keyword Research', 'Analytics'],
    stats: 'Top 3 Google'
  },
  {
    id: '4',
    title: 'E-book: "A Arte de Receber"',
    client: 'Casa Decora',
    category: 'writing',
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'Ghostwriting e estruturação de e-book educativo para isca digital de lead magnet.',
    challenge: 'A empresa precisava qualificar leads antes de oferecer o serviço de design de interiores.',
    solution: 'Criação de um e-book rico em dicas práticas, com tom de voz acolhedor e sofisticado, servindo como porta de entrada para o funil de vendas.',
    tags: ['Storytelling', 'E-book', 'Ghostwriting'],
    stats: '2.5k Downloads'
  },
  {
    id: '5',
    title: 'Identidade Verbal',
    client: 'Personal Trainer',
    category: 'writing',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'Desenvolvimento de tom de voz e bio estratégica para posicionamento de autoridade.',
    challenge: 'O cliente é altamente técnico, mas sua comunicação nas redes sociais era fria e distante.',
    solution: 'Desenvolvi uma persona de marca motivadora e acessível, reescrevendo a bio e criando templates de legendas que conectam.',
    tags: ['Branding', 'Copy', 'Tom de Voz'],
    stats: 'Rebranding'
  },
  {
    id: '6',
    title: 'Calendário Editorial B2B',
    client: 'Logística Express',
    category: 'marketing',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'Estratégia de conteúdo para LinkedIn focada em geração de leads qualificados.',
    challenge: 'Dificuldade em se comunicar com decisores de grandes empresas através das redes sociais.',
    solution: 'Foco total no LinkedIn com artigos de opinião (Pulse) e posts sobre tendências de mercado, estabelecendo a empresa como líder de pensamento.',
    tags: ['LinkedIn', 'B2B', 'Inbound Marketing'],
    stats: '+40 Leads/mês'
  }
];