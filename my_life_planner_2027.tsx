import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  LayoutDashboard, Compass, User, GraduationCap, HeartPulse, Sparkles,
  Wallet, BookOpen, Plane, Trophy, CheckCircle2, ShoppingBag, Flame,
  Calendar, ClipboardCheck, FileSpreadsheet, Layers, History, FileBarChart,
  TrendingUp, Settings, Palette, Database, Plus, Search, Filter,
  Edit3, Trash2, Archive, RotateCcw, ChevronLeft, ChevronRight, Menu, X,
  ArrowUp, ArrowDown, Check, Clock, AlertCircle, Pause, Play, Download,
  Upload, Sliders, Tag, DollarSign, Star, Award, Bookmark, Eye, EyeOff,
  MoreVertical, CalendarDays, Target, Sun, Moon, RefreshCw, ChevronDown,
  ChevronUp, MapPin, Globe, Briefcase, Smile, ShieldCheck, Info, Lock, LogOut
} from 'lucide-react';

// ============================================================================
// CONSTANTS & THEME CONFIGURATION
// ============================================================================

const STORAGE_KEY = 'my_life_planner_2027_v1';
const AUTH_SESSION_KEY = 'my_life_planner_2027_auth_v1';
const DEFAULT_LOGIN_USER = 'iza@mylife2027.app';
const DEFAULT_LOGIN_PASS = '2027';

const AXES = [
  {
    id: 'pessoal',
    name: 'Pessoal',
    shortName: 'Pessoal',
    icon: 'User',
    color: '#F472B6',
    bgSoft: '#FDF2F8',
    borderSoft: '#FBCFE8',
    textDark: '#9D174D',
    description: 'Autoconhecimento, organização da rotina, relacionamentos e equilíbrio emocional em 2027.'
  },
  {
    id: 'academico',
    name: 'Acadêmico e Profissional',
    shortName: 'Acadêmico & Prof.',
    icon: 'GraduationCap',
    color: '#3B82F6',
    bgSoft: '#EBF4FA',
    borderSoft: '#BFDBFE',
    textDark: '#1E40AF',
    description: 'Carreira, projetos estratégicos, certificações, pós-graduação e desenvolvimento de habilidades.'
  },
  {
    id: 'saude',
    name: 'Saúde e Bem-Estar',
    shortName: 'Saúde & Bem-Estar',
    icon: 'HeartPulse',
    color: '#10B981',
    bgSoft: '#ECFDF5',
    borderSoft: '#A7F3D0',
    textDark: '#065F46',
    description: 'Vitalidade física, treinos, alimentação consciente, qualidade do sono e saúde mental.'
  },
  {
    id: 'espiritualidade',
    name: 'Espiritualidade',
    shortName: 'Espiritualidade',
    icon: 'Sparkles',
    color: '#8B5CF6',
    bgSoft: '#F5F3FF',
    borderSoft: '#DDD6FE',
    textDark: '#5B21B6',
    description: 'Propósito, presença, meditação, gratidão, valores essenciais e conexão interior.'
  },
  {
    id: 'financeiro',
    name: 'Financeiro',
    shortName: 'Financeiro',
    icon: 'Wallet',
    color: '#059669',
    bgSoft: '#ECFDF5',
    borderSoft: '#6EE7B7',
    textDark: '#064E3B',
    description: 'Liberdade financeira, reserva de emergência, investimentos, orçamento e fluxo de caixa.'
  },
  {
    id: 'conhecimento',
    name: 'Conhecimento e Idiomas',
    shortName: 'Conhecimento & Idiomas',
    icon: 'BookOpen',
    color: '#0284C7',
    bgSoft: '#E0F2FE',
    borderSoft: '#BAE6FD',
    textDark: '#075985',
    description: 'Leituras essenciais, fluência em novos idiomas, cursos livres e repertório intelectual.'
  },
  {
    id: 'experiencias',
    name: 'Experiências, Cultura e Lazer',
    shortName: 'Experiências & Lazer',
    icon: 'Plane',
    color: '#EC4899',
    bgSoft: '#FDF2F8',
    borderSoft: '#F9A8D4',
    textDark: '#831843',
    description: 'Viagens memoráveis, teatro, música, gastronomia, descanso criativo e momentos inesquecíveis.'
  }
];

const MONTHS_2027 = [
  { id: '2027-01', name: 'Janeiro', short: 'Jan' },
  { id: '2027-02', name: 'Fevereiro', short: 'Fev' },
  { id: '2027-03', name: 'Março', short: 'Mar' },
  { id: '2027-04', name: 'Abril', short: 'Abr' },
  { id: '2027-05', name: 'Maio', short: 'Mai' },
  { id: '2027-06', name: 'Junho', short: 'Jun' },
  { id: '2027-07', name: 'Julho', short: 'Jul' },
  { id: '2027-08', name: 'Agosto', short: 'Ago' },
  { id: '2027-09', name: 'Setembro', short: 'Set' },
  { id: '2027-10', name: 'Outubro', short: 'Out' },
  { id: '2027-11', name: 'Novembro', short: 'Nov' },
  { id: '2027-12', name: 'Dezembro', short: 'Dez' }
];

const WEEKDAYS = [
  { id: 'seg', label: 'Seg', full: 'Segunda' },
  { id: 'ter', label: 'Ter', full: 'Terça' },
  { id: 'qua', label: 'Qua', full: 'Quarta' },
  { id: 'qui', label: 'Qui', full: 'Quinta' },
  { id: 'sex', label: 'Sex', full: 'Sexta' },
  { id: 'sab', label: 'Sáb', full: 'Sábado' },
  { id: 'dom', label: 'Dom', full: 'Domingo' }
];

const MENU_SECTIONS = [
  {
    title: 'INÍCIO',
    items: [
      { id: 'painel-anual', label: 'Painel Anual', icon: LayoutDashboard },
      { id: 'visao-geral', label: 'Visão Geral', icon: Compass }
    ]
  },
  {
    title: 'MINHA VIDA',
    items: [
      { id: 'eixo-pessoal', label: 'Pessoal', icon: User, axisId: 'pessoal' },
      { id: 'eixo-academico', label: 'Acadêmico e Profissional', icon: GraduationCap, axisId: 'academico' },
      { id: 'eixo-saude', label: 'Saúde e Bem-Estar', icon: HeartPulse, axisId: 'saude' },
      { id: 'eixo-espiritualidade', label: 'Espiritualidade', icon: Sparkles, axisId: 'espiritualidade' },
      { id: 'eixo-financeiro', label: 'Financeiro', icon: Wallet, axisId: 'financeiro' },
      { id: 'eixo-conhecimento', label: 'Conhecimento e Idiomas', icon: BookOpen, axisId: 'conhecimento' },
      { id: 'eixo-experiencias', label: 'Experiências, Cultura e Lazer', icon: Plane, axisId: 'experiencias' }
    ]
  },
  {
    title: 'ACOMPANHAMENTO',
    items: [
      { id: 'diario', label: 'Diário de Realizações', icon: Trophy },
      { id: 'habitos', label: 'Hábitos', icon: CheckCircle2 },
      { id: 'objetivos-materiais', label: 'Objetivos Materiais', icon: ShoppingBag },
      { id: 'desafios', label: 'Desafios Mensais', icon: Flame }
    ]
  },
  {
    title: 'PLANEJAMENTO',
    items: [
      { id: 'planejamento-mensal', label: 'Planejamento Mensal', icon: Calendar },
      { id: 'revisao-quinzenal', label: 'Revisões Quinzenais', icon: ClipboardCheck },
      { id: 'revisao-mensal', label: 'Revisões Mensais', icon: FileSpreadsheet },
      { id: 'revisao-semestral', label: 'Revisão Semestral', icon: Layers }
    ]
  },
  {
    title: 'ANÁLISES',
    items: [
      { id: 'historico', label: 'Histórico', icon: History },
      { id: 'relatorios', label: 'Relatórios', icon: FileBarChart },
      { id: 'graficos', label: 'Gráficos e Evolução', icon: TrendingUp }
    ]
  },
  {
    title: 'SISTEMA',
    items: [
      { id: 'configuracoes', label: 'Configurações', icon: Settings },
      { id: 'personalizacao', label: 'Personalização', icon: Palette },
      { id: 'backup', label: 'Backup e Exportação', icon: Database }
    ]
  }
];

// ============================================================================
// INITIAL RICH SEED DATA (PORTUGUÊS DO BRASIL - 2027)
// ============================================================================

const INITIAL_STATE = {
  profile: {
    userName: 'Monaliza (Iza)',
    nickname: 'Iza',
    email: DEFAULT_LOGIN_USER,
    accessCode: DEFAULT_LOGIN_PASS,
    year: 2027,
    motto: 'Clareza, constância e leveza em cada passo de 2027.',
    currency: 'BRL',
    defaultPeriod: 'all'
  },
  categories: [
    { id: 'cat-1', name: 'Carreira & Liderança', axisId: 'academico', color: '#3B82F6' },
    { id: 'cat-2', name: 'Vitalidade & Treino', axisId: 'saude', color: '#10B981' },
    { id: 'cat-3', name: 'Investimentos', axisId: 'financeiro', color: '#059669' },
    { id: 'cat-4', name: 'Idiomas & Certificações', axisId: 'conhecimento', color: '#0284C7' },
    { id: 'cat-5', name: 'Viagens & Roteiros', axisId: 'experiencias', color: '#EC4899' },
    { id: 'cat-6', name: 'Equilíbrio & Rotina', axisId: 'pessoal', color: '#F472B6' },
    { id: 'cat-7', name: 'Mindfulness & Propósito', axisId: 'espiritualidade', color: '#8B5CF6' }
  ],
  goals: [
    {
      id: 'goal-1',
      title: 'Concluir Pós-Graduação em Gestão Estratégica',
      description: 'Finalizar todos os módulos e defender o projeto aplicado com excelência até outubro de 2027.',
      axisId: 'academico',
      categoryId: 'cat-1',
      deadline: '2027-10-30',
      targetValue: 100,
      currentValue: 65,
      unit: '%',
      priority: 'Alta',
      status: 'Em andamento',
      steps: [
        { id: 's1', title: 'Concluir módulo de Liderança Ágil', done: true },
        { id: 's2', title: 'Entregar artigo de Finanças Corporativas', done: true },
        { id: 's3', title: 'Estruturar projeto final de conclusão', done: false },
        { id: 's4', title: 'Apresentação perante banca avaliadora', done: false }
      ],
      createdAt: '2027-01-05'
    },
    {
      id: 'goal-2',
      title: 'Construir Reserva de Liberdade Financeira',
      description: 'Aportar mensalmente em renda fixa e fundos imobiliários para atingir R$ 60.000 acumulados.',
      axisId: 'financeiro',
      categoryId: 'cat-3',
      deadline: '2027-12-20',
      targetValue: 60000,
      currentValue: 38500,
      unit: 'R$',
      priority: 'Alta',
      status: 'Em andamento',
      steps: [
        { id: 's5', title: 'Atingir primeiros R$ 20.000', done: true },
        { id: 's6', title: 'Automatizar transferência mensal dia 05', done: true },
        { id: 's7', title: 'Alcançar marco intermediário de R$ 45.000', done: false }
      ],
      createdAt: '2027-01-02'
    },
    {
      id: 'goal-3',
      title: 'Correr minha primeira Meia Maratona (21km)',
      description: 'Seguir planilha progressiva de corrida e fortalecimento muscular sem lesões.',
      axisId: 'saude',
      categoryId: 'cat-2',
      deadline: '2027-09-15',
      targetValue: 21,
      currentValue: 14,
      unit: 'km',
      priority: 'Alta',
      status: 'Em andamento',
      steps: [
        { id: 's8', title: 'Completar prova de 10km abaixo de 55min', done: true },
        { id: 's9', title: 'Fazer avaliação ergoespirométrica', done: true },
        { id: 's10', title: 'Treino longo de 16km concluído', done: false },
        { id: 's11', title: 'Cruzar a linha de chegada dos 21km', done: false }
      ],
      createdAt: '2027-01-10'
    },
    {
      id: 'goal-4',
      title: 'Alcançar fluência B2 em Francês',
      description: 'Aulas particulares duas vezes por semana e imersão cultural com livros e podcasts.',
      axisId: 'conhecimento',
      categoryId: 'cat-4',
      deadline: '2027-11-30',
      targetValue: 24,
      currentValue: 10,
      unit: 'livros/módulos',
      priority: 'Média',
      status: 'Em andamento',
      steps: [
        { id: 's12', title: 'Concluir nível B1.2 na aliança cultural', done: true },
        { id: 's13', title: 'Ler 3 romances contemporâneos em francês', done: false },
        { id: 's14', title: 'Realizar simulado oficial DELF B2', done: false }
      ],
      createdAt: '2027-01-12'
    },
    {
      id: 'goal-5',
      title: 'Roteiro Cultural: 12 Museus e Espetáculos no Ano',
      description: 'Reservar um domingo por mês para exposições, concertos sinfônicos ou peças de teatro.',
      axisId: 'experiencias',
      categoryId: 'cat-5',
      deadline: '2027-12-15',
      targetValue: 12,
      currentValue: 5,
      unit: 'eventos',
      priority: 'Média',
      status: 'Em andamento',
      steps: [
        { id: 's15', title: 'Exposição de Arte Contemporânea no MASP', done: true },
        { id: 's16', title: 'Concerto na Sala São Paulo', done: true },
        { id: 's17', title: 'Festival de Inverno', done: false }
      ],
      createdAt: '2027-01-08'
    },
    {
      id: 'goal-6',
      title: 'Retiro de Silêncio e Escrita Reflexiva',
      description: 'Dedicar um final de semana desconectada das telas para revisão de propósito e meditação.',
      axisId: 'espiritualidade',
      categoryId: 'cat-7',
      deadline: '2027-07-25',
      targetValue: 100,
      currentValue: 100,
      unit: '%',
      priority: 'Média',
      status: 'Concluída',
      steps: [
        { id: 's18', title: 'Escolher espaço na serra', done: true },
        { id: 's19', title: 'Preparar caderno de reflexões', done: true },
        { id: 's20', title: 'Vivenciar 48h off-line', done: true }
      ],
      createdAt: '2027-01-15'
    },
    {
      id: 'goal-7',
      title: 'Reorganizar Arquitetura do Lar e Minimalismo',
      description: 'Destralhar armários, criar cantinho de leitura iluminado e adotar rotina semanal leve.',
      axisId: 'pessoal',
      categoryId: 'cat-6',
      deadline: '2027-05-30',
      targetValue: 100,
      currentValue: 80,
      unit: '%',
      priority: 'Baixa',
      status: 'Em andamento',
      steps: [
        { id: 's21', title: 'Curadoria do guarda-roupa cápsula', done: true },
        { id: 's22', title: 'Montar estação de leitura e café', done: true },
        { id: 's23', title: 'Digitalizar documentos físicos antigos', done: false }
      ],
      createdAt: '2027-01-03'
    }
  ],
  habits: [
    {
      id: 'hab-1',
      name: 'Meditação Matinal (15 min)',
      axisId: 'espiritualidade',
      frequencyType: 'Diário',
      targetPerWeek: 7,
      plannedDays: ['seg', 'ter', 'qua', 'qui', 'sex', 'sab', 'dom'],
      status: 'Ativo',
      streak: 14,
      completedDates: ['2027-03-08', '2027-03-09', '2027-03-10', '2027-03-11', '2027-03-12', '2027-03-13', '2027-03-14']
    },
    {
      id: 'hab-2',
      name: 'Treino de Corrida / Musculação',
      axisId: 'saude',
      frequencyType: '4x por semana',
      targetPerWeek: 4,
      plannedDays: ['seg', 'qua', 'sex', 'sab'],
      status: 'Ativo',
      streak: 9,
      completedDates: ['2027-03-08', '2027-03-10', '2027-03-12', '2027-03-13']
    },
    {
      id: 'hab-3',
      name: 'Leitura & Estudo de Francês (30 min)',
      axisId: 'conhecimento',
      frequencyType: '5x por semana',
      targetPerWeek: 5,
      plannedDays: ['seg', 'ter', 'qua', 'qui', 'sex'],
      status: 'Ativo',
      streak: 11,
      completedDates: ['2027-03-08', '2027-03-09', '2027-03-10', '2027-03-11', '2027-03-12']
    },
    {
      id: 'hab-4',
      name: 'Revisão Financeira Semanal',
      axisId: 'financeiro',
      frequencyType: '1x por semana',
      targetPerWeek: 1,
      plannedDays: ['dom'],
      status: 'Ativo',
      streak: 8,
      completedDates: ['2027-03-14']
    },
    {
      id: 'hab-5',
      name: 'Higiene do Sono (Desligar telas às 22h)',
      axisId: 'pessoal',
      frequencyType: 'Diário',
      targetPerWeek: 7,
      plannedDays: ['seg', 'ter', 'qua', 'qui', 'sex', 'sab', 'dom'],
      status: 'Ativo',
      streak: 5,
      completedDates: ['2027-03-09', '2027-03-10', '2027-03-11', '2027-03-13', '2027-03-14']
    },
    {
      id: 'hab-6',
      name: 'Planejamento Estratégico do Dia',
      axisId: 'academico',
      frequencyType: '5x por semana',
      targetPerWeek: 5,
      plannedDays: ['seg', 'ter', 'qua', 'qui', 'sex'],
      status: 'Pausado',
      streak: 3,
      completedDates: ['2027-03-08', '2027-03-09', '2027-03-10']
    }
  ],
  achievements: [
    {
      id: 'ach-1',
      title: 'Apresentação do Projeto de Inovação para a Diretoria',
      description: 'Recebi feedback extremamente positivo pela clareza estratégica e liderança colaborativa da equipe.',
      date: '2027-03-12',
      axisId: 'academico',
      tag: 'Marco Profissional'
    },
    {
      id: 'ach-2',
      title: 'Recorde Pessoal nos 10km (52min 40s)',
      description: 'Manhã fresca no parque, ritmo constante e sensação maravilhosa de energia e superação.',
      date: '2027-03-07',
      axisId: 'saude',
      tag: 'Superação Física'
    },
    {
      id: 'ach-3',
      title: 'Marco de 60% da Reserva Financeira 2027',
      description: 'Disciplina nos aportes mensais mesmo em mês com despesas extras de viagem.',
      date: '2027-03-05',
      axisId: 'financeiro',
      tag: 'Prosperidade'
    },
    {
      id: 'ach-4',
      title: 'Fim de Semana Cultural em Inhotim',
      description: 'Dois dias imersa em arte contemporânea e natureza exuberante. Experiência transformadora.',
      date: '2027-02-21',
      axisId: 'experiencias',
      tag: 'Memória Inesquecível'
    },
    {
      id: 'ach-5',
      title: 'Primeira Conversação Fluente de 45min em Francês',
      description: 'Consegui debater literatura e cinema sem recorrer ao português nenhuma vez.',
      date: '2027-02-14',
      axisId: 'conhecimento',
      tag: 'Fluência'
    }
  ],
  materialGoals: [
    {
      id: 'mat-1',
      name: 'Viagem Cultural à França & Provence',
      description: 'Passagens aéreas, hospedagem boutique em Paris e roteiro de 10 dias pelo sul da França.',
      targetValue: 22000,
      savedValue: 14800,
      deadline: '2027-09-20',
      priority: 'Alta',
      status: 'Em andamento',
      axisId: 'experiencias',
      transactions: [
        { id: 't1', date: '2027-01-10', amount: 6000, note: 'Saldo inicial reservado' },
        { id: 't2', date: '2027-02-10', amount: 4400, note: 'Aporte mensal fevereiro' },
        { id: 't3', date: '2027-03-10', amount: 4400, note: 'Aporte mensal março' }
      ]
    },
    {
      id: 'mat-2',
      name: 'Estação de Trabalho Ergonômica & Monitor 4K',
      description: 'Mesa com regulagem de altura em madeira natural e monitor IPS calibrado para leitura e projetos.',
      targetValue: 6800,
      savedValue: 5100,
      deadline: '2027-05-15',
      priority: 'Média',
      status: 'Em andamento',
      axisId: 'academico',
      transactions: [
        { id: 't4', date: '2027-01-20', amount: 3000, note: 'Reserva inicial' },
        { id: 't5', date: '2027-02-25', amount: 2100, note: 'Bônus trimestral' }
      ]
    },
    {
      id: 'mat-3',
      name: 'Relógio GPS Esportivo Multiesporte',
      description: 'Monitoramento avançado de pace, frequência cardíaca e recuperação para a meia maratona.',
      targetValue: 3200,
      savedValue: 3200,
      deadline: '2027-03-01',
      priority: 'Baixa',
      status: 'Concluído',
      axisId: 'saude',
      transactions: [
        { id: 't6', date: '2027-01-15', amount: 1600, note: 'Primeira parcela' },
        { id: 't7', date: '2027-02-18', amount: 1600, note: 'Quitação do objetivo' }
      ]
    }
  ],
  challenges: [
    {
      id: 'ch-1',
      title: '30 Dias Sem Açúcar Refinado & Ultraprocessados',
      description: 'Priorizar comida de verdade, frutas frescas e hidratação de 2,5L diários.',
      month: '2027-03',
      deadline: '2027-03-31',
      axisId: 'saude',
      completed: false,
      archived: false,
      order: 1
    },
    {
      id: 'ch-2',
      title: 'Desafio Detox Digital aos Domingos',
      description: 'Zero redes sociais aos domingos para favorecer leitura, natureza e presença.',
      month: '2027-03',
      deadline: '2027-03-28',
      axisId: 'espiritualidade',
      completed: false,
      archived: false,
      order: 2
    },
    {
      id: 'ch-3',
      title: 'Semana de Gastos Conscientes (Zero Compras por Impulso)',
      description: 'Registrar cada despesa e refletir antes de qualquer aquisição não essencial.',
      month: '2027-03',
      deadline: '2027-03-21',
      axisId: 'financeiro',
      completed: true,
      archived: false,
      order: 3
    },
    {
      id: 'ch-4',
      title: 'Ler 2 Livros Clássicos em 30 Dias',
      description: 'Dedicar 45 minutos todas as noites antes de dormir à literatura.',
      month: '2027-02',
      deadline: '2027-02-28',
      axisId: 'conhecimento',
      completed: true,
      archived: false,
      order: 4
    }
  ],
  monthlyPlans: {
    '2027-03': {
      theme: 'Consistência Serena & Foco Profundo',
      focusAxisId: 'academico',
      priorities: [
        'Concluir pesquisa de campo da Pós-Graduação',
        'Manter 100% dos treinos longos de sábado',
        'Aportar R$ 4.500 na carteira de investimentos'
      ],
      notes: 'Março pede ritmo sustentável: proteger manhãs para trabalho criativo e reservar noites leves.'
    },
    '2027-01': {
      theme: 'Fundação e Clareza de Intenções',
      focusAxisId: 'pessoal',
      priorities: [
        'Estruturar metas anuais dos 7 eixos',
        'Organizar orçamento anual 2027',
        'Estabelecer rotina matinal de meditação'
      ],
      notes: 'Início de ano com energia renovada e clareza de prioridades.'
    },
    '2027-02': {
      theme: 'Vitalidade & Repertório Cultural',
      focusAxisId: 'experiencias',
      priorities: [
        'Viagem cultural a Inhotim',
        'Atingir 12km contínuos na corrida',
        'Finalizar módulo B1.2 de francês'
      ],
      notes: 'Excelente equilíbrio entre produtividade e descanso inspirador.'
    }
  },
  reviews: [
    {
      id: 'rev-1',
      type: 'quinzenal',
      periodLabel: '1ª Quinzena de Março 2027',
      date: '2027-03-15',
      wins: 'Mantive 14 dias seguidos de meditação matinal e avancei 25% no projeto da pós.',
      bottlenecks: 'Algumas noites dormi após às 23h30 por excesso de leitura em tela.',
      adjustments: 'Ativar modo leitura no tablet às 21h30 e deixar livro físico na cabeceira.',
      moodScore: 9
    },
    {
      id: 'rev-2',
      type: 'mensal',
      periodLabel: 'Fevereiro 2027',
      date: '2027-02-28',
      wins: 'Viagem inesquecível, recorde de economia mensal e constância nos estudos de idioma.',
      bottlenecks: 'Pouco tempo dedicado à organização doméstica na terceira semana.',
      adjustments: 'Reservar sexta-feira à tarde para pequenas pendências pessoais.',
      moodScore: 9
    },
    {
      id: 'rev-3',
      type: 'semestral',
      periodLabel: 'Planejamento & Checkpoint 1º Semestre 2027',
      date: '2027-03-10',
      wins: 'Todos os 7 eixos estão ativos com indicadores equilibrados e progresso consistente.',
      bottlenecks: 'Necessidade de delegar mais tarefas operacionais no trabalho.',
      adjustments: 'Revisar escopo trimestral e proteger agenda estratégica.',
      moodScore: 8
    }
  ],
  financialTransactions: [
    { id: 'fin-1', date: '2027-03-05', description: 'Salário & Consultoria Estratégica', amount: 14500, type: 'receita', category: 'Renda Principal' },
    { id: 'fin-2', date: '2027-03-06', description: 'Aporte Reserva Liberdade Financeira', amount: 4500, type: 'investimento', category: 'Investimentos' },
    { id: 'fin-3', date: '2027-03-08', description: 'Moradia & Condomínio', amount: 3400, type: 'despesa', category: 'Essenciais' },
    { id: 'fin-4', date: '2027-03-10', description: 'Aporte Fundo Viagem França 2027', amount: 2200, type: 'investimento', category: 'Objetivos' },
    { id: 'fin-5', date: '2027-03-12', description: 'Alimentação Orgânica & Mercado', amount: 1250, type: 'despesa', category: 'Saúde & Casa' },
    { id: 'fin-6', date: '2027-03-14', description: 'Aulas de Francês & Livros', amount: 680, type: 'despesa', category: 'Educação' }
  ],
  dashboardConfig: {
    widgets: [
      { id: 'w-kpis', label: 'Indicadores Principais 2027', visible: true, order: 1 },
      { id: 'w-axes-balance', label: 'Equilíbrio dos 7 Eixos da Vida', visible: true, order: 2 },
      { id: 'w-goals-spotlight', label: 'Metas Prioritárias em Andamento', visible: true, order: 3 },
      { id: 'w-habits-tracker', label: 'Consistência de Hábitos da Semana', visible: true, order: 4 },
      { id: 'w-financial-pulse', label: 'Pulso Financeiro & Objetivos Materiais', visible: true, order: 5 },
      { id: 'w-recent-wins', label: 'Últimas Realizações Celebradas', visible: true, order: 6 }
    ]
  }
};

// ============================================================================
// UTILITY HELPERS
// ============================================================================

const formatCurrency = (val) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(Number(val) || 0);
};

const formatDateBR = (dateStr) => {
  if (!dateStr) return 'Sem prazo';
  const [y, m, d] = dateStr.split('-');
  if (!y || !m || !d) return dateStr;
  return `${d}/${m}/${y}`;
};

const getAxisById = (id) => AXES.find((a) => a.id === id) || AXES[0];

const getAxisIconComponent = (iconName) => {
  const map = {
    User,
    GraduationCap,
    HeartPulse,
    Sparkles,
    Wallet,
    BookOpen,
    Plane
  };
  return map[iconName] || Compass;
};

const calculateGoalProgress = (goal) => {
  if (!goal) return 0;
  if (goal.status === 'Concluída') return 100;
  if (goal.targetValue && goal.targetValue > 0) {
    return Math.min(100, Math.max(0, Math.round((Number(goal.currentValue) / Number(goal.targetValue)) * 100)));
  }
  if (goal.steps && goal.steps.length > 0) {
    const done = goal.steps.filter((s) => s.done).length;
    return Math.round((done / goal.steps.length) * 100);
  }
  return 0;
};

// ============================================================================
// CUSTOM SVG VISUALIZATION COMPONENTS
// ============================================================================

const ProgressRing = ({ progress = 0, size = 56, strokeWidth = 5, color = '#3B82F6', trackColor = '#E2E8F0' }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (Math.min(100, Math.max(0, progress)) / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90 transform">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={trackColor}
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          fill="transparent"
          className="transition-all duration-700 ease-out"
        />
      </svg>
      <span className="absolute text-xs font-semibold text-slate-700">{progress}%</span>
    </div>
  );
};

const AxesRadarChart = ({ axisScores }) => {
  const size = 280;
  const center = size / 2;
  const maxRadius = 96;
  const levels = [0.25, 0.5, 0.75, 1];
  const count = AXES.length;

  const getPoint = (index, ratio) => {
    const angle = (Math.PI * 2 * index) / count - Math.PI / 2;
    const r = maxRadius * ratio;
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle)
    };
  };

  const polygonPoints = AXES.map((axis, i) => {
    const score = (axisScores[axis.id] || 0) / 100;
    const pt = getPoint(i, Math.max(0.12, score));
    return `${pt.x},${pt.y}`;
  }).join(' ');

  return (
    <div className="flex flex-col items-center justify-center">
      <svg viewBox={`0 0 ${size} ${size}`} className="w-full max-w-[290px] overflow-visible">
        <defs>
          <linearGradient id="radarFill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.35" />
            <stop offset="50%" stopColor="#6EE7B7" stopOpacity="0.30" />
            <stop offset="100%" stopColor="#F472B6" stopOpacity="0.35" />
          </linearGradient>
        </defs>

        {levels.map((lvl, idx) => {
          const pts = AXES.map((_, i) => {
            const p = getPoint(i, lvl);
            return `${p.x},${p.y}`;
          }).join(' ');
          return (
            <polygon
              key={idx}
              points={pts}
              fill="none"
              stroke="#E2E8F0"
              strokeWidth="1"
              strokeDasharray={idx === 3 ? 'none' : '3 3'}
            />
          );
        })}

        {AXES.map((axis, i) => {
          const end = getPoint(i, 1);
          const labelPt = getPoint(i, 1.24);
          return (
            <g key={axis.id}>
              <line
                x1={center}
                y1={center}
                x2={end.x}
                y2={end.y}
                stroke="#E2E8F0"
                strokeWidth="1"
              />
              <text
                x={labelPt.x}
                y={labelPt.y}
                textAnchor="middle"
                dominantBaseline="middle"
                className="fill-slate-600 text-[9.5px] font-medium"
              >
                {axis.shortName.split(' ')[0]}
              </text>
            </g>
          );
        })}

        <polygon
          points={polygonPoints}
          fill="url(#radarFill)"
          stroke="#3B82F6"
          strokeWidth="2"
          className="transition-all duration-700"
        />

        {AXES.map((axis, i) => {
          const score = (axisScores[axis.id] || 0) / 100;
          const pt = getPoint(i, Math.max(0.12, score));
          return (
            <circle
              key={axis.id}
              cx={pt.x}
              cy={pt.y}
              r="4"
              fill={axis.color}
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />
          );
        })}
      </svg>
    </div>
  );
};

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // Persistent State
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return { ...INITIAL_STATE, ...parsed };
      }
    } catch (e) {
      console.error('Erro ao carregar dados:', e);
    }
    return INITIAL_STATE;
  });

  // Navigation & Layout State
  const [activeRoute, setActiveRoute] = useState('painel-anual');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Login / Session State (allows locking/signing out and signing back in)
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    try {
      return localStorage.getItem(AUTH_SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [loginEmail, setLoginEmail] = useState(data.profile?.email || DEFAULT_LOGIN_USER);
  const [loginCode, setLoginCode] = useState('');
  const [showLoginCode, setShowLoginCode] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Shared Filter, Modal, Toast & Selection States
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [axisFilter, setAxisFilter] = useState('all');
  const [selectedMonth, setSelectedMonth] = useState('2027-03');
  const [modalState, setModalState] = useState({ type: null, payload: null });
  const [confirmDialog, setConfirmDialog] = useState(null);
  const [toasts, setToasts] = useState([]);

  // Page-specific States (hoisted to top level to obey Rules of Hooks across route changes)
  const [editingMotto, setEditingMotto] = useState(false);
  const [mottoDraft, setMottoDraft] = useState(data.profile.motto);
  const [axisGoalsTab, setAxisGoalsTab] = useState('anuais');

  const [visaoEditMode, setVisaoEditMode] = useState(false);
  const [visaoPeriodFilter, setVisaoPeriodFilter] = useState('all');
  const [visaoDashAxis, setVisaoDashAxis] = useState('all');

  const [planThemeInput, setPlanThemeInput] = useState('');
  const [planFocusAxisInput, setPlanFocusAxisInput] = useState('pessoal');
  const [planPrioritiesInput, setPlanPrioritiesInput] = useState(['', '', '']);
  const [planNotesInput, setPlanNotesInput] = useState('');

  const [settingsNameInput, setSettingsNameInput] = useState(data.profile.userName);
  const [settingsNicknameInput, setSettingsNicknameInput] = useState(data.profile.nickname || 'Iza');
  const [settingsMottoInput, setSettingsMottoInput] = useState(data.profile.motto);

  const [customCatName, setCustomCatName] = useState('');
  const [customCatAxis, setCustomCatAxis] = useState('pessoal');
  const [customCatColor, setCustomCatColor] = useState('#3B82F6');
  const [editingCatId, setEditingCatId] = useState(null);

  const backupFileInputRef = useRef(null);

  // Sync profile inputs when profile changes
  useEffect(() => {
    setMottoDraft(data.profile.motto);
    setSettingsNameInput(data.profile.userName);
    setSettingsNicknameInput(data.profile.nickname || 'Iza');
    setSettingsMottoInput(data.profile.motto);
  }, [data.profile.motto, data.profile.userName, data.profile.nickname]);

  // Sync monthly plan form inputs when selectedMonth changes
  useEffect(() => {
    const p = data.monthlyPlans[selectedMonth] || {
      theme: '',
      focusAxisId: 'pessoal',
      priorities: ['', '', ''],
      notes: ''
    };
    setPlanThemeInput(p.theme);
    setPlanFocusAxisInput(p.focusAxisId);
    setPlanPrioritiesInput(p.priorities?.length ? p.priorities : ['', '', '']);
    setPlanNotesInput(p.notes);
  }, [selectedMonth, data.monthlyPlans]);

  // Persist to localStorage automatically
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.error('Erro ao salvar dados:', e);
    }
  }, [data]);

  // Derived planner metrics across goals, habits, material goals, challenges, and finances
  const metrics = useMemo(() => {
    const activeGoals = (data.goals || []).filter((g) => g.status !== 'Arquivada');
    const completedGoals = activeGoals.filter(
      (g) => g.status === 'Concluída' || calculateGoalProgress(g) === 100
    );
    const avgGoalProgress =
      activeGoals.length > 0
        ? Math.round(
            activeGoals.reduce((acc, g) => acc + calculateGoalProgress(g), 0) / activeGoals.length
          )
        : 0;

    const activeHabits = (data.habits || []).filter((h) => h.status !== 'Arquivado');
    const avgHabitStreak =
      activeHabits.length > 0
        ? Math.round(
            activeHabits.reduce((acc, h) => acc + (Number(h.streak) || 0), 0) / activeHabits.length
          )
        : 0;

    const totalMaterialSaved = (data.materialGoals || []).reduce(
      (acc, m) => acc + (Number(m.savedValue) || 0),
      0
    );
    const totalMaterialTarget = (data.materialGoals || []).reduce(
      (acc, m) => acc + (Number(m.targetValue) || 0),
      0
    );
    const materialProgress =
      totalMaterialTarget > 0
        ? Math.min(100, Math.round((totalMaterialSaved / totalMaterialTarget) * 100))
        : 0;

    const activeChallenges = (data.challenges || []).filter((c) => !c.archived);
    const completedChallenges = activeChallenges.filter((c) => c.completed);

    const axisScores = {};
    AXES.forEach((axis) => {
      const aGoals = activeGoals.filter((g) => g.axisId === axis.id);
      const aHabits = activeHabits.filter((h) => h.axisId === axis.id);
      const aAchievements = (data.achievements || []).filter((a) => a.axisId === axis.id);

      const goalAvg =
        aGoals.length > 0
          ? aGoals.reduce((sum, g) => sum + calculateGoalProgress(g), 0) / aGoals.length
          : 50;
      const habitScore =
        aHabits.length > 0
          ? Math.min(100, (aHabits.filter((h) => h.status === 'Ativo').length / aHabits.length) * 100)
          : 50;
      const achBonus = Math.min(20, aAchievements.length * 7);

      axisScores[axis.id] = Math.min(100, Math.round(goalAvg * 0.65 + habitScore * 0.35 + achBonus * 0.25));
    });

    const incomeTotal = (data.financialTransactions || [])
      .filter((t) => t.type === 'receita')
      .reduce((sum, t) => sum + (Number(t.amount) || 0), 0);
    const investedTotal = (data.financialTransactions || [])
      .filter((t) => t.type === 'investimento')
      .reduce((sum, t) => sum + (Number(t.amount) || 0), 0);
    const expenseTotal = (data.financialTransactions || [])
      .filter((t) => t.type === 'despesa')
      .reduce((sum, t) => sum + (Number(t.amount) || 0), 0);

    return {
      avgGoalProgress,
      activeGoalsCount: activeGoals.length,
      completedGoalsCount: completedGoals.length,
      activeHabitsCount: activeHabits.length,
      avgHabitStreak,
      totalMaterialSaved,
      totalMaterialTarget,
      materialProgress,
      achievementsCount: (data.achievements || []).length,
      activeChallengesCount: activeChallenges.length,
      completedChallengesCount: completedChallenges.length,
      axisScores,
      incomeTotal,
      investedTotal,
      expenseTotal
    };
  }, [data]);

  // Reset local filters cleanly when navigating between pages
  const navigateTo = (routeId) => {
    setActiveRoute(routeId);
    setMobileMenuOpen(false);
    setSearchQuery('');
    setStatusFilter('all');
    setPriorityFilter('all');
    setAxisFilter('all');
    setAxisGoalsTab('anuais');
  };

  // Toast Notification Helper
  const notify = (message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  };

  // Confirmation Dialog Helper
  const askConfirm = ({ title, message, confirmLabel = 'Excluir', onConfirm }) => {
    setConfirmDialog({ title, message, confirmLabel, onConfirm });
  };

  const closeModal = () => setModalState({ type: null, payload: null });

  const completeLogin = (customNickname) => {
    try {
      localStorage.setItem(AUTH_SESSION_KEY, 'true');
    } catch (e) {
      console.error('Erro ao salvar sessão:', e);
    }
    if (customNickname && customNickname.trim()) {
      setData((prev) => ({
        ...prev,
        profile: {
          ...prev.profile,
          nickname: customNickname.trim()
        }
      }));
    }
    setLoginError('');
    setLoginCode('');
    setIsAuthenticated(true);
    notify(`Bem-vinda de volta, ${customNickname?.trim() || data.profile.nickname || 'Iza'}!`);
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const expectedEmail = (data.profile?.email || DEFAULT_LOGIN_USER).trim().toLowerCase();
    const expectedCode = String(data.profile?.accessCode || DEFAULT_LOGIN_PASS).trim();
    const typedEmail = loginEmail.trim().toLowerCase();
    const typedCode = loginCode.trim();

    if (!typedEmail) {
      setLoginError('Informe seu e-mail ou usuário para entrar.');
      return;
    }

    if (typedCode && typedCode !== expectedCode) {
      setLoginError(`Chave de acesso incorreta. Dica para 2027: "${expectedCode}".`);
      return;
    }

    const derivedName = typedEmail.includes('iza') || typedEmail.includes('monaliza')
      ? data.profile.nickname || 'Iza'
      : typedEmail.split('@')[0];

    if (typedEmail !== expectedEmail) {
      setData((prev) => ({
        ...prev,
        profile: {
          ...prev.profile,
          email: typedEmail,
          nickname: derivedName
        }
      }));
    }

    completeLogin(derivedName);
  };

  const handleLogout = () => {
    try {
      localStorage.removeItem(AUTH_SESSION_KEY);
    } catch (e) {
      console.error('Erro ao encerrar sessão:', e);
    }
    setMobileMenuOpen(false);
    setIsAuthenticated(false);
    notify('Sessão encerrada com segurança.');
  };

  // ==========================================================================
  // CRUD & INTERACTIVE MUTATION HANDLERS
  // ==========================================================================

  const saveGoal = (goalForm) => {
    setData((prev) => {
      const exists = (prev.goals || []).some((g) => g.id === goalForm.id);
      const normalized = {
        ...goalForm,
        horizon: goalForm.horizon || 'anuais',
        targetValue: Number(goalForm.targetValue) || 100,
        currentValue: Number(goalForm.currentValue) || 0,
        steps: Array.isArray(goalForm.steps) ? goalForm.steps : []
      };
      const nextGoals = exists
        ? prev.goals.map((g) => (g.id === goalForm.id ? normalized : g))
        : [{ ...normalized, id: `goal-${Date.now()}`, createdAt: new Date().toISOString().slice(0, 10) }, ...prev.goals];
      return { ...prev, goals: nextGoals };
    });
    closeModal();
    notify('Meta salva com sucesso!');
  };

  const toggleGoalStep = (goalId, stepId) => {
    setData((prev) => ({
      ...prev,
      goals: prev.goals.map((g) => {
        if (g.id !== goalId) return g;
        const nextSteps = (g.steps || []).map((s) => (s.id === stepId ? { ...s, done: !s.done } : s));
        let nextCurrent = g.currentValue;
        if (g.unit === '%' && nextSteps.length > 0) {
          const doneCount = nextSteps.filter((s) => s.done).length;
          nextCurrent = Math.round((doneCount / nextSteps.length) * (Number(g.targetValue) || 100));
        }
        return { ...g, steps: nextSteps, currentValue: nextCurrent };
      })
    }));
    notify('Etapa da meta atualizada!');
  };

  const archiveGoal = (goalId) => {
    setData((prev) => ({
      ...prev,
      goals: prev.goals.map((g) =>
        g.id === goalId ? { ...g, status: g.status === 'Arquivada' ? 'Em andamento' : 'Arquivada' } : g
      )
    }));
    notify('Status de arquivamento atualizado.');
  };

  const deleteGoal = (goalId) => {
    askConfirm({
      title: 'Excluir Meta',
      message: 'Tem certeza de que deseja excluir esta meta permanentemente?',
      confirmLabel: 'Excluir',
      onConfirm: () => {
        setData((prev) => ({ ...prev, goals: prev.goals.filter((g) => g.id !== goalId) }));
        setConfirmDialog(null);
        notify('Meta excluída.');
      }
    });
  };

  const saveHabit = (habitForm) => {
    setData((prev) => {
      const exists = (prev.habits || []).some((h) => h.id === habitForm.id);
      const normalized = {
        ...habitForm,
        targetPerWeek: Number(habitForm.targetPerWeek) || 1,
        streak: Number(habitForm.streak) || 0,
        plannedDays: Array.isArray(habitForm.plannedDays) ? habitForm.plannedDays : ['seg'],
        completedDates: Array.isArray(habitForm.completedDates) ? habitForm.completedDates : []
      };
      const nextHabits = exists
        ? prev.habits.map((h) => (h.id === habitForm.id ? normalized : h))
        : [{ ...normalized, id: `hab-${Date.now()}` }, ...prev.habits];
      return { ...prev, habits: nextHabits };
    });
    closeModal();
    notify('Hábito salvo com sucesso!');
  };

  const toggleHabitDate = (habitId, dateStr) => {
    setData((prev) => ({
      ...prev,
      habits: prev.habits.map((h) => {
        if (h.id !== habitId) return h;
        const current = h.completedDates || [];
        const alreadyDone = current.includes(dateStr);
        const nextDates = alreadyDone ? current.filter((d) => d !== dateStr) : [...current, dateStr];
        const nextStreak = Math.max(0, (Number(h.streak) || 0) + (alreadyDone ? -1 : 1));
        return { ...h, completedDates: nextDates, streak: nextStreak };
      })
    }));
    notify('Registro do hábito atualizado!');
  };

  const toggleHabitPause = (habitId) => {
    setData((prev) => ({
      ...prev,
      habits: prev.habits.map((h) =>
        h.id === habitId ? { ...h, status: h.status === 'Pausado' ? 'Ativo' : 'Pausado' } : h
      )
    }));
    notify('Status do hábito atualizado.');
  };

  const archiveHabit = (habitId) => {
    setData((prev) => ({
      ...prev,
      habits: prev.habits.map((h) =>
        h.id === habitId ? { ...h, status: h.status === 'Arquivado' ? 'Ativo' : 'Arquivado' } : h
      )
    }));
    notify('Hábito arquivado.');
  };

  const deleteHabit = (habitId) => {
    askConfirm({
      title: 'Excluir Hábito',
      message: 'Deseja remover este hábito e seu histórico de marcações?',
      confirmLabel: 'Excluir',
      onConfirm: () => {
        setData((prev) => ({ ...prev, habits: prev.habits.filter((h) => h.id !== habitId) }));
        setConfirmDialog(null);
        notify('Hábito excluído.');
      }
    });
  };

  const saveAchievement = (achForm) => {
    setData((prev) => {
      const exists = (prev.achievements || []).some((a) => a.id === achForm.id);
      const nextAchievements = exists
        ? prev.achievements.map((a) => (a.id === achForm.id ? achForm : a))
        : [{ ...achForm, id: `ach-${Date.now()}` }, ...prev.achievements];
      return { ...prev, achievements: nextAchievements };
    });
    closeModal();
    notify('Realização salva no diário!');
  };

  const deleteAchievement = (achId) => {
    askConfirm({
      title: 'Excluir Realização',
      message: 'Deseja excluir este registro do Diário de Realizações?',
      confirmLabel: 'Excluir',
      onConfirm: () => {
        setData((prev) => ({ ...prev, achievements: prev.achievements.filter((a) => a.id !== achId) }));
        setConfirmDialog(null);
        notify('Realização removida.');
      }
    });
  };

  const saveMaterialGoal = (matForm) => {
    setData((prev) => {
      const exists = (prev.materialGoals || []).some((m) => m.id === matForm.id);
      const normalized = {
        ...matForm,
        targetValue: Number(matForm.targetValue) || 0,
        savedValue: Number(matForm.savedValue) || 0,
        transactions: Array.isArray(matForm.transactions) ? matForm.transactions : []
      };
      const nextMaterials = exists
        ? prev.materialGoals.map((m) => (m.id === matForm.id ? normalized : m))
        : [{ ...normalized, id: `mat-${Date.now()}` }, ...prev.materialGoals];
      return { ...prev, materialGoals: nextMaterials };
    });
    closeModal();
    notify('Objetivo material salvo!');
  };

  const addMaterialTransaction = (matId, txForm) => {
    const delta = txForm.kind === 'retirada' ? -Math.abs(Number(txForm.amount) || 0) : Math.abs(Number(txForm.amount) || 0);
    setData((prev) => {
      const nextMaterials = prev.materialGoals.map((m) => {
        if (m.id !== matId) return m;
        const nextSaved = Math.max(0, (Number(m.savedValue) || 0) + delta);
        const nextStatus = nextSaved >= (Number(m.targetValue) || 0) && m.targetValue > 0 ? 'Concluído' : m.status;
        const nextTx = [
          {
            id: `tx-${Date.now()}`,
            date: txForm.date || new Date().toISOString().slice(0, 10),
            amount: delta,
            note: txForm.note || (delta >= 0 ? 'Aporte registrado' : 'Retirada registrada')
          },
          ...(m.transactions || [])
        ];
        return { ...m, savedValue: nextSaved, status: nextStatus, transactions: nextTx };
      });
      const updatedMat = nextMaterials.find((item) => item.id === matId) || null;
      if (updatedMat) {
        setModalState({ type: 'material-tx', payload: updatedMat });
      }
      return { ...prev, materialGoals: nextMaterials };
    });
    notify('Movimentação registrada!');
  };

  const deleteMaterialGoal = (matId) => {
    askConfirm({
      title: 'Excluir Objetivo Material',
      message: 'Deseja excluir este objetivo material e seu histórico de movimentações?',
      confirmLabel: 'Excluir',
      onConfirm: () => {
        setData((prev) => ({ ...prev, materialGoals: prev.materialGoals.filter((m) => m.id !== matId) }));
        setConfirmDialog(null);
        notify('Objetivo material excluído.');
      }
    });
  };

  const saveChallenge = (chForm) => {
    setData((prev) => {
      const exists = (prev.challenges || []).some((c) => c.id === chForm.id);
      const nextChallenges = exists
        ? prev.challenges.map((c) => (c.id === chForm.id ? chForm : c))
        : [
            {
              ...chForm,
              id: `ch-${Date.now()}`,
              completed: false,
              archived: false,
              order: (prev.challenges?.length || 0) + 1
            },
            ...prev.challenges
          ];
      return { ...prev, challenges: nextChallenges };
    });
    closeModal();
    notify('Desafio salvo!');
  };

  const toggleChallengeComplete = (chId) => {
    setData((prev) => ({
      ...prev,
      challenges: prev.challenges.map((c) => (c.id === chId ? { ...c, completed: !c.completed } : c))
    }));
    notify('Status do desafio atualizado!');
  };

  const moveChallengeOrder = (chId, direction) => {
    setData((prev) => {
      const list = [...prev.challenges];
      const idx = list.findIndex((c) => c.id === chId);
      if (idx < 0) return prev;
      const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
      if (targetIdx < 0 || targetIdx >= list.length) return prev;
      [list[idx], list[targetIdx]] = [list[targetIdx], list[idx]];
      return { ...prev, challenges: list };
    });
  };

  const archiveChallenge = (chId) => {
    setData((prev) => ({
      ...prev,
      challenges: prev.challenges.map((c) => (c.id === chId ? { ...c, archived: !c.archived } : c))
    }));
    notify('Arquivamento do desafio atualizado.');
  };

  const deleteChallenge = (chId) => {
    askConfirm({
      title: 'Excluir Desafio',
      message: 'Deseja excluir este desafio permanentemente?',
      confirmLabel: 'Excluir',
      onConfirm: () => {
        setData((prev) => ({ ...prev, challenges: prev.challenges.filter((c) => c.id !== chId) }));
        setConfirmDialog(null);
        notify('Desafio excluído.');
      }
    });
  };

  const saveReview = (revForm) => {
    setData((prev) => {
      const exists = (prev.reviews || []).some((r) => r.id === revForm.id);
      const normalized = { ...revForm, moodScore: Number(revForm.moodScore) || 8 };
      const nextReviews = exists
        ? prev.reviews.map((r) => (r.id === revForm.id ? normalized : r))
        : [{ ...normalized, id: `rev-${Date.now()}` }, ...prev.reviews];
      return { ...prev, reviews: nextReviews };
    });
    closeModal();
    notify('Revisão salva com sucesso!');
  };

  const deleteReview = (revId) => {
    askConfirm({
      title: 'Excluir Revisão',
      message: 'Deseja excluir esta revisão?',
      confirmLabel: 'Excluir',
      onConfirm: () => {
        setData((prev) => ({ ...prev, reviews: prev.reviews.filter((r) => r.id !== revId) }));
        setConfirmDialog(null);
        notify('Revisão excluída.');
      }
    });
  };

  const saveFinancialTx = (txForm) => {
    setData((prev) => {
      const exists = (prev.financialTransactions || []).some((t) => t.id === txForm.id);
      const normalized = { ...txForm, amount: Number(txForm.amount) || 0 };
      const nextTx = exists
        ? prev.financialTransactions.map((t) => (t.id === txForm.id ? normalized : t))
        : [{ ...normalized, id: `fin-${Date.now()}` }, ...prev.financialTransactions];
      return { ...prev, financialTransactions: nextTx };
    });
    closeModal();
    notify('Lançamento financeiro salvo!');
  };

  const deleteFinancialTx = (txId) => {
    askConfirm({
      title: 'Excluir Lançamento',
      message: 'Deseja excluir esta movimentação financeira?',
      confirmLabel: 'Excluir',
      onConfirm: () => {
        setData((prev) => ({
          ...prev,
          financialTransactions: prev.financialTransactions.filter((t) => t.id !== txId)
        }));
        setConfirmDialog(null);
        notify('Lançamento excluído.');
      }
    });
  };

  const saveCategory = (catForm) => {
    setData((prev) => {
      const exists = catForm.id && (prev.categories || []).some((c) => c.id === catForm.id);
      const nextCats = exists
        ? prev.categories.map((c) => (c.id === catForm.id ? catForm : c))
        : [...prev.categories, { ...catForm, id: `cat-${Date.now()}` }];
      return { ...prev, categories: nextCats };
    });
    notify('Categoria salva!');
  };

  const deleteCategory = (catId) => {
    setData((prev) => ({
      ...prev,
      categories: prev.categories.filter((c) => c.id !== catId)
    }));
    notify('Categoria removida.');
  };

  const toggleWidgetVisibility = (widgetId) => {
    setData((prev) => ({
      ...prev,
      dashboardConfig: {
        ...prev.dashboardConfig,
        widgets: prev.dashboardConfig.widgets.map((w) =>
          w.id === widgetId ? { ...w, visible: !w.visible } : w
        )
      }
    }));
    notify('Visibilidade do bloco atualizada.');
  };

  const moveWidgetOrder = (widgetId, direction) => {
    setData((prev) => {
      const sorted = [...prev.dashboardConfig.widgets].sort((a, b) => (a.order || 0) - (b.order || 0));
      const idx = sorted.findIndex((w) => w.id === widgetId);
      if (idx < 0) return prev;
      const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
      if (targetIdx < 0 || targetIdx >= sorted.length) return prev;
      [sorted[idx], sorted[targetIdx]] = [sorted[targetIdx], sorted[idx]];
      const reordered = sorted.map((w, i) => ({ ...w, order: i + 1 }));
      return {
        ...prev,
        dashboardConfig: { ...prev.dashboardConfig, widgets: reordered }
      };
    });
  };

  // ==========================================================================
  // SHARED UI & CARD COMPONENTS
  // ==========================================================================

  const AxisBadge = ({ axisId }) => {
    const axis = getAxisById(axisId);
    return (
      <span
        className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
        style={{ backgroundColor: axis.bgSoft, color: axis.textDark }}
      >
        <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: axis.color }} />
        {axis.shortName}
      </span>
    );
  };

  const PriorityBadge = ({ priority }) => {
    const styles = {
      Alta: 'bg-rose-50 text-rose-700 ring-rose-200',
      Média: 'bg-amber-50 text-amber-700 ring-amber-200',
      Baixa: 'bg-sky-50 text-sky-700 ring-sky-200'
    };
    return (
      <span
        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 ring-inset ${
          styles[priority] || 'bg-slate-100 text-slate-600 ring-slate-200'
        }`}
      >
        {priority || 'Média'}
      </span>
    );
  };

  const PageHeader = ({ badge, title, subtitle, actionLabel, onAction, extraRight }) => (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {badge && (
          <span className="inline-flex items-center rounded-full bg-sky-50 px-3 py-1 text-[11px] font-semibold text-sky-700 ring-1 ring-inset ring-sky-200/70">
            {badge}
          </span>
        )}
        <h1 className="mt-2 font-serif text-2xl font-bold tracking-tight text-slate-800 sm:text-3xl">
          {title}
        </h1>
        {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
      </div>
      <div className="flex flex-wrap items-center gap-2.5">
        {extraRight}
        {actionLabel && onAction && (
          <button
            type="button"
            onClick={onAction}
            className="inline-flex items-center gap-2 rounded-xl bg-slate-800 px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-slate-700"
          >
            <Plus className="h-4 w-4" />
            {actionLabel}
          </button>
        )}
      </div>
    </div>
  );

  const FilterToolbar = ({
    showSearch = true,
    showStatus = true,
    statusOptions = ['all', 'Em andamento', 'Concluída', 'Arquivada'],
    showPriority = false,
    showAxis = false,
    placeholder = 'Pesquisar...'
  }) => {
    const searchIcon = <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />;

    return (
      <div className="mb-5 flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200/80 bg-white p-3.5 text-xs">
        {showSearch && (
          <div className="relative min-w-[200px] flex-1">
            {searchIcon}
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={placeholder}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2 pl-8 pr-3 text-xs text-slate-800 focus:bg-white focus:outline-none"
            />
          </div>
        )}

        {showStatus && (
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs font-medium text-slate-700"
          >
            {statusOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt === 'all' ? 'Todos os status' : opt}
              </option>
            ))}
          </select>
        )}

        {showPriority && (
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs font-medium text-slate-700"
          >
            <option value="all">Todas prioridades</option>
            <option value="Alta">Alta</option>
            <option value="Média">Média</option>
            <option value="Baixa">Baixa</option>
          </select>
        )}

        {showAxis && (
          <select
            value={axisFilter}
            onChange={(e) => setAxisFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs font-medium text-slate-700"
          >
            <option value="all">Todos os eixos</option>
            {AXES.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name}
              </option>
            ))}
          </select>
        )}
      </div>
    );
  };

  // ==========================================================================
  // MODAL FORM COMPONENTS
  // ==========================================================================

  const GoalFormModal = ({ initial }) => {
    const [form, setForm] = useState({
      id: initial?.id || '',
      title: initial?.title || '',
      description: initial?.description || '',
      axisId: initial?.axisId || 'pessoal',
      horizon: initial?.horizon || 'anuais',
      categoryId: initial?.categoryId || (data.categories[0]?.id ?? ''),
      deadline: initial?.deadline || '2027-12-31',
      targetValue: initial?.targetValue ?? 100,
      currentValue: initial?.currentValue ?? 0,
      unit: initial?.unit || '%',
      priority: initial?.priority || 'Média',
      status: initial?.status || 'Em andamento',
      steps: Array.isArray(initial?.steps) ? initial.steps : []
    });
    const [newStepTitle, setNewStepTitle] = useState('');

    const handleAddStep = () => {
      if (!newStepTitle.trim()) return;
      setForm((prev) => ({
        ...prev,
        steps: [...prev.steps, { id: `st-${Date.now()}`, title: newStepTitle.trim(), done: false }]
      }));
      setNewStepTitle('');
    };

    const handleSubmit = (e) => {
      e.preventDefault();
      if (!form.title.trim()) {
        notify('Informe o título da meta.', 'error');
        return;
      }
      saveGoal(form);
    };

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-xs">
        <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-serif text-lg font-bold text-slate-800">
              {initial?.id ? 'Editar Meta' : 'Nova Meta 2027'}
            </h2>
            <button type="button" onClick={closeModal} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100">
              <X className="h-4 w-4" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
            <div>
              <label className="mb-1 block font-medium text-slate-600">Nome da Meta</label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-slate-800"
              />
            </div>

            <div>
              <label className="mb-1 block font-medium text-slate-600">Descrição</label>
              <textarea
                rows={2}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-slate-800"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block font-medium text-slate-600">Eixo</label>
                <select
                  value={form.axisId}
                  onChange={(e) => setForm({ ...form, axisId: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                >
                  {AXES.map((a) => (
                    <option key={a.id} value={a.id}>{a.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block font-medium text-slate-600">Aba / Horizonte</label>
                <select
                  value={form.horizon}
                  onChange={(e) => setForm({ ...form, horizon: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                >
                  <option value="anuais">Metas Anuais 2027</option>
                  <option value="trimestrais">Metas Trimestrais</option>
                  <option value="curto-prazo">Metas de Curto Prazo</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="mb-1 block font-medium text-slate-600">Atual</label>
                <input
                  type="number"
                  value={form.currentValue}
                  onChange={(e) => setForm({ ...form, currentValue: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                />
              </div>
              <div>
                <label className="mb-1 block font-medium text-slate-600">Alvo</label>
                <input
                  type="number"
                  value={form.targetValue}
                  onChange={(e) => setForm({ ...form, targetValue: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                />
              </div>
              <div>
                <label className="mb-1 block font-medium text-slate-600">Unidade</label>
                <input
                  type="text"
                  value={form.unit}
                  onChange={(e) => setForm({ ...form, unit: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="mb-1 block font-medium text-slate-600">Prioridade</label>
                <select
                  value={form.priority}
                  onChange={(e) => setForm({ ...form, priority: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                >
                  <option value="Alta">Alta</option>
                  <option value="Média">Média</option>
                  <option value="Baixa">Baixa</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block font-medium text-slate-600">Status</label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                >
                  <option value="Em andamento">Em andamento</option>
                  <option value="Concluída">Concluída</option>
                  <option value="Arquivada">Arquivada</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block font-medium text-slate-600">Prazo</label>
                <input
                  type="date"
                  value={form.deadline}
                  onChange={(e) => setForm({ ...form, deadline: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block font-medium text-slate-600">Etapas</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newStepTitle}
                  onChange={(e) => setNewStepTitle(e.target.value)}
                  placeholder="Nova etapa..."
                  className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                />
                <button
                  type="button"
                  onClick={handleAddStep}
                  className="rounded-xl bg-slate-100 px-3.5 py-2 font-semibold text-slate-700 hover:bg-slate-200"
                >
                  Adicionar
                </button>
              </div>
              {form.steps.length > 0 && (
                <div className="mt-2 space-y-1.5">
                  {form.steps.map((st) => (
                    <div key={st.id} className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-1.5">
                      <span>{st.title}</span>
                      <button
                        type="button"
                        onClick={() => setForm({ ...form, steps: form.steps.filter((s) => s.id !== st.id) })}
                        className="text-rose-500 hover:text-rose-700"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex justify-end gap-2 pt-3">
              <button type="button" onClick={closeModal} className="rounded-xl border border-slate-200 px-4 py-2 text-slate-600">
                Cancelar
              </button>
              <button type="submit" className="rounded-xl bg-slate-800 px-5 py-2 font-semibold text-white">
                Salvar Meta
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  const HabitFormModal = ({ initial }) => {
    const [form, setForm] = useState({
      id: initial?.id || '',
      name: initial?.name || '',
      axisId: initial?.axisId || 'saude',
      frequencyType: initial?.frequencyType || 'Diário',
      targetPerWeek: initial?.targetPerWeek ?? 5,
      plannedDays: Array.isArray(initial?.plannedDays) ? initial.plannedDays : ['seg', 'qua', 'sex'],
      status: initial?.status || 'Ativo',
      streak: initial?.streak ?? 0,
      completedDates: Array.isArray(initial?.completedDates) ? initial.completedDates : []
    });

    const toggleDay = (dayId) => {
      setForm((prev) => ({
        ...prev,
        plannedDays: prev.plannedDays.includes(dayId)
          ? prev.plannedDays.filter((d) => d !== dayId)
          : [...prev.plannedDays, dayId]
      }));
    };

    const handleSubmit = (e) => {
      e.preventDefault();
      if (!form.name.trim()) {
        notify('Informe o nome do hábito.', 'error');
        return;
      }
      saveHabit(form);
    };

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-xs">
        <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-serif text-lg font-bold text-slate-800">
              {initial?.id ? 'Editar Hábito' : 'Novo Hábito'}
            </h2>
            <button type="button" onClick={closeModal} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100">
              <X className="h-4 w-4" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
            <div>
              <label className="mb-1 block font-medium text-slate-600">Nome do Hábito</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-slate-800"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block font-medium text-slate-600">Eixo</label>
                <select
                  value={form.axisId}
                  onChange={(e) => setForm({ ...form, axisId: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                >
                  {AXES.map((a) => (
                    <option key={a.id} value={a.id}>{a.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block font-medium text-slate-600">Frequência</label>
                <input
                  type="text"
                  value={form.frequencyType}
                  onChange={(e) => setForm({ ...form, frequencyType: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block font-medium text-slate-600">Dias Planejados</label>
              <div className="flex flex-wrap gap-1.5">
                {WEEKDAYS.map((wd) => {
                  const active = form.plannedDays.includes(wd.id);
                  return (
                    <button
                      key={wd.id}
                      type="button"
                      onClick={() => toggleDay(wd.id)}
                      className={`rounded-xl px-2.5 py-1.5 font-semibold ${
                        active ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {wd.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3">
              <button type="button" onClick={closeModal} className="rounded-xl border border-slate-200 px-4 py-2 text-slate-600">
                Cancelar
              </button>
              <button type="submit" className="rounded-xl bg-slate-800 px-5 py-2 font-semibold text-white">
                Salvar Hábito
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  const AchievementFormModal = ({ initial }) => {
    const [form, setForm] = useState({
      id: initial?.id || '',
      title: initial?.title || '',
      description: initial?.description || '',
      date: initial?.date || new Date().toISOString().slice(0, 10),
      axisId: initial?.axisId || 'pessoal',
      tag: initial?.tag || 'Conquista'
    });

    const handleSubmit = (e) => {
      e.preventDefault();
      if (!form.title.trim()) {
        notify('Informe o título da realização.', 'error');
        return;
      }
      saveAchievement(form);
    };

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-xs">
        <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-serif text-lg font-bold text-slate-800">
              {initial?.id ? 'Editar Realização' : 'Nova Realização'}
            </h2>
            <button type="button" onClick={closeModal} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100">
              <X className="h-4 w-4" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
            <div>
              <label className="mb-1 block font-medium text-slate-600">Título</label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-slate-800"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block font-medium text-slate-600">Data</label>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                />
              </div>
              <div>
                <label className="mb-1 block font-medium text-slate-600">Eixo</label>
                <select
                  value={form.axisId}
                  onChange={(e) => setForm({ ...form, axisId: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                >
                  {AXES.map((a) => (
                    <option key={a.id} value={a.id}>{a.name}</option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label className="mb-1 block font-medium text-slate-600">Tag</label>
              <input
                type="text"
                value={form.tag}
                onChange={(e) => setForm({ ...form, tag: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-slate-800"
              />
            </div>
            <div>
              <label className="mb-1 block font-medium text-slate-600">Descrição / Reflexão</label>
              <textarea
                rows={3}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-slate-800"
              />
            </div>
            <div className="flex justify-end gap-2 pt-3">
              <button type="button" onClick={closeModal} className="rounded-xl border border-slate-200 px-4 py-2 text-slate-600">
                Cancelar
              </button>
              <button type="submit" className="rounded-xl bg-slate-800 px-5 py-2 font-semibold text-white">
                Salvar
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  const MaterialFormModal = ({ initial }) => {
    const [form, setForm] = useState({
      id: initial?.id || '',
      name: initial?.name || '',
      description: initial?.description || '',
      targetValue: initial?.targetValue ?? 5000,
      savedValue: initial?.savedValue ?? 0,
      deadline: initial?.deadline || '2027-12-01',
      priority: initial?.priority || 'Média',
      status: initial?.status || 'Em andamento',
      axisId: initial?.axisId || 'experiencias',
      transactions: Array.isArray(initial?.transactions) ? initial.transactions : []
    });

    const handleSubmit = (e) => {
      e.preventDefault();
      if (!form.name.trim()) {
        notify('Informe o nome do objetivo material.', 'error');
        return;
      }
      saveMaterialGoal(form);
    };

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-xs">
        <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-serif text-lg font-bold text-slate-800">
              {initial?.id ? 'Editar Objetivo Material' : 'Novo Objetivo Material'}
            </h2>
            <button type="button" onClick={closeModal} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100">
              <X className="h-4 w-4" />
            </button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
            <div>
              <label className="mb-1 block font-medium text-slate-600">Nome</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-slate-800"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block font-medium text-slate-600">Valor Guardado (R$)</label>
                <input
                  type="number"
                  value={form.savedValue}
                  onChange={(e) => setForm({ ...form, savedValue: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                />
              </div>
              <div>
                <label className="mb-1 block font-medium text-slate-600">Valor Desejado (R$)</label>
                <input
                  type="number"
                  value={form.targetValue}
                  onChange={(e) => setForm({ ...form, targetValue: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block font-medium text-slate-600">Prioridade</label>
                <select
                  value={form.priority}
                  onChange={(e) => setForm({ ...form, priority: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                >
                  <option value="Alta">Alta</option>
                  <option value="Média">Média</option>
                  <option value="Baixa">Baixa</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block font-medium text-slate-600">Prazo</label>
                <input
                  type="date"
                  value={form.deadline}
                  onChange={(e) => setForm({ ...form, deadline: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                />
              </div>
            </div>
            <div>
              <label className="mb-1 block font-medium text-slate-600">Descrição</label>
              <textarea
                rows={2}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-slate-800"
              />
            </div>
            <div className="flex justify-end gap-2 pt-3">
              <button type="button" onClick={closeModal} className="rounded-xl border border-slate-200 px-4 py-2 text-slate-600">
                Cancelar
              </button>
              <button type="submit" className="rounded-xl bg-slate-800 px-5 py-2 font-semibold text-white">
                Salvar
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  const MaterialTransactionsModal = ({ mat }) => {
    const currentMat = data.materialGoals.find((m) => m.id === mat?.id) || mat;
    const [txForm, setTxForm] = useState({
      kind: 'aporte',
      amount: '',
      date: new Date().toISOString().slice(0, 10),
      note: ''
    });

    const handleSubmit = (e) => {
      e.preventDefault();
      if (!txForm.amount || Number(txForm.amount) <= 0) {
        notify('Informe um valor maior que zero.', 'error');
        return;
      }
      addMaterialTransaction(currentMat.id, txForm);
      setTxForm((prev) => ({ ...prev, amount: '', note: '' }));
    };

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-xs">
        <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="font-serif text-lg font-bold text-slate-800">{currentMat?.name}</h2>
              <p className="text-xs text-slate-500">
                Guardado: <strong>{formatCurrency(currentMat?.savedValue)}</strong> / {formatCurrency(currentMat?.targetValue)}
              </p>
            </div>
            <button type="button" onClick={closeModal} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100">
              <X className="h-4 w-4" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mb-5 space-y-2.5 rounded-2xl bg-slate-50 p-3.5 text-xs">
            <div className="grid grid-cols-2 gap-2">
              <select
                value={txForm.kind}
                onChange={(e) => setTxForm({ ...txForm, kind: e.target.value })}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2"
              >
                <option value="aporte">Aporte (+)</option>
                <option value="retirada">Retirada (-)</option>
              </select>
              <input
                type="number"
                step="0.01"
                value={txForm.amount}
                onChange={(e) => setTxForm({ ...txForm, amount: e.target.value })}
                placeholder="Valor R$"
                className="rounded-xl border border-slate-200 bg-white px-3 py-2"
              />
            </div>
            <input
              type="text"
              value={txForm.note}
              onChange={(e) => setTxForm({ ...txForm, note: e.target.value })}
              placeholder="Observação..."
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2"
            />
            <button type="submit" className="w-full rounded-xl bg-slate-800 py-2 font-semibold text-white">
              Registrar Movimentação
            </button>
          </form>

          <div className="space-y-2 text-xs">
            {(currentMat?.transactions || []).map((t) => (
              <div key={t.id} className="flex items-center justify-between rounded-xl border border-slate-100 px-3 py-2">
                <div>
                  <p className="font-semibold text-slate-800">{t.note}</p>
                  <p className="text-[11px] text-slate-400">{formatDateBR(t.date)}</p>
                </div>
                <span className={`font-bold ${Number(t.amount) >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {Number(t.amount) >= 0 ? '+' : ''}
                  {formatCurrency(t.amount)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const ChallengeFormModal = ({ initial }) => {
    const [form, setForm] = useState({
      id: initial?.id || '',
      title: initial?.title || '',
      description: initial?.description || '',
      month: initial?.month || '2027-03',
      deadline: initial?.deadline || '2027-03-31',
      axisId: initial?.axisId || 'saude',
      completed: Boolean(initial?.completed),
      archived: Boolean(initial?.archived)
    });

    const handleSubmit = (e) => {
      e.preventDefault();
      if (!form.title.trim()) {
        notify('Informe o título do desafio.', 'error');
        return;
      }
      saveChallenge(form);
    };

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-xs">
        <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-serif text-lg font-bold text-slate-800">
              {initial?.id ? 'Editar Desafio' : 'Novo Desafio'}
            </h2>
            <button type="button" onClick={closeModal} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100">
              <X className="h-4 w-4" />
            </button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
            <div>
              <label className="mb-1 block font-medium text-slate-600">Título do Desafio</label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-slate-800"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block font-medium text-slate-600">Eixo</label>
                <select
                  value={form.axisId}
                  onChange={(e) => setForm({ ...form, axisId: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                >
                  {AXES.map((a) => (
                    <option key={a.id} value={a.id}>{a.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block font-medium text-slate-600">Prazo</label>
                <input
                  type="date"
                  value={form.deadline}
                  onChange={(e) => setForm({ ...form, deadline: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                />
              </div>
            </div>
            <div>
              <label className="mb-1 block font-medium text-slate-600">Descrição</label>
              <textarea
                rows={2}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-slate-800"
              />
            </div>
            <div className="flex justify-end gap-2 pt-3">
              <button type="button" onClick={closeModal} className="rounded-xl border border-slate-200 px-4 py-2 text-slate-600">
                Cancelar
              </button>
              <button type="submit" className="rounded-xl bg-slate-800 px-5 py-2 font-semibold text-white">
                Salvar
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  const ReviewFormModal = ({ initial }) => {
    const [form, setForm] = useState({
      id: initial?.id || '',
      type: initial?.type || 'quinzenal',
      periodLabel: initial?.periodLabel || '',
      date: initial?.date || new Date().toISOString().slice(0, 10),
      wins: initial?.wins || '',
      bottlenecks: initial?.bottlenecks || '',
      adjustments: initial?.adjustments || '',
      moodScore: initial?.moodScore ?? 8
    });

    const handleSubmit = (e) => {
      e.preventDefault();
      if (!form.periodLabel.trim() || !form.wins.trim()) {
        notify('Preencha o período e as vitórias.', 'error');
        return;
      }
      saveReview(form);
    };

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-xs">
        <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-serif text-lg font-bold text-slate-800">
              {initial?.id ? 'Editar Revisão' : 'Nova Revisão'}
            </h2>
            <button type="button" onClick={closeModal} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100">
              <X className="h-4 w-4" />
            </button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-3 text-xs">
            <div>
              <label className="mb-1 block font-medium text-slate-600">Período</label>
              <input
                type="text"
                required
                value={form.periodLabel}
                onChange={(e) => setForm({ ...form, periodLabel: e.target.value })}
                placeholder="Ex: 2ª Quinzena de Março 2027"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-slate-800"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block font-medium text-slate-600">Data</label>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                />
              </div>
              <div>
                <label className="mb-1 block font-medium text-slate-600">Nota de Energia (1-10)</label>
                <input
                  type="number"
                  min={1}
                  max={10}
                  value={form.moodScore}
                  onChange={(e) => setForm({ ...form, moodScore: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                />
              </div>
            </div>
            <div>
              <label className="mb-1 block font-medium text-slate-600">Vitórias</label>
              <textarea
                rows={2}
                required
                value={form.wins}
                onChange={(e) => setForm({ ...form, wins: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-slate-800"
              />
            </div>
            <div>
              <label className="mb-1 block font-medium text-slate-600">Gargalos</label>
              <textarea
                rows={2}
                value={form.bottlenecks}
                onChange={(e) => setForm({ ...form, bottlenecks: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-slate-800"
              />
            </div>
            <div>
              <label className="mb-1 block font-medium text-slate-600">Ajustes para o Próximo Ciclo</label>
              <textarea
                rows={2}
                value={form.adjustments}
                onChange={(e) => setForm({ ...form, adjustments: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-slate-800"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={closeModal} className="rounded-xl border border-slate-200 px-4 py-2 text-slate-600">
                Cancelar
              </button>
              <button type="submit" className="rounded-xl bg-slate-800 px-5 py-2 font-semibold text-white">
                Salvar
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  const FinancialFormModal = ({ initial }) => {
    const [form, setForm] = useState({
      id: initial?.id || '',
      date: initial?.date || new Date().toISOString().slice(0, 10),
      description: initial?.description || '',
      amount: initial?.amount ?? '',
      type: initial?.type || 'despesa',
      category: initial?.category || 'Essenciais'
    });

    const handleSubmit = (e) => {
      e.preventDefault();
      if (!form.description.trim() || !form.amount) {
        notify('Preencha descrição e valor.', 'error');
        return;
      }
      saveFinancialTx(form);
    };

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-xs">
        <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-serif text-lg font-bold text-slate-800">
              {initial?.id ? 'Editar Lançamento' : 'Novo Lançamento Financeiro'}
            </h2>
            <button type="button" onClick={closeModal} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100">
              <X className="h-4 w-4" />
            </button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-3 text-xs">
            <div>
              <label className="mb-1 block font-medium text-slate-600">Descrição</label>
              <input
                type="text"
                required
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-slate-800"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block font-medium text-slate-600">Tipo</label>
                <select
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                >
                  <option value="receita">Receita</option>
                  <option value="investimento">Investimento</option>
                  <option value="despesa">Despesa</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block font-medium text-slate-600">Valor (R$)</label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={form.amount}
                  onChange={(e) => setForm({ ...form, amount: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block font-medium text-slate-600">Categoria</label>
                <input
                  type="text"
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                />
              </div>
              <div>
                <label className="mb-1 block font-medium text-slate-600">Data</label>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-3">
              <button type="button" onClick={closeModal} className="rounded-xl border border-slate-200 px-4 py-2 text-slate-600">
                Cancelar
              </button>
              <button type="submit" className="rounded-xl bg-slate-800 px-5 py-2 font-semibold text-white">
                Salvar
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  // ==========================================================================
  // PAGE RENDERERS
  // ==========================================================================

  const renderPainelAnual = () => {
    const nickname = data.profile.nickname || 'Iza';
    const visibleWidgets = [...(data.dashboardConfig?.widgets || [])]
      .filter((w) => w.visible)
      .sort((a, b) => (a.order || 0) - (b.order || 0));

    const handleSaveMotto = (e) => {
      e.preventDefault();
      setData((prev) => ({
        ...prev,
        profile: { ...prev.profile, motto: mottoDraft.trim() || prev.profile.motto }
      }));
      setEditingMotto(false);
      notify('Mantra de 2027 atualizado!');
    };

    const spotlightGoals = data.goals
      .filter((g) => g.status !== 'Arquivada')
      .slice(0, 4);

    const activeHabits = data.habits.filter((h) => h.status !== 'Arquivado').slice(0, 5);
    const recentAchievements = [...data.achievements].slice(0, 3);
    const activeMaterials = data.materialGoals.slice(0, 3);

    return (
      <div>
        <div className="mb-7 rounded-3xl border border-slate-200/80 bg-gradient-to-br from-sky-50/80 via-white to-pink-50/60 p-6 shadow-xs sm:p-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-sky-700 ring-1 ring-inset ring-sky-200/80">
                <Sparkles className="h-3.5 w-3.5 text-pink-500" />
                Painel Anual • {data.profile.year || 2027}
              </span>
              <h1 className="mt-3 font-serif text-2xl font-bold tracking-tight text-slate-800 sm:text-3xl">
                Bem-vinda de volta, {nickname}
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Seu espaço editorial para cultivar os 7 eixos da vida com clareza, constância e leveza.
              </p>

              {!editingMotto ? (
                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <p className="font-serif italic text-sm text-slate-700">
                    “{data.profile.motto}”
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setMottoDraft(data.profile.motto);
                      setEditingMotto(true);
                    }}
                    className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-medium text-slate-600 ring-1 ring-slate-200 transition hover:bg-white hover:text-sky-700"
                  >
                    <Edit3 className="h-3 w-3" />
                    Editar mantra
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSaveMotto} className="mt-4 flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    value={mottoDraft}
                    onChange={(e) => setMottoDraft(e.target.value)}
                    className="min-w-[240px] flex-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-800"
                  />
                  <button
                    type="submit"
                    className="rounded-xl bg-slate-800 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-700"
                  >
                    Salvar
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingMotto(false)}
                    className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600"
                  >
                    Cancelar
                  </button>
                </form>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setModalState({ type: 'goal', payload: { axisId: 'pessoal', horizon: 'anuais' } })}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-800 px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-slate-700"
              >
                <Plus className="h-4 w-4" />
                Nova Meta
              </button>
              <button
                type="button"
                onClick={() => navigateTo('personalizacao')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
              >
                <Sliders className="h-4 w-4 text-sky-600" />
                Personalizar Painel
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {visibleWidgets.map((w) => {
            if (w.id === 'w-kpis') {
              return (
                <div key={w.id} className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
                    <p className="text-xs font-medium text-slate-500">Progresso Médio das Metas</p>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-2xl font-bold text-slate-800">{metrics.avgGoalProgress}%</span>
                      <ProgressRing progress={metrics.avgGoalProgress} size={48} strokeWidth={4} color="#3B82F6" />
                    </div>
                    <p className="mt-2 text-[11px] text-slate-400">
                      {metrics.completedGoalsCount} concluídas de {metrics.activeGoalsCount} ativas
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
                    <p className="text-xs font-medium text-slate-500">Hábitos Ativos</p>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-2xl font-bold text-slate-800">{metrics.activeHabitsCount}</span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                        <Flame className="h-3.5 w-3.5" />
                        {metrics.avgHabitStreak}d média
                      </span>
                    </div>
                    <p className="mt-2 text-[11px] text-slate-400">Constância diária e semanal</p>
                  </div>

                  <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
                    <p className="text-xs font-medium text-slate-500">Objetivos Materiais</p>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-xl font-bold text-slate-800">{formatCurrency(metrics.totalMaterialSaved)}</span>
                      <span className="rounded-full bg-pink-50 px-2.5 py-1 text-xs font-semibold text-pink-700">
                        {metrics.materialProgress}%
                      </span>
                    </div>
                    <p className="mt-2 text-[11px] text-slate-400">
                      Alvo total: {formatCurrency(metrics.totalMaterialTarget)}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
                    <p className="text-xs font-medium text-slate-500">Realizações Celebradas</p>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-2xl font-bold text-slate-800">{metrics.achievementsCount}</span>
                      <span className="rounded-full bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-700">
                        {metrics.completedChallengesCount}/{metrics.activeChallengesCount} desafios
                      </span>
                    </div>
                    <p className="mt-2 text-[11px] text-slate-400">Diário de conquistas 2027</p>
                  </div>
                </div>
              );
            }

            if (w.id === 'w-axes-balance') {
              return (
                <div key={w.id} className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs">
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h2 className="font-serif text-lg font-semibold text-slate-800">Os 7 Eixos da Vida • {nickname}</h2>
                      <p className="text-xs text-slate-500">Clique em um eixo para abrir sua página exclusiva ou em + para criar uma meta</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigateTo('visao-geral')}
                      className="text-xs font-semibold text-sky-600 hover:text-sky-700"
                    >
                      Ver radar completo →
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {AXES.map((axis) => {
                      const Icon = getAxisIconComponent(axis.icon);
                      const score = metrics.axisScores[axis.id] || 0;
                      return (
                        <div
                          key={axis.id}
                          onClick={() => navigateTo(`eixo-${axis.id}`)}
                          className="group cursor-pointer rounded-2xl border border-slate-200/70 bg-slate-50/40 p-4 transition hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white hover:shadow-sm"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div
                              className="flex h-9 w-9 items-center justify-center rounded-xl"
                              style={{ backgroundColor: axis.bgSoft, color: axis.color }}
                            >
                              <Icon className="h-4 w-4" />
                            </div>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setModalState({ type: 'goal', payload: { axisId: axis.id, horizon: 'anuais' } });
                              }}
                              title={`Adicionar meta em ${axis.shortName}`}
                              className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-500 transition hover:border-sky-300 hover:text-sky-600"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <h3 className="mt-3 text-sm font-semibold text-slate-800 group-hover:text-sky-800">
                            {axis.name}
                          </h3>
                          <div className="mt-3 flex items-center justify-between text-xs">
                            <span className="text-slate-500">Índice do eixo</span>
                            <span className="font-bold" style={{ color: axis.color }}>{score}%</span>
                          </div>
                          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/70">
                            <div
                              className="h-full rounded-full transition-all duration-500"
                              style={{ width: `${score}%`, backgroundColor: axis.color }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            }

            if (w.id === 'w-goals-spotlight') {
              return (
                <div key={w.id} className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs">
                  <div className="mb-4 flex items-center justify-between">
                    <h2 className="font-serif text-lg font-semibold text-slate-800">Metas Prioritárias em Andamento</h2>
                    <button
                      type="button"
                      onClick={() => setModalState({ type: 'goal', payload: null })}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-sky-600 hover:text-sky-700"
                    >
                      <Plus className="h-3.5 w-3.5" /> Nova meta
                    </button>
                  </div>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {spotlightGoals.map((g) => (
                      <GoalCard key={g.id} goal={g} />
                    ))}
                  </div>
                </div>
              );
            }

            if (w.id === 'w-habits-tracker') {
              return (
                <div key={w.id} className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs">
                  <div className="mb-4 flex items-center justify-between">
                    <h2 className="font-serif text-lg font-semibold text-slate-800">Consistência de Hábitos</h2>
                    <button
                      type="button"
                      onClick={() => navigateTo('habitos')}
                      className="text-xs font-semibold text-emerald-600 hover:text-emerald-700"
                    >
                      Abrir rastreador →
                    </button>
                  </div>
                  <div className="space-y-2.5">
                    {activeHabits.map((h) => (
                      <div
                        key={h.id}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-100 bg-slate-50/60 px-4 py-3 text-xs"
                      >
                        <div className="flex items-center gap-2.5">
                          <AxisBadge axisId={h.axisId} />
                          <span className="font-semibold text-slate-800">{h.name}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-slate-500">{h.frequencyType}</span>
                          <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-semibold text-emerald-700">
                            {h.streak || 0} dias
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            }

            if (w.id === 'w-financial-pulse') {
              return (
                <div key={w.id} className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs">
                  <div className="mb-4 flex items-center justify-between">
                    <h2 className="font-serif text-lg font-semibold text-slate-800">Objetivos Materiais & Pulso Financeiro</h2>
                    <button
                      type="button"
                      onClick={() => navigateTo('objetivos-materiais')}
                      className="text-xs font-semibold text-pink-600 hover:text-pink-700"
                    >
                      Ver todos →
                    </button>
                  </div>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    {activeMaterials.map((m) => {
                      const pct = m.targetValue > 0 ? Math.min(100, Math.round((m.savedValue / m.targetValue) * 100)) : 0;
                      return (
                        <div key={m.id} className="rounded-2xl border border-slate-100 bg-slate-50/50 p-4">
                          <p className="text-sm font-semibold text-slate-800">{m.name}</p>
                          <p className="mt-1 text-xs font-bold text-emerald-700">
                            {formatCurrency(m.savedValue)} <span className="font-normal text-slate-400">/ {formatCurrency(m.targetValue)}</span>
                          </p>
                          <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                            <div className="h-full rounded-full bg-pink-500" style={{ width: `${pct}%` }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            }

            if (w.id === 'w-recent-wins') {
              return (
                <div key={w.id} className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs">
                  <div className="mb-4 flex items-center justify-between">
                    <h2 className="font-serif text-lg font-semibold text-slate-800">Últimas Realizações Celebradas</h2>
                    <button
                      type="button"
                      onClick={() => navigateTo('diario')}
                      className="text-xs font-semibold text-sky-600 hover:text-sky-700"
                    >
                      Abrir diário →
                    </button>
                  </div>
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                    {recentAchievements.map((ach) => (
                      <div key={ach.id} className="rounded-2xl border border-slate-100 bg-amber-50/30 p-4">
                        <div className="mb-2 flex items-center justify-between text-[11px] text-slate-400">
                          <span>{formatDateBR(ach.date)}</span>
                          <AxisBadge axisId={ach.axisId} />
                        </div>
                        <p className="text-sm font-semibold text-slate-800">{ach.title}</p>
                        {ach.description && (
                          <p className="mt-1 text-xs text-slate-500 line-clamp-2">{ach.description}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              );
            }

            return null;
          })}
        </div>
      </div>
    );
  };

  const renderAxisPage = (axisId) => {
    const axis = getAxisById(axisId);
    const Icon = getAxisIconComponent(axis.icon);
    const score = metrics.axisScores[axis.id] || 0;

    const horizonTabs = [
      { id: 'anuais', label: 'Metas Anuais 2027' },
      { id: 'trimestrais', label: 'Metas Trimestrais' },
      { id: 'curto-prazo', label: 'Metas de Curto Prazo' }
    ];

    const axisAllGoals = data.goals.filter((g) => g.axisId === axis.id);
    const axisTabGoals = axisAllGoals.filter((g) => {
      const gHorizon = g.horizon || 'anuais';
      if (gHorizon !== axisGoalsTab) return false;
      if (statusFilter !== 'all' && g.status !== statusFilter) return false;
      if (priorityFilter !== 'all' && g.priority !== priorityFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle = (g.title || '').toLowerCase().includes(q);
        const matchDesc = (g.description || '').toLowerCase().includes(q);
        if (!matchTitle && !matchDesc) return false;
      }
      return true;
    });

    const axisHabits = data.habits.filter((h) => h.axisId === axis.id);
    const axisAchievements = data.achievements.filter((a) => a.axisId === axis.id);

    return (
      <div>
        <PageHeader
          badge={`Eixo Exclusivo • ${axis.shortName}`}
          title={axis.name}
          subtitle={axis.description}
          actionLabel={`Nova Meta em ${axis.shortName}`}
          onAction={() =>
            setModalState({
              type: 'goal',
              payload: { axisId: axis.id, horizon: axisGoalsTab }
            })
          }
          extraRight={
            <div
              className="flex items-center gap-3 rounded-2xl border px-3.5 py-2"
              style={{ backgroundColor: axis.bgSoft, borderColor: axis.borderSoft }}
            >
              <Icon className="h-5 w-5" style={{ color: axis.color }} />
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Índice</p>
                <p className="text-sm font-bold" style={{ color: axis.textDark }}>{score}%</p>
              </div>
            </div>
          }
        />

        {/* Exclusive Axis KPIs */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-4">
            <p className="text-xs text-slate-500">Metas neste Eixo</p>
            <p className="mt-1 text-2xl font-bold text-slate-800">{axisAllGoals.length}</p>
          </div>
          <div className="rounded-2xl border border-slate-200/80 bg-white p-4">
            <p className="text-xs text-slate-500">Hábitos Vinculados</p>
            <p className="mt-1 text-2xl font-bold text-slate-800">{axisHabits.length}</p>
          </div>
          <div className="rounded-2xl border border-slate-200/80 bg-white p-4">
            <p className="text-xs text-slate-500">Realizações Registradas</p>
            <p className="mt-1 text-2xl font-bold text-slate-800">{axisAchievements.length}</p>
          </div>
        </div>

        {/* Multiple Goal Horizon Tabs */}
        <div className="mb-5 flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200/80 bg-white p-2">
          {horizonTabs.map((tab) => {
            const count = axisAllGoals.filter((g) => (g.horizon || 'anuais') === tab.id).length;
            const active = axisGoalsTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setAxisGoalsTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                  active
                    ? 'bg-slate-800 text-white shadow-2xs'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] ${
                    active ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <FilterToolbar
          showPriority
          placeholder={`Buscar metas de ${axis.shortName}...`}
        />

        {axisTabGoals.length === 0 ? (
          <div className="mb-8 rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <Target className="mx-auto h-8 w-8 text-slate-300" />
            <p className="mt-2 text-sm font-semibold text-slate-700">
              Nenhuma meta nesta aba de {axis.shortName}
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Crie uma nova meta para este horizonte temporal ou altere os filtros acima.
            </p>
            <button
              type="button"
              onClick={() =>
                setModalState({
                  type: 'goal',
                  payload: { axisId: axis.id, horizon: axisGoalsTab }
                })
              }
              className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-slate-800 px-4 py-2 text-xs font-semibold text-white"
            >
              <Plus className="h-3.5 w-3.5" />
              Adicionar Meta
            </button>
          </div>
        ) : (
          <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            {axisTabGoals.map((g) => (
              <GoalCard key={g.id} goal={g} />
            ))}
          </div>
        )}

        {/* Exclusive Axis Habits & History */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-serif text-base font-semibold text-slate-800">
                Hábitos de {axis.shortName}
              </h3>
              <button
                type="button"
                onClick={() => setModalState({ type: 'habit', payload: { axisId: axis.id } })}
                className="inline-flex items-center gap-1 text-xs font-semibold text-sky-600 hover:text-sky-700"
              >
                <Plus className="h-3.5 w-3.5" /> Novo hábito
              </button>
            </div>
            {axisHabits.length === 0 ? (
              <p className="text-xs text-slate-400">Nenhum hábito cadastrado neste eixo.</p>
            ) : (
              <div className="space-y-2.5">
                {axisHabits.map((h) => (
                  <div key={h.id} className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/60 p-3 text-xs">
                    <div>
                      <p className="font-semibold text-slate-800">{h.name}</p>
                      <p className="text-[11px] text-slate-500">{h.frequencyType} • {h.status}</p>
                    </div>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-semibold text-emerald-700">
                      {h.streak || 0} dias
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-3xl border border-slate-200/80 bg-white p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-serif text-base font-semibold text-slate-800">
                Histórico e Realizações em {axis.shortName}
              </h3>
              <button
                type="button"
                onClick={() => setModalState({ type: 'achievement', payload: { axisId: axis.id } })}
                className="inline-flex items-center gap-1 text-xs font-semibold text-sky-600 hover:text-sky-700"
              >
                <Plus className="h-3.5 w-3.5" /> Registrar
              </button>
            </div>
            {axisAchievements.length === 0 ? (
              <p className="text-xs text-slate-400">Nenhuma realização registrada neste eixo ainda.</p>
            ) : (
              <div className="space-y-2.5">
                {axisAchievements.map((ach) => (
                  <div key={ach.id} className="rounded-xl border border-slate-100 bg-slate-50/60 p-3 text-xs">
                    <div className="flex items-center justify-between text-[11px] text-slate-400">
                      <span>{formatDateBR(ach.date)}</span>
                      <span className="font-medium text-sky-700">{ach.tag}</span>
                    </div>
                    <p className="mt-1 font-semibold text-slate-800">{ach.title}</p>
                    {ach.description && <p className="mt-0.5 text-slate-500">{ach.description}</p>}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderVisaoGeral = () => {
    const filteredGoals = data.goals.filter((g) => {
      if (statusFilter !== 'all' && g.status !== statusFilter) return false;
      if (priorityFilter !== 'all' && g.priority !== priorityFilter) return false;
      if (visaoDashAxis !== 'all' && g.axisId !== visaoDashAxis) return false;
      if (visaoPeriodFilter === '2027-h1' && g.deadline && g.deadline > '2027-06-30') return false;
      if (visaoPeriodFilter === '2027-h2' && g.deadline && g.deadline <= '2027-06-30') return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        if (!(g.title || '').toLowerCase().includes(q) && !(g.description || '').toLowerCase().includes(q)) {
          return false;
        }
      }
      return true;
    });

    return (
      <div>
        <PageHeader
          badge="Panorama Integrado • 2027"
          title="Visão Geral"
          subtitle="Acompanhe o equilíbrio entre os 7 eixos, filtre metas por período ou eixo e visualize o panorama completo."
          actionLabel="Nova Meta"
          onAction={() => setModalState({ type: 'goal', payload: null })}
          extraRight={
            <button
              type="button"
              onClick={() => setVisaoEditMode(!visaoEditMode)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Sliders className="h-3.5 w-3.5 text-sky-600" />
              {visaoEditMode ? 'Concluir Ajustes' : 'Filtrar & Ajustar'}
            </button>
          }
        />

        <div className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6">
            <h2 className="font-serif text-base font-semibold text-slate-800">Radar de Equilíbrio dos Eixos</h2>
            <p className="mb-3 text-xs text-slate-500">Pontuação composta por metas, hábitos e conquistas</p>
            <AxesRadarChart axisScores={metrics.axisScores} />
          </div>

          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 lg:col-span-2">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-serif text-base font-semibold text-slate-800">Desempenho por Eixo</h2>
              <select
                value={visaoPeriodFilter}
                onChange={(e) => setVisaoPeriodFilter(e.target.value)}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700"
              >
                <option value="all">Ano Completo 2027</option>
                <option value="2027-h1">1º Semestre (Jan–Jun)</option>
                <option value="2027-h2">2º Semestre (Jul–Dez)</option>
              </select>
            </div>

            <div className="space-y-3">
              {AXES.map((axis) => {
                const sc = metrics.axisScores[axis.id] || 0;
                return (
                  <div key={axis.id}>
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <button
                        type="button"
                        onClick={() => navigateTo(`eixo-${axis.id}`)}
                        className="font-semibold text-slate-700 hover:text-sky-600"
                      >
                        {axis.name}
                      </button>
                      <span className="font-bold" style={{ color: axis.color }}>{sc}%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${sc}%`, backgroundColor: axis.color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {visaoEditMode && (
          <div className="mb-4 flex flex-wrap items-center gap-2 rounded-2xl border border-sky-200 bg-sky-50/60 p-3 text-xs">
            <span className="font-semibold text-sky-900">Filtrar eixo:</span>
            <button
              type="button"
              onClick={() => setVisaoDashAxis('all')}
              className={`rounded-lg px-2.5 py-1 font-medium ${visaoDashAxis === 'all' ? 'bg-sky-600 text-white' : 'bg-white text-slate-600'}`}
            >
              Todos
            </button>
            {AXES.map((a) => (
              <button
                key={a.id}
                type="button"
                onClick={() => setVisaoDashAxis(a.id)}
                className={`rounded-lg px-2.5 py-1 font-medium ${visaoDashAxis === a.id ? 'bg-sky-600 text-white' : 'bg-white text-slate-600'}`}
              >
                {a.shortName}
              </button>
            ))}
          </div>
        )}

        <FilterToolbar showPriority placeholder="Buscar metas em toda a visão geral..." />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredGoals.map((g) => (
            <GoalCard key={g.id} goal={g} />
          ))}
        </div>
      </div>
    );
  };

  const renderDiarioRealizacoes = () => {
    const items = [...data.achievements]
      .filter((a) => {
        if (axisFilter !== 'all' && a.axisId !== axisFilter) return false;
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          return (a.title || '').toLowerCase().includes(q) || (a.description || '').toLowerCase().includes(q);
        }
        return true;
      })
      .sort((a, b) => (b.date || '').localeCompare(a.date || ''));

    return (
      <div>
        <PageHeader
          badge="Linha do Tempo de Conquistas"
          title="Diário de Realizações"
          subtitle="Registre vitórias, aprendizados e momentos marcantes para celebrar sua evolução ao longo de 2027."
          actionLabel="Nova Realização"
          onAction={() => setModalState({ type: 'achievement', payload: null })}
        />

        <FilterToolbar showStatus={false} showAxis placeholder="Buscar conquistas e memórias..." />

        <div className="space-y-4 border-l-2 border-sky-200 pl-6 ml-2">
          {items.map((ach) => (
            <div key={ach.id} className="relative rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
              <span className="absolute -left-[31px] top-6 h-3.5 w-3.5 rounded-full border-2 border-white bg-sky-500 ring-2 ring-sky-200" />
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold text-slate-500">{formatDateBR(ach.date)}</span>
                  <AxisBadge axisId={ach.axisId} />
                  {ach.tag && (
                    <span className="rounded-full bg-pink-50 px-2.5 py-0.5 text-[11px] font-medium text-pink-700">
                      {ach.tag}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setModalState({ type: 'achievement', payload: ach })}
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-sky-50 hover:text-sky-600"
                  >
                    <Edit3 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteAchievement(ach.id)}
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <h3 className="mt-2 text-base font-semibold text-slate-800">{ach.title}</h3>
              {ach.description && (
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{ach.description}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderHabitos = () => {
    const weekDates = ['2027-03-08', '2027-03-09', '2027-03-10', '2027-03-11', '2027-03-12', '2027-03-13', '2027-03-14'];
    const filteredHabits = data.habits.filter((h) => {
      if (statusFilter !== 'all' && h.status !== statusFilter) return false;
      if (axisFilter !== 'all' && h.axisId !== axisFilter) return false;
      if (searchQuery.trim()) {
        return (h.name || '').toLowerCase().includes(searchQuery.toLowerCase());
      }
      return true;
    });

    return (
      <div>
        <PageHeader
          badge="Constância & Rotina"
          title="Hábitos"
          subtitle="Marque os dias concluídos, ajuste frequências, pause ou gerencie sua rotina semanal."
          actionLabel="Novo Hábito"
          onAction={() => setModalState({ type: 'habit', payload: null })}
        />

        <FilterToolbar
          statusOptions={['all', 'Ativo', 'Pausado', 'Arquivado']}
          showAxis
          placeholder="Buscar hábitos..."
        />

        <div className="space-y-3.5">
          {filteredHabits.map((h) => {
            const completedCount = (h.completedDates || []).length;
            return (
              <div
                key={h.id}
                className="flex flex-col gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs lg:flex-row lg:items-center lg:justify-between"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <AxisBadge axisId={h.axisId} />
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        h.status === 'Ativo'
                          ? 'bg-emerald-50 text-emerald-700'
                          : h.status === 'Pausado'
                          ? 'bg-amber-50 text-amber-700'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {h.status}
                    </span>
                    <span className="text-xs text-slate-400">{h.frequencyType}</span>
                  </div>
                  <h3 className="text-base font-semibold text-slate-800">{h.name}</h3>
                  <p className="text-xs text-slate-500">
                    Sequência atual: <strong className="text-slate-700">{h.streak || 0} dias</strong> • {completedCount} registros marcados
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    {WEEKDAYS.map((wd, idx) => {
                      const dStr = weekDates[idx];
                      const done = (h.completedDates || []).includes(dStr);
                      return (
                        <button
                          key={wd.id}
                          type="button"
                          onClick={() => toggleHabitDate(h.id, dStr)}
                          title={`${wd.full} (${formatDateBR(dStr)})`}
                          className={`flex h-9 w-9 flex-col items-center justify-center rounded-xl border text-[10px] font-semibold transition ${
                            done
                              ? 'border-emerald-500 bg-emerald-500 text-white'
                              : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          <span>{wd.label}</span>
                          {done && <Check className="h-3 w-3" />}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-1 border-l border-slate-100 pl-2">
                    <button
                      type="button"
                      onClick={() => toggleHabitPause(h.id)}
                      title={h.status === 'Pausado' ? 'Retomar hábito' : 'Pausar hábito'}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-amber-50 hover:text-amber-600"
                    >
                      {h.status === 'Pausado' ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => setModalState({ type: 'habit', payload: h })}
                      title="Editar hábito"
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-sky-50 hover:text-sky-600"
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => archiveHabit(h.id)}
                      title="Arquivar hábito"
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                    >
                      <Archive className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteHabit(h.id)}
                      title="Excluir hábito"
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderObjetivosMateriais = () => {
    const filtered = data.materialGoals.filter((m) => {
      if (statusFilter !== 'all' && m.status !== statusFilter) return false;
      if (priorityFilter !== 'all' && m.priority !== priorityFilter) return false;
      if (searchQuery.trim()) {
        return (m.name || '').toLowerCase().includes(searchQuery.toLowerCase());
      }
      return true;
    });

    return (
      <div>
        <PageHeader
          badge="Conquistas & Reservas"
          title="Objetivos Materiais"
          subtitle="Acompanhe valores guardados, prazos, prioridades e o histórico completo de aportes ou retiradas."
          actionLabel="Novo Objetivo Material"
          onAction={() => setModalState({ type: 'material', payload: null })}
        />

        <FilterToolbar
          statusOptions={['all', 'Em andamento', 'Concluído', 'Pausado']}
          showPriority
          placeholder="Buscar objetivos materiais..."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {filtered.map((m) => {
            const pct = m.targetValue > 0 ? Math.min(100, Math.round((Number(m.savedValue || 0) / Number(m.targetValue)) * 100)) : 0;
            return (
              <div key={m.id} className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs">
                <div>
                  <div className="mb-3 flex items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <PriorityBadge priority={m.priority} />
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                        {m.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setModalState({ type: 'material', payload: m })}
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-sky-50 hover:text-sky-600"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteMaterialGoal(m.id)}
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <h3 className="text-lg font-semibold text-slate-800">{m.name}</h3>
                  {m.description && <p className="mt-1 text-xs text-slate-500">{m.description}</p>}

                  <div className="mt-4 flex items-baseline justify-between">
                    <span className="text-xl font-bold text-emerald-700">{formatCurrency(m.savedValue)}</span>
                    <span className="text-xs font-medium text-slate-500">de {formatCurrency(m.targetValue)} ({pct}%)</span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full rounded-full bg-pink-500 transition-all duration-500" style={{ width: `${pct}%` }} />
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
                  <span className="text-slate-400">Prazo: {formatDateBR(m.deadline)}</span>
                  <button
                    type="button"
                    onClick={() => setModalState({ type: 'material-tx', payload: m })}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-pink-50 px-3.5 py-2 font-semibold text-pink-700 transition hover:bg-pink-100"
                  >
                    <DollarSign className="h-3.5 w-3.5" />
                    Movimentações ({(m.transactions || []).length})
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderDesafios = () => {
    const list = data.challenges.filter((c) => {
      if (statusFilter === 'Concluídos' && !c.completed) return false;
      if (statusFilter === 'Ativos' && (c.completed || c.archived)) return false;
      if (statusFilter === 'Arquivados' && !c.archived) return false;
      if (axisFilter !== 'all' && c.axisId !== axisFilter) return false;
      if (searchQuery.trim()) {
        return (c.title || '').toLowerCase().includes(searchQuery.toLowerCase());
      }
      return true;
    });

    return (
      <div>
        <PageHeader
          badge="Sprints de Foco"
          title="Desafios Mensais"
          subtitle="Crie desafios temporários, reorganize a prioridade, conclua ou arquive ciclos."
          actionLabel="Novo Desafio"
          onAction={() => setModalState({ type: 'challenge', payload: null })}
        />

        <FilterToolbar
          statusOptions={['all', 'Ativos', 'Concluídos', 'Arquivados']}
          showAxis
          placeholder="Buscar desafios..."
        />

        <div className="space-y-3">
          {list.map((ch, idx) => (
            <div
              key={ch.id}
              className={`flex flex-col gap-3 rounded-2xl border p-5 sm:flex-row sm:items-center sm:justify-between ${
                ch.completed ? 'border-emerald-200/80 bg-emerald-50/30' : 'border-slate-200/80 bg-white'
              }`}
            >
              <div className="flex items-start gap-3">
                <button
                  type="button"
                  onClick={() => toggleChallengeComplete(ch.id)}
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-lg border transition ${
                    ch.completed
                      ? 'border-emerald-500 bg-emerald-500 text-white'
                      : 'border-slate-300 bg-white hover:border-emerald-400'
                  }`}
                >
                  {ch.completed && <Check className="h-3.5 w-3.5" />}
                </button>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <AxisBadge axisId={ch.axisId} />
                    <span className="text-[11px] text-slate-400">Prazo: {formatDateBR(ch.deadline)}</span>
                    {ch.archived && (
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-500">
                        Arquivado
                      </span>
                    )}
                  </div>
                  <h3 className={`mt-1 text-sm font-semibold ${ch.completed ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                    {ch.title}
                  </h3>
                  {ch.description && <p className="mt-0.5 text-xs text-slate-500">{ch.description}</p>}
                </div>
              </div>

              <div className="flex items-center gap-1 self-end sm:self-center">
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => moveChallengeOrder(ch.id, 'up')}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 disabled:opacity-30"
                  title="Subir"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  disabled={idx === list.length - 1}
                  onClick={() => moveChallengeOrder(ch.id, 'down')}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 disabled:opacity-30"
                  title="Descer"
                >
                  <ArrowDown className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setModalState({ type: 'challenge', payload: ch })}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-sky-50 hover:text-sky-600"
                >
                  <Edit3 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => archiveChallenge(ch.id)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-amber-50 hover:text-amber-600"
                >
                  <Archive className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => deleteChallenge(ch.id)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderPlanejamentoMensal = () => {
    const handleSavePlan = (e) => {
      e.preventDefault();
      setData((prev) => ({
        ...prev,
        monthlyPlans: {
          ...prev.monthlyPlans,
          [selectedMonth]: {
            theme: planThemeInput,
            focusAxisId: planFocusAxisInput,
            priorities: planPrioritiesInput,
            notes: planNotesInput
          }
        }
      }));
      notify('Planejamento mensal salvo!');
    };

    return (
      <div>
        <PageHeader
          badge="Calendário 2027"
          title="Planejamento Mensal"
          subtitle="Defina o tema central, o eixo foco, as 3 prioridades e anotações de cada mês de 2027."
        />

        <div className="mb-6 flex flex-wrap gap-1.5 rounded-2xl border border-slate-200/80 bg-white p-2">
          {MONTHS_2027.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setSelectedMonth(m.id)}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                selectedMonth === m.id ? 'bg-sky-600 text-white' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {m.short}
            </button>
          ))}
        </div>

        <form onSubmit={handleSavePlan} className="space-y-4 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs text-sm">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">Tema do Mês</label>
              <input
                type="text"
                value={planThemeInput}
                onChange={(e) => setPlanThemeInput(e.target.value)}
                placeholder="Ex: Clareza & Constância"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-slate-800"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">Eixo em Foco</label>
              <select
                value={planFocusAxisInput}
                onChange={(e) => setPlanFocusAxisInput(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-slate-800"
              >
                {AXES.map((a) => (
                  <option key={a.id} value={a.id}>{a.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-600">Principais Prioridades do Mês</label>
            <div className="space-y-2">
              {[0, 1, 2].map((idx) => (
                <input
                  key={idx}
                  type="text"
                  value={planPrioritiesInput[idx] || ''}
                  onChange={(e) => {
                    const next = [...planPrioritiesInput];
                    next[idx] = e.target.value;
                    setPlanPrioritiesInput(next);
                  }}
                  placeholder={`Prioridade ${idx + 1}`}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-slate-800"
                />
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">Anotações & Intenções</label>
            <textarea
              rows={3}
              value={planNotesInput}
              onChange={(e) => setPlanNotesInput(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-slate-800"
            />
          </div>

          <div className="flex justify-end">
            <button type="submit" className="rounded-xl bg-slate-800 px-5 py-2.5 text-xs font-semibold text-white hover:bg-slate-700">
              Salvar Planejamento
            </button>
          </div>
        </form>
      </div>
    );
  };

  const renderRevisoes = (type) => {
    const titles = {
      quinzenal: { title: 'Revisões Quinzenais', badge: 'Ciclos de 15 Dias' },
      mensal: { title: 'Revisões Mensais', badge: 'Fechamento Mensal' },
      semestral: { title: 'Revisão Semestral', badge: 'Checkpoint 2027' }
    };
    const meta = titles[type] || titles.quinzenal;
    const list = data.reviews.filter((r) => r.type === type);

    return (
      <div>
        <PageHeader
          badge={meta.badge}
          title={meta.title}
          subtitle="Avalie vitórias, gargalos e ajustes de rota para manter seu planejamento vivo e alinhado."
          actionLabel="Nova Revisão"
          onAction={() => setModalState({ type: 'review', payload: { type } })}
        />

        <div className="space-y-4">
          {list.map((rev) => (
            <div key={rev.id} className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs">
              <div className="mb-3 flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-semibold text-slate-800">{rev.periodLabel}</h3>
                  <p className="text-xs text-slate-400">
                    Data: {formatDateBR(rev.date)} • Energia: <strong className="text-sky-700">{rev.moodScore}/10</strong>
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setModalState({ type: 'review', payload: rev })}
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-sky-50 hover:text-sky-600"
                  >
                    <Edit3 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteReview(rev.id)}
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-3 text-xs">
                <div className="rounded-2xl bg-emerald-50/50 p-3.5">
                  <p className="font-semibold text-emerald-800">Vitórias</p>
                  <p className="mt-1 text-slate-600">{rev.wins}</p>
                </div>
                <div className="rounded-2xl bg-amber-50/50 p-3.5">
                  <p className="font-semibold text-amber-800">Gargalos</p>
                  <p className="mt-1 text-slate-600">{rev.bottlenecks || '—'}</p>
                </div>
                <div className="rounded-2xl bg-sky-50/50 p-3.5">
                  <p className="font-semibold text-sky-800">Ajustes</p>
                  <p className="mt-1 text-slate-600">{rev.adjustments || '—'}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderHistorico = () => {
    const combined = [
      ...data.achievements.map((a) => ({
        id: a.id,
        date: a.date,
        kind: 'Realização',
        title: a.title,
        axisId: a.axisId
      })),
      ...data.reviews.map((r) => ({
        id: r.id,
        date: r.date,
        kind: `Revisão (${r.type})`,
        title: r.periodLabel,
        axisId: 'pessoal'
      })),
      ...data.financialTransactions.map((f) => ({
        id: f.id,
        date: f.date,
        kind: `Financeiro • ${f.type}`,
        title: `${f.description} (${formatCurrency(f.amount)})`,
        axisId: 'financeiro'
      }))
    ].sort((a, b) => (b.date || '').localeCompare(a.date || ''));

    return (
      <div>
        <PageHeader
          badge="Registro Cronológico"
          title="Histórico"
          subtitle="Linha do tempo unificada de realizações, revisões e movimentações registradas."
        />

        <div className="space-y-2.5">
          {combined.map((item) => (
            <div key={item.id} className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200/70 bg-white px-4 py-3 text-xs">
              <div className="flex items-center gap-3">
                <span className="font-semibold text-slate-400">{formatDateBR(item.date)}</span>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-medium text-slate-700">{item.kind}</span>
                <span className="font-semibold text-slate-800">{item.title}</span>
              </div>
              <AxisBadge axisId={item.axisId} />
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderRelatorios = () => {
    return (
      <div>
        <PageHeader
          badge="Síntese Executiva"
          title="Relatórios"
          subtitle="Consolidado de metas, fluxo financeiro e evolução em 2027."
          actionLabel="Novo Lançamento Financeiro"
          onAction={() => setModalState({ type: 'financial', payload: null })}
        />

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
            <p className="text-xs text-slate-500">Receitas Registradas</p>
            <p className="mt-1 text-xl font-bold text-emerald-700">{formatCurrency(metrics.incomeTotal)}</p>
          </div>
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
            <p className="text-xs text-slate-500">Investimentos & Aportes</p>
            <p className="mt-1 text-xl font-bold text-sky-700">{formatCurrency(metrics.investedTotal)}</p>
          </div>
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
            <p className="text-xs text-slate-500">Despesas Registradas</p>
            <p className="mt-1 text-xl font-bold text-rose-600">{formatCurrency(metrics.expenseTotal)}</p>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200/80 bg-white p-6">
          <h3 className="mb-4 font-serif text-base font-semibold text-slate-800">Movimentações Financeiras</h3>
          <div className="space-y-2">
            {data.financialTransactions.map((tx) => (
              <div key={tx.id} className="flex items-center justify-between rounded-xl border border-slate-100 px-4 py-2.5 text-xs">
                <div>
                  <p className="font-semibold text-slate-800">{tx.description}</p>
                  <p className="text-[11px] text-slate-400">{formatDateBR(tx.date)} • {tx.category} • {tx.type}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`font-bold ${tx.type === 'receita' ? 'text-emerald-600' : tx.type === 'investimento' ? 'text-sky-600' : 'text-rose-600'}`}>
                    {formatCurrency(tx.amount)}
                  </span>
                  <button
                    type="button"
                    onClick={() => setModalState({ type: 'financial', payload: tx })}
                    className="rounded-lg p-1 text-slate-400 hover:bg-sky-50 hover:text-sky-600"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteFinancialTx(tx.id)}
                    className="rounded-lg p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const renderGraficos = () => {
    return (
      <div>
        <PageHeader
          badge="Visualizações"
          title="Gráficos e Evolução"
          subtitle="Comparativo visual do equilíbrio entre os 7 eixos e progresso das metas ativas."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6">
            <h3 className="mb-2 font-serif text-base font-semibold text-slate-800">Radar dos 7 Eixos</h3>
            <AxesRadarChart axisScores={metrics.axisScores} />
          </div>

          <div className="rounded-3xl border border-slate-200/80 bg-white p-6">
            <h3 className="mb-4 font-serif text-base font-semibold text-slate-800">Índice por Eixo (%)</h3>
            <div className="space-y-3.5">
              {AXES.map((axis) => {
                const val = metrics.axisScores[axis.id] || 0;
                return (
                  <div key={axis.id}>
                    <div className="mb-1 flex justify-between text-xs font-medium">
                      <span className="text-slate-700">{axis.name}</span>
                      <span className="font-bold" style={{ color: axis.color }}>{val}%</span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div className="h-full rounded-full" style={{ width: `${val}%`, backgroundColor: axis.color }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderConfiguracoes = () => {
    const handleSaveSettings = (e) => {
      e.preventDefault();
      setData((prev) => ({
        ...prev,
        profile: {
          ...prev.profile,
          userName: settingsNameInput.trim() || prev.profile.userName,
          nickname: settingsNicknameInput.trim() || prev.profile.nickname,
          motto: settingsMottoInput.trim() || prev.profile.motto
        }
      }));
      notify('Configurações do perfil salvas!');
    };

    return (
      <div>
        <PageHeader
          badge="Preferências"
          title="Configurações"
          subtitle="Atualize seu nome, apelido, mantra anual e preferências gerais."
        />

        <form onSubmit={handleSaveSettings} className="max-w-xl space-y-4 rounded-3xl border border-slate-200/80 bg-white p-6 text-sm">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">Nome Completo</label>
            <input
              type="text"
              value={settingsNameInput}
              onChange={(e) => setSettingsNameInput(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-slate-800"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">Como Prefere Ser Chamada</label>
            <input
              type="text"
              value={settingsNicknameInput}
              onChange={(e) => setSettingsNicknameInput(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-slate-800"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">Mantra de 2027</label>
            <input
              type="text"
              value={settingsMottoInput}
              onChange={(e) => setSettingsMottoInput(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-slate-800"
            />
          </div>
          <button type="submit" className="rounded-xl bg-slate-800 px-5 py-2.5 text-xs font-semibold text-white">
            Salvar Configurações
          </button>
        </form>
      </div>
    );
  };

  const renderPersonalizacao = () => {
    const handleAddCat = (e) => {
      e.preventDefault();
      if (!customCatName.trim()) return;
      saveCategory({
        id: editingCatId || '',
        name: customCatName.trim(),
        axisId: customCatAxis,
        color: customCatColor
      });
      setCustomCatName('');
      setEditingCatId(null);
    };

    return (
      <div>
        <PageHeader
          badge="Adaptação Livre"
          title="Personalização"
          subtitle="Organize os blocos do Painel Anual e gerencie suas categorias personalizadas."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6">
            <h3 className="mb-4 font-serif text-base font-semibold text-slate-800">Blocos do Painel Anual</h3>
            <div className="space-y-2.5">
              {(data.dashboardConfig?.widgets || []).map((w, idx) => (
                <div key={w.id} className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/60 px-3.5 py-2.5 text-xs">
                  <span className="font-semibold text-slate-700">{w.label}</span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => moveWidgetOrder(w.id, 'up')}
                      className="rounded-lg p-1 text-slate-400 hover:bg-white disabled:opacity-30"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === (data.dashboardConfig?.widgets || []).length - 1}
                      onClick={() => moveWidgetOrder(w.id, 'down')}
                      className="rounded-lg p-1 text-slate-400 hover:bg-white disabled:opacity-30"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleWidgetVisibility(w.id)}
                      className={`rounded-lg px-2.5 py-1 font-semibold ${
                        w.visible ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-200 text-slate-500'
                      }`}
                    >
                      {w.visible ? 'Visível' : 'Oculto'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200/80 bg-white p-6">
            <h3 className="mb-4 font-serif text-base font-semibold text-slate-800">Categorias Personalizadas</h3>
            <form onSubmit={handleAddCat} className="mb-4 flex flex-wrap gap-2 text-xs">
              <input
                type="text"
                value={customCatName}
                onChange={(e) => setCustomCatName(e.target.value)}
                placeholder="Nome da categoria..."
                className="min-w-[150px] flex-1 rounded-xl border border-slate-200 px-3 py-2"
              />
              <select
                value={customCatAxis}
                onChange={(e) => setCustomCatAxis(e.target.value)}
                className="rounded-xl border border-slate-200 px-2.5 py-2"
              >
                {AXES.map((a) => (
                  <option key={a.id} value={a.id}>{a.shortName}</option>
                ))}
              </select>
              <input
                type="color"
                value={customCatColor}
                onChange={(e) => setCustomCatColor(e.target.value)}
                className="h-9 w-10 cursor-pointer rounded-xl border border-slate-200 bg-white p-1"
              />
              <button type="submit" className="rounded-xl bg-slate-800 px-3.5 py-2 font-semibold text-white">
                {editingCatId ? 'Atualizar' : 'Adicionar'}
              </button>
            </form>

            <div className="space-y-2">
              {data.categories.map((c) => (
                <div key={c.id} className="flex items-center justify-between rounded-xl border border-slate-100 px-3.5 py-2 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full" style={{ backgroundColor: c.color }} />
                    <span className="font-semibold text-slate-800">{c.name}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingCatId(c.id);
                        setCustomCatName(c.name);
                        setCustomCatAxis(c.axisId);
                        setCustomCatColor(c.color);
                      }}
                      className="rounded-lg p-1 text-slate-400 hover:bg-sky-50 hover:text-sky-600"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteCategory(c.id)}
                      className="rounded-lg p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderBackup = () => {
    const handleExportJson = () => {
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'my-life-planner-2027-backup.json';
      a.click();
      URL.revokeObjectURL(url);
      notify('Backup JSON exportado!');
    };

    const handleImportJson = (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          const parsed = JSON.parse(String(ev.target?.result || '{}'));
          setData({ ...INITIAL_STATE, ...parsed });
          notify('Backup restaurado com sucesso!');
        } catch {
          notify('Arquivo JSON inválido.', 'error');
        }
      };
      reader.readAsText(file);
    };

    const handleResetDemo = () => {
      askConfirm({
        title: 'Restaurar Dados Padrão',
        message: 'Isso substituirá os dados atuais pelos exemplos iniciais de 2027. Deseja continuar?',
        confirmLabel: 'Restaurar',
        onConfirm: () => {
          setData(INITIAL_STATE);
          setConfirmDialog(null);
          notify('Dados padrão restaurados.');
        }
      });
    };

    return (
      <div>
        <PageHeader
          badge="Segurança dos Dados"
          title="Backup e Exportação"
          subtitle="Exporte seus dados em JSON, restaure um arquivo salvo ou restaure os dados iniciais."
        />

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-2 rounded-xl bg-slate-800 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-700"
          >
            <Download className="h-4 w-4" />
            Exportar JSON
          </button>

          <button
            type="button"
            onClick={() => backupFileInputRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <Upload className="h-4 w-4 text-sky-600" />
            Importar JSON
          </button>
          <input
            ref={backupFileInputRef}
            type="file"
            accept="application/json"
            onChange={handleImportJson}
            className="hidden"
          />

          <button
            type="button"
            onClick={handleResetDemo}
            className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
          >
            <RotateCcw className="h-4 w-4" />
            Restaurar Padrão
          </button>
        </div>
      </div>
    );
  };

  // ==========================================================================
  // ROUTE DISPATCHER
  // ==========================================================================

  const renderActivePage = () => {
    if (activeRoute.startsWith('eixo-')) {
      const axisId = activeRoute.replace('eixo-', '');
      return renderAxisPage(axisId);
    }

    switch (activeRoute) {
      case 'painel-anual':
        return renderPainelAnual();
      case 'visao-geral':
        return renderVisaoGeral();
      case 'diario':
        return renderDiarioRealizacoes();
      case 'habitos':
        return renderHabitos();
      case 'objetivos-materiais':
        return renderObjetivosMateriais();
      case 'desafios':
        return renderDesafios();
      case 'planejamento-mensal':
        return renderPlanejamentoMensal();
      case 'revisao-quinzenal':
        return renderRevisoes('quinzenal');
      case 'revisao-mensal':
        return renderRevisoes('mensal');
      case 'revisao-semestral':
        return renderRevisoes('semestral');
      case 'historico':
        return renderHistorico();
      case 'relatorios':
        return renderRelatorios();
      case 'graficos':
        return renderGraficos();
      case 'configuracoes':
        return renderConfiguracoes();
      case 'personalizacao':
        return renderPersonalizacao();
      case 'backup':
        return renderBackup();
      default:
        return renderPainelAnual();
    }
  };

  // ==========================================================================
  // MAIN SHELL RENDER (FIXED COLLAPSIBLE SIDEBAR + RESPONSIVE MOBILE DRAWER)
  // ==========================================================================

  const SidebarContent = ({ isMobile = false }) => (
    <div className="flex h-full flex-col justify-between bg-white">
      <div>
        {/* Brand Header */}
        <div className="flex h-16 items-center justify-between border-b border-slate-100 px-4">
          {(!sidebarCollapsed || isMobile) ? (
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 via-emerald-400 to-pink-400 text-white shadow-xs">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <p className="font-serif text-sm font-bold tracking-tight text-slate-800">MY LIFE PLANNER</p>
                <p className="text-[10px] font-semibold tracking-widest text-sky-600">EDIÇÃO 2027</p>
              </div>
            </div>
          ) : (
            <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 via-emerald-400 to-pink-400 text-white">
              <Sparkles className="h-4 w-4" />
            </div>
          )}

          {isMobile ? (
            <button onClick={() => setMobileMenuOpen(false)} className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100">
              <X className="h-5 w-5" />
            </button>
          ) : (
            <button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="hidden rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 lg:block"
              title={sidebarCollapsed ? 'Expandir menu' : 'Recolher menu'}
            >
              {sidebarCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
            </button>
          )}
        </div>

        {/* Navigation Sections */}
        <nav className="max-h-[calc(100vh-8.5rem)] space-y-5 overflow-y-auto px-3 py-4">
          {MENU_SECTIONS.map((section) => (
            <div key={section.title}>
              {(!sidebarCollapsed || isMobile) && (
                <p className="mb-1.5 px-3 text-[10px] font-bold tracking-wider text-slate-400">
                  {section.title}
                </p>
              )}
              <div className="space-y-0.5">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeRoute === item.id;
                  const axis = item.axisId ? getAxisById(item.axisId) : null;
                  const itemLabel = String(item.label || '');

                  return (
                    <button
                      key={item.id}
                      onClick={() => navigateTo(item.id)}
                      title={sidebarCollapsed && !isMobile ? itemLabel : undefined}
                      className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-xs font-medium transition-all ${
                        isActive
                          ? 'bg-sky-50/90 text-sky-900 shadow-2xs ring-1 ring-inset ring-sky-200/70 font-semibold'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    >
                      <Icon
                        className={`h-4 w-4 shrink-0 transition-transform group-hover:scale-105 ${
                          isActive ? 'text-sky-600' : 'text-slate-400 group-hover:text-slate-600'
                        }`}
                        style={axis && isActive ? { color: axis.color } : {}}
                      />
                      {(!sidebarCollapsed || isMobile) && (
                        <span className="truncate">{itemLabel}</span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </div>

      {/* Sidebar Footer Profile Pill */}
      {(!sidebarCollapsed || isMobile) && (
        <div className="border-t border-slate-100 p-3.5 space-y-2">
          <div className="flex items-center gap-2.5 rounded-2xl bg-slate-50/90 p-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-pink-100 text-xs font-bold text-pink-700">
              {(data.profile.nickname || data.profile.userName).charAt(0)}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-slate-800">
                {data.profile.nickname || 'Iza'} • {data.profile.userName}
              </p>
              <p className="truncate text-[10px] text-slate-400">Planner Pessoal 2027</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-medium text-slate-600 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sair / Bloquear
          </button>
        </div>
      )}
    </div>
  );

  // Render Editorial Login Gate when not signed in
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-sky-50 via-[#F8FAFC] to-pink-50/70 text-slate-800 antialiased flex items-center justify-center p-4">
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
          body { font-family: 'Plus Jakarta Sans', sans-serif; }
          .font-serif { font-family: 'Playfair Display', Georgia, serif; }
        `}</style>

        <div className="w-full max-w-md rounded-3xl border border-slate-200/80 bg-white/95 p-7 shadow-xl backdrop-blur-xs sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 via-emerald-400 to-pink-400 text-white shadow-xs">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="font-serif text-base font-bold tracking-tight text-slate-800">MY LIFE PLANNER</p>
              <p className="text-[11px] font-semibold tracking-widest text-sky-600">EDIÇÃO 2027 • ACESSO PESSOAL</p>
            </div>
          </div>

          <h1 className="font-serif text-2xl font-bold text-slate-800">
            Bem-vinda, {data.profile.nickname || 'Iza'}
          </h1>
          <p className="mt-1 text-xs leading-relaxed text-slate-500">
            Entre para acessar seus 7 eixos, metas, hábitos e planejamento de 2027.
          </p>

          <form onSubmit={handleLoginSubmit} className="mt-5 space-y-3.5 text-xs">
            <div>
              <label className="mb-1 block font-medium text-slate-600">E-mail ou Usuário</label>
              <input
                type="text"
                value={loginEmail}
                onChange={(e) => {
                  setLoginEmail(e.target.value);
                  if (loginError) setLoginError('');
                }}
                placeholder="iza@mylife2027.app"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-slate-800 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block font-medium text-slate-600">
                Chave de Acesso <span className="text-slate-400">(opcional • padrão: 2027)</span>
              </label>
              <div className="relative">
                <input
                  type={showLoginCode ? 'text' : 'password'}
                  value={loginCode}
                  onChange={(e) => {
                    setLoginCode(e.target.value);
                    if (loginError) setLoginError('');
                  }}
                  placeholder="Digite 2027 ou deixe em branco"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/60 py-2.5 pl-3.5 pr-10 text-slate-800 focus:bg-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowLoginCode(!showLoginCode)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 hover:text-slate-600"
                  title={showLoginCode ? 'Ocultar chave' : 'Mostrar chave'}
                >
                  {showLoginCode ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {loginError && (
              <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-rose-700">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <button
              type="submit"
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-slate-800 px-4 py-2.5 font-semibold text-white shadow-xs transition hover:bg-slate-700"
            >
              <Lock className="h-3.5 w-3.5" />
              Entrar no Planner 2027
            </button>
          </form>

          <div className="mt-4 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={() => completeLogin(data.profile.nickname || 'Iza')}
              className="w-full rounded-xl border border-pink-200 bg-pink-50/70 px-4 py-2 text-xs font-semibold text-pink-800 transition hover:bg-pink-100"
            >
              Acesso Rápido da {data.profile.nickname || 'Iza'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 antialiased selection:bg-sky-100 selection:text-sky-900">
      {/* Google Fonts Import */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
        body { font-family: 'Plus Jakarta Sans', sans-serif; }
        .font-serif { font-family: 'Playfair Display', Georgia, serif; }
      `}</style>

      {/* Desktop Fixed Collapsible Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-30 hidden border-r border-slate-200/70 bg-white transition-all duration-300 lg:block ${
          sidebarCollapsed ? 'w-[72px]' : 'w-64'
        }`}
      >
        <SidebarContent />
      </aside>

      {/* Mobile Top Header & Slide-Over Drawer */}
      <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-slate-200/70 bg-white/90 px-4 backdrop-blur-md lg:hidden">
        <button
          onClick={() => setMobileMenuOpen(true)}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700"
        >
          <Menu className="h-4 w-4" />
          Menu
        </button>
        <span className="font-serif text-sm font-bold text-slate-800">MY LIFE PLANNER 2027</span>
        <button
          onClick={() => setModalState({ type: 'goal', payload: null })}
          className="rounded-xl bg-slate-800 p-2 text-white"
          title="Adicionar Meta"
        >
          <Plus className="h-4 w-4" />
        </button>
      </header>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 w-72 max-w-[82vw] bg-white shadow-2xl">
            <SidebarContent isMobile />
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main
        className={`min-h-screen transition-all duration-300 ${
          sidebarCollapsed ? 'lg:pl-[72px]' : 'lg:pl-64'
        }`}
      >
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {renderActivePage()}
        </div>
      </main>

      {/* Active Modals */}
      {modalState.type === 'goal' && <GoalFormModal initial={modalState.payload} />}
      {modalState.type === 'habit' && <HabitFormModal initial={modalState.payload} />}
      {modalState.type === 'achievement' && <AchievementFormModal initial={modalState.payload} />}
      {modalState.type === 'material' && <MaterialFormModal initial={modalState.payload} />}
      {modalState.type === 'material-tx' && <MaterialTransactionsModal mat={modalState.payload} />}
      {modalState.type === 'challenge' && <ChallengeFormModal initial={modalState.payload} />}
      {modalState.type === 'review' && <ReviewFormModal initial={modalState.payload} />}
      {modalState.type === 'financial' && <FinancialFormModal initial={modalState.payload} />}

      {/* Confirmation Dialog */}
      {confirmDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-xs">
          <div className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-xl">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-rose-50 text-rose-600">
              <AlertCircle className="h-5 w-5" />
            </div>
            <h3 className="font-serif text-lg font-semibold text-slate-800">{confirmDialog.title}</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-500">{confirmDialog.message}</p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                onClick={() => setConfirmDialog(null)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50"
              >
                Cancelar
              </button>
              <button
                onClick={confirmDialog.onConfirm}
                className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-medium text-white hover:bg-rose-700"
              >
                {confirmDialog.confirmLabel || 'Confirmar'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notifications */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-xs font-medium shadow-lg transition-all ${
              t.type === 'error'
                ? 'border-rose-200 bg-rose-50 text-rose-800'
                : 'border-emerald-200 bg-white text-slate-800'
            }`}
          >
            <span
              className={`flex h-5 w-5 items-center justify-center rounded-full ${
                t.type === 'error' ? 'bg-rose-500 text-white' : 'bg-emerald-500 text-white'
              }`}
            >
              <Check className="h-3 w-3" />
            </span>
            {t.message}
          </div>
        ))}
      </div>
    </div>
  );
}