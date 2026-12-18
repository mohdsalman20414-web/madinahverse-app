import React from 'react';
import { BookOpen, Compass, HeartHandshake, Home } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import type { TabId } from '../types/navigation';

interface BottomNavBarProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
}

export const BottomNavBar: React.FC<BottomNavBarProps> = ({ activeTab, onSelectTab }) => {
  const { t } = useLanguage();

  const navItems: Array<{
    id: TabId;
    label: string;
    icon: React.FC<{ className?: string; strokeWidth?: number }>;
  }> = [
    { id: 'home', label: t.navHome, icon: Home },
    { id: 'quran', label: t.navQuran, icon: BookOpen },
    { id: 'worship', label: t.navWorship, icon: HeartHandshake },
    { id: 'explore', label: t.navExplore, icon: Compass },
  ];

  return (
    <nav
      aria-label="Primary navigation"
      className="fixed bottom-0 left-0 right-0 z-30 border-t border-line bg-card pb-safe"
    >
      <div className="mx-auto grid h-16 max-w-5xl grid-cols-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex min-h-[48px] flex-col items-center justify-center gap-1 px-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand-ink cursor-pointer ${
                isActive ? 'text-brand-ink' : 'text-muted hover:text-ink'
              }`}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-1/2 h-[2.5px] w-10 -translate-x-1/2 rounded-b-full bg-gold"
                />
              )}
              <Icon
                className={`h-[21px] w-[21px] shrink-0 ${
                  isActive ? 'text-brand-ink' : 'text-muted'
                }`}
                strokeWidth={isActive ? 2.25 : 1.75}
              />
              <span
                className={`text-[11px] leading-none tracking-tight whitespace-nowrap ${
                  isActive ? 'font-bold text-brand-ink' : 'font-medium text-muted'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
