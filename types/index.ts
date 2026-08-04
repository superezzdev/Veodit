import type { LucideIcon } from "lucide-react";

export interface NavLink {
  label: string;
  href: string;
}

export interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
  comingSoon?: boolean;
}

export interface WorkflowStep {
  step: number;
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface PricingTier {
  name: string;
  description: string;
  monthlyPrice: number;
  yearlyPrice: number;
  features: string[];
  cta: string;
  highlighted?: boolean;
  badge?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FooterSection {
  title: string;
  links: { label: string; href: string; external?: boolean }[];
}

export interface ComparisonItem {
  label: string;
  traditional: boolean;
  ai: boolean;
}

export interface GitHubRepoData {
  owner: string;
  repo: string;
  url: string;
  stars: number;
  forks: number;
  language: string;
  description: string;
}
