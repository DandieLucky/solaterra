import React from 'react';
import { BarChart3, Home, Leaf, Sprout, User } from 'lucide-react';
import { MainTab } from '../types/solaterra';

interface Props {
  activeTab: MainTab;
  onSelectTab: (tab: MainTab) => void;
}

const NAV_ITEMS: Array<{ id: MainTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'beranda', label: 'Beranda', icon: Home },
  { id: 'tanaman', label: 'Tanaman', icon: Leaf },
  { id: 'budidaya', label: 'Budidaya', icon: Sprout },
  { id: 'solainsight', label: 'SOLAINSIGHT', icon: BarChart3 },
  { id: 'profil', label: 'Profil', icon: User },
];

export const BottomNav: React.FC<Props> = ({ activeTab, onSelectTab }) => {
  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] bg-white/95 backdrop-blur-md border-t border-[#E2DDD0] px-1 py-1.5 z-30">
      <div className="grid grid-cols-5 gap-0.5">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              aria-current={active ? 'page' : undefined}
              onClick={() => onSelectTab(item.id)}
              className={`flex flex-col items-center justify-center py-1.5 rounded-xl transition-colors ${
                active
                  ? 'text-[#24543A] bg-[#24543A]/10 font-semibold'
                  : 'text-[#52685B] hover:text-[#24543A]'
              }`}
            >
              <Icon className={`w-5 h-5 mb-0.5 ${active ? 'stroke-[2.4]' : 'stroke-[1.8]'}`} />
              <span className="text-[10px] leading-tight truncate max-w-full px-0.5">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
