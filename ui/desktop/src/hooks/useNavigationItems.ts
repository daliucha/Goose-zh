import {
  Home,
  MessageSquare,
  FileText,
  AppWindow,
  Clock,
  Puzzle,
  Settings,
  Zap,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { defineMessages } from '../i18n';

const i18n = defineMessages({
  home: { id: 'navigation.home', defaultMessage: 'Home' },
  chat: { id: 'navigation.chat', defaultMessage: 'Chat' },
  recipes: { id: 'navigation.recipes', defaultMessage: 'Recipes' },
  skills: { id: 'navigation.skills', defaultMessage: 'Skills' },
  apps: { id: 'navigation.apps', defaultMessage: 'Apps' },
  scheduler: { id: 'navigation.scheduler', defaultMessage: 'Scheduler' },
  extensions: { id: 'navigation.extensions', defaultMessage: 'Extensions' },
  settings: { id: 'navigation.settings', defaultMessage: 'Settings' },
});

export interface NavItem {
  id: string;
  path: string;
  label: string;
  icon: LucideIcon;
  getTag?: () => string;
  tagAlign?: 'left' | 'right';
  hasSubItems?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', path: '/', label: 'Home', icon: Home },
  { id: 'chat', path: '/pair', label: 'Chat', icon: MessageSquare, hasSubItems: true },
  { id: 'recipes', path: '/recipes', label: 'Recipes', icon: FileText },
  { id: 'skills', path: '/skills', label: 'Skills', icon: Zap },
  { id: 'apps', path: '/apps', label: 'Apps', icon: AppWindow },
  { id: 'scheduler', path: '/schedules', label: 'Scheduler', icon: Clock },
  { id: 'extensions', path: '/extensions', label: 'Extensions', icon: Puzzle },
  { id: 'settings', path: '/settings', label: 'Settings', icon: Settings },
];

export function getNavItemMessage(id: string) {
  return i18n[id as keyof typeof i18n];
}

export function getNavItemById(id: string): NavItem | undefined {
  return NAV_ITEMS.find((item) => item.id === id);
}
