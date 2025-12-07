import { LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface PricingTier {
  name: string;
  price: string;
  description: string;
  features: string[];
  cta: string;
  highlight?: boolean;
}

export interface CodeSnippet {
  language: 'node' | 'python' | 'curl';
  label: string;
  code: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
