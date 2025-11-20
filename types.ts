export interface Project {
  id: string;
  title: string;
  client: string;
  category: string;
  image: string;
  description: string;
  challenge?: string;
  solution?: string;
  tags: string[];
  stats?: string; // e.g., "+200% Engagement"
}

export interface Category {
  id: string;
  label: string;
  isActive?: boolean;
}

export enum AppState {
  WELCOME = 'WELCOME',
  PORTFOLIO = 'PORTFOLIO'
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
}