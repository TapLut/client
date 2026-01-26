'use client';

import { Home, ShoppingBag, Users, User, ClipboardList } from 'lucide-react';
import type { TabType } from '@/types/game';

interface BottomNavProps {
  currentTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export function BottomNav({ currentTab, onTabChange }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-[#424874]/60 backdrop-blur-2xl border-t border-white/8 shadow-sm z-50">
      <div className="grid grid-cols-5 h-20">
        <button
          onClick={() => onTabChange('home')}
          className={`flex flex-col items-center justify-center gap-1 transition-all ${
            currentTab === 'home' ? 'text-white/95' : 'text-white/40 hover:text-white/60'
          }`}
        >
          <Home size={24} strokeWidth={currentTab === 'home' ? 2.5 : 2} />
          <span className="text-xs font-medium">Home</span>
          {currentTab === 'home' && (
            <div className="absolute bottom-1 w-1 h-1 bg-white/95 rounded-full"></div>
          )}
        </button>

        <button
          onClick={() => onTabChange('shop')}
          className={`flex flex-col items-center justify-center gap-1 transition-all ${
            currentTab === 'shop' ? 'text-white/95' : 'text-white/40 hover:text-white/60'
          }`}
        >
          <ShoppingBag size={24} strokeWidth={currentTab === 'shop' ? 2.5 : 2} />
          <span className="text-xs font-medium">Shop</span>
          {currentTab === 'shop' && (
            <div className="absolute bottom-1 w-1 h-1 bg-white/95 rounded-full"></div>
          )}
        </button>

        <button
          onClick={() => onTabChange('quests')}
          className={`flex flex-col items-center justify-center gap-1 transition-all ${
            currentTab === 'quests' ? 'text-white/95' : 'text-white/40 hover:text-white/60'
          }`}
        >
          <ClipboardList size={24} strokeWidth={currentTab === 'quests' ? 2.5 : 2} />
          <span className="text-xs font-medium">Earn</span>
          {currentTab === 'quests' && (
            <div className="absolute bottom-1 w-1 h-1 bg-white/95 rounded-full"></div>
          )}
        </button>

        <button
          onClick={() => onTabChange('friends')}
          className={`flex flex-col items-center justify-center gap-1 transition-all ${
            currentTab === 'friends' ? 'text-white/95' : 'text-white/40 hover:text-white/60'
          }`}
        >
          <Users size={24} strokeWidth={currentTab === 'friends' ? 2.5 : 2} />
          <span className="text-xs font-medium">Friends</span>
          {currentTab === 'friends' && (
            <div className="absolute bottom-1 w-1 h-1 bg-white/95 rounded-full"></div>
          )}
        </button>

        <button
          onClick={() => onTabChange('profile')}
          className={`flex flex-col items-center justify-center gap-1 transition-all ${
            currentTab === 'profile' ? 'text-white/95' : 'text-white/40 hover:text-white/60'
          }`}
        >
          <User size={24} strokeWidth={currentTab === 'profile' ? 2.5 : 2} />
          <span className="text-xs font-medium">Profile</span>
          {currentTab === 'profile' && (
            <div className="absolute bottom-1 w-1 h-1 bg-white/95 rounded-full"></div>
          )}
        </button>
      </div>
    </nav>
  );
}
