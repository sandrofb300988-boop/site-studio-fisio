import { Activity, HeartPulse, ShieldCheck, Users, Brain, Move } from 'lucide-react';
import { ServiceItem, Testimonial, NavItem } from './types';

// User provided hosted image URL
export const LOGO_SRC = "https://i.ibb.co/WvycdS7n/studio.jpg";

export const WHATSAPP_NUMBER = "555199660344";
export const PHONE_DISPLAY = "(51) 99966-0344";
export const ADDRESS = "R. Santa Fé, 793 - Santa Fe, Gravataí - RS, 94060-100";
export const GOOGLE_MAPS_URL = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3466.678768846366!2d-51.0044567!3d-29.9463566!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95190d3b6a6c0b3b%3A0x6b6b6b6b6b6b6b6b!2sR.%20Santa%20F%C3%A9%2C%20793%20-%20Santa%20F%C3%A9%2C%20Gravata%C3%AD%20-%20RS%2C%2094060-100!5e0!3m2!1spt-BR!2sbr!4v1600000000000!5m2!1spt-BR!2sbr";

export const NAV_ITEMS: NavItem[] = [
  { label: 'Início', href: '#home' },
  { label: 'Sobre', href: '#about' },
  { label: 'Serviços', href: '#services' },
  { label: 'Avaliações', href: '#reviews' },
  { label: 'Contato', href: '#contact' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'clinical',
    title: 'Pilates Clínico',
    description: 'Tratamento focado em alívio de dores, aumento de mobilidade, fortalecimento muscular e melhoria da qualidade de vida através de movimentos controlados e personalizados.',
    icon: Activity
  },
  {
    id: 'pain',
    title: 'Pilates para Dor Lombar',
    description: 'Protocolo especializado para alívio de dores lombares e ciática. Nossos pacientes relatam melhora significativa e descobrem um tratamento completo para limitações físicas.',
    icon: ShieldCheck
  },
  {
    id: 'neuro',
    title: 'Pilates Neurológico',
    description: 'Atendimento especializado para condições neurológicas, incluindo esclerose múltipla. Abordagem adaptada com profissionais capacitados para proporcionar mobilidade e autonomia.',
    icon: Brain
  },
  {
    id: 'physio',
    title: 'Fisioterapia Integrada',
    description: 'Tratamentos personalizados para recuperação de lesões e limitações físicas. Combinamos técnicas modernas de fisioterapia com abordagem individualizada.',
    icon: HeartPulse
  },
  {
    id: 'beginners',
    title: 'Pilates para Iniciantes',
    description: 'Comece sua jornada no pilates de forma segura e adaptada. Perfeito para quem nunca praticou e busca melhorar condicionamento físico e bem-estar.',
    icon: Users
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Luiz Fernando Ruffoni',
    text: 'Profissionais excelentes! Fui em busca de aliviar minha dor ciática e descobri no pilates um tratamento completo para todas as limitações do meu corpo! Recomendo muito!',
    rating: 5,
    highlight: true
  },
  {
    id: '2',
    name: 'Cleber Camejo Vega',
    text: 'Ótimo atendimento, profissionais capacitados de grande sabedoria! Sou portador de esclerose múltipla e estou sendo ajudado neste estúdio. Recomendo.',
    rating: 5,
    highlight: true
  },
  {
    id: '3',
    name: 'Mayara Lenarth',
    text: 'Profissionalismo e ambiente acolhedor. Nota 5,0 com certeza!',
    rating: 5,
    highlight: false
  }
];