// ==========================================
// Core TypeScript Interfaces & Types
// ==========================================

export interface NavItem {
  id: string;
  label: string;
  href: string;
  isExternal?: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  area?: string;
  location?: string;
  imageUrl: string;
  link?: string;
}

export interface MetricItem {
  id: string;
  value: string;
  label: string;
}

export interface CompanyInfo {
  name: string;
  tagline: string;
  email: string;
  phone: string;
  address: string;
  socials: {
    platform: string;
    url: string;
  }[];
}
