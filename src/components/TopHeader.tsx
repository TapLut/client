'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { TabType } from '@/types/game';

interface TopHeaderProps {
  balance: number;
  profitPerHour: number;
  level: number;
  todayTaps: number;
  currentTab: TabType;
  username?: string;
}

export function TopHeader({ balance, profitPerHour, level, todayTaps, currentTab, username = 'Player' }: TopHeaderProps) {
  const [isCollapsed, setIsCollapsed] = useState(true);

  // Don't show header on Friends and Profile tabs
  if (currentTab === 'friends' || currentTab === 'profile') {
    return null;
  }

  // Shop tab - collapsible version
  if (currentTab === 'shop') {
    return (
      <header className="fixed top-0 left-0 right-0 bg-[#424874]/60 backdrop-blur-2xl z-40 border-b border-white/[0.08] shadow-sm">
        <div className="px-4 py-3">
          {isCollapsed ? (
            // Collapsed state - Liquid Glass
            <button
              onClick={() => setIsCollapsed(false)}
              className="w-full relative bg-white/[0.08] backdrop-blur-xl rounded-2xl p-3 border border-white/[0.12] shadow-sm overflow-hidden flex items-center justify-between active:scale-[0.98] transition-transform"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.08] to-transparent"></div>
              <div className="relative z-10 flex items-center gap-3">
                <span className="text-2xl">💎</span>
                <span className="text-xl font-bold text-white/95">{balance.toLocaleString()}</span>
              </div>
              <ChevronDown className="relative z-10 text-white/60" size={20} />
            </button>
          ) : (
            // Expanded state - Liquid Glass
            <div>
              <div className="relative bg-white/[0.08] backdrop-blur-xl rounded-3xl p-4 mb-3 shadow-sm border border-white/[0.12] overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.08] to-transparent"></div>
                
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 rounded-2xl bg-white/[0.12] backdrop-blur-xl flex items-center justify-center text-xl border border-white/[0.15] shadow-sm">
                        💰
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-white/95">{username}</div>
                        <div className="text-xs text-white/50">Level {level}</div>
                      </div>
                    </div>

                    <button
                      onClick={() => setIsCollapsed(true)}
                      aria-label="Collapse header"
                      className="bg-white/[0.12] backdrop-blur-xl border border-white/[0.15] rounded-xl px-3 py-1.5 shadow-sm hover:bg-white/[0.15] transition-colors active:scale-95"
                    >
                      <ChevronUp className="text-white/95" size={18} />
                    </button>
                  </div>

                  <div className="text-center">
                    <div className="flex items-center justify-center gap-2 mb-1">
                      <span className="text-3xl">💎</span>
                      <span className="text-4xl font-bold text-white/95 tracking-tight">
                        {balance.toLocaleString()}
                      </span>
                    </div>
                    <div className="text-xs text-white/50 font-medium">Total Balance</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="relative bg-white/[0.08] backdrop-blur-xl rounded-2xl p-2.5 border border-white/[0.12] shadow-sm overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-green-400/[0.08] to-transparent"></div>
                  <div className="relative z-10">
                    <div className="text-xs text-white/50 mb-0.5">Profit / hour</div>
                    <div className="text-lg font-semibold text-green-400/95">+{profitPerHour.toLocaleString()}</div>
                  </div>
                </div>
                
                <div className="relative bg-white/[0.08] backdrop-blur-xl rounded-2xl p-2.5 border border-white/[0.12] shadow-sm overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-400/[0.08] to-transparent"></div>
                  <div className="relative z-10">
                    <div className="text-xs text-white/50 mb-0.5">Today&apos;s taps</div>
                    <div className="text-lg font-semibold text-blue-400/95">{todayTaps.toLocaleString()}</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>
    );
  }

  // Home tab - Liquid Glass
  return (
    <header className="fixed top-0 left-0 right-0 bg-[#424874]/60 backdrop-blur-2xl z-40 border-b border-white/[0.08] shadow-sm">
      <div className="px-4 py-4">
        {/* Main Balance Card - Liquid Glass */}
        <div className="relative bg-white/[0.08] backdrop-blur-xl rounded-3xl p-5 mb-3 shadow-sm border border-white/[0.12] overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-white/[0.08] to-transparent"></div>
          
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-3">
              {/* User Identity */}
              <div className="flex items-center gap-2">
                <div className="w-12 h-12 rounded-2xl bg-white/[0.12] backdrop-blur-xl flex items-center justify-center text-2xl border border-white/[0.15] shadow-sm">
                  💰
                </div>
                <div>
                  <div className="text-sm font-semibold text-white/95">{username}</div>
                  <div className="text-xs text-white/50">Level {level}</div>
                </div>
              </div>

              {/* Level Badge */}
              <div className="bg-white/[0.12] backdrop-blur-xl border border-white/[0.15] rounded-2xl px-4 py-2 shadow-sm">
                <div className="text-xs text-white/50">Level</div>
                <div className="text-xl font-semibold text-white/95">{level}</div>
              </div>
            </div>

            {/* Balance Display */}
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-1">
                <span className="text-4xl">💎</span>
                <span className="text-5xl font-bold text-white/95 tracking-tight">
                  {balance.toLocaleString()}
                </span>
              </div>
              <div className="text-sm text-white/50 font-medium">Total Balance</div>
            </div>
          </div>
        </div>

        {/* Stats Row - Liquid Glass Cards */}
        <div className="grid grid-cols-2 gap-3">
          <div className="relative bg-white/[0.08] backdrop-blur-xl rounded-2xl p-3 border border-white/[0.12] shadow-sm overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-green-400/[0.08] to-transparent"></div>
            <div className="relative z-10">
              <div className="text-xs text-white/50 mb-1">Profit / hour</div>
              <div className="text-xl font-semibold text-green-400/95">+{profitPerHour.toLocaleString()}</div>
            </div>
          </div>
          
          <div className="relative bg-white/[0.08] backdrop-blur-xl rounded-2xl p-3 border border-white/[0.12] shadow-sm overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400/[0.08] to-transparent"></div>
            <div className="relative z-10">
              <div className="text-xs text-white/50 mb-1">Today&apos;s taps</div>
              <div className="text-xl font-semibold text-blue-400/95">{todayTaps.toLocaleString()}</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
