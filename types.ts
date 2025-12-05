import { LucideIcon } from 'lucide-react';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface Testimonial {
  id: string;
  name: string;
  text?: string;
  rating: number;
  highlight?: boolean;
}

export interface NavItem {
  label: string;
  href: string;
}
