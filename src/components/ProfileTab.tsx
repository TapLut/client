'use client';

import { useState } from 'react';
import { RefreshCw, HelpCircle, MessageCircle } from 'lucide-react';
import type { GameState } from '@/types/game';

interface ProfileTabProps {
  gameState: GameState;
  username?: string;
  onSync?: () => void;
}

export function ProfileTab({ gameState, username = 'Player', onSync }: ProfileTabProps) {
  const [syncing, setSyncing] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [hapticsEnabled, setHapticsEnabled] = useState(true);

  const handleSync = () => {
    setSyncing(true);
    if (onSync) {
      onSync();
    }
    setTimeout(() => {
      setSyncing(false);
    }, 1500);
  };

  const handleHowToPlay = () => {
    alert('How to Play:\n\n1. Tap to earn coins instantly\n2. You earn passive income per hour\n3. Buy upgrades to increase profit per hour\n4. Invite friends to get bonus coins\n\nKeep tapping and upgrading!');
  };

  const handleSupport = () => {
    window.open('https://t.me/taplut_community', '_blank');
  };

  return (
    <div className="space-y-5 pb-4">
      {/* Detailed Stats Header - Liquid Glass */}
      <div className="relative bg-white/8 backdrop-blur-xl rounded-3xl p-6 shadow-sm border border-white/12 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-white/5 to-transparent"></div>
        
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-16 h-16 rounded-2xl bg-white/12 backdrop-blur-xl flex items-center justify-center text-3xl border border-white/15 shadow-sm">
                💰
              </div>
              <div>
                <h2 className="text-xl font-bold text-white/95">{username}</h2>
                <p className="text-sm text-white/50">Level {gameState.level}</p>
              </div>
            </div>

            <div className="bg-white/12 backdrop-blur-xl border border-white/15 rounded-2xl px-4 py-2 shadow-sm">
              <div className="text-xs text-white/50">Level</div>
              <div className="text-2xl font-bold text-white/95">{gameState.level}</div>
            </div>
          </div>

          {/* Balance Display */}
          <div className="text-center mb-4">
            <div className="flex items-center justify-center gap-2 mb-1">
              <span className="text-4xl">💎</span>
              <span className="text-5xl font-bold text-white/95 tracking-tight">
                {gameState.balance.toLocaleString()}
              </span>
            </div>
            <div className="text-sm text-white/50 font-medium">Total Balance</div>
          </div>

          {/* Level Progress Bar */}
          <div className="w-full">
            <div className="flex justify-between text-xs text-white/50 mb-2 font-medium">
              <span>Progress to Level {gameState.level + 1}</span>
              <span>65%</span>
            </div>
            <div className="relative w-full bg-white/8 backdrop-blur-xl rounded-full h-2.5 overflow-hidden border border-white/12">
              <div className="bg-linear-to-r from-[#A6B1E1] to-[#8B99D8] h-2.5 rounded-full shadow-md" style={{ width: '65%' }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Economy Stats - Liquid Glass Cards */}
      <div className="grid grid-cols-2 gap-3">
        <div className="relative bg-white/8 backdrop-blur-xl rounded-2xl p-4 border border-white/12 shadow-sm overflow-hidden">
          <div className="absolute inset-0 bg-linear-to-br from-green-400/8 to-transparent"></div>
          <div className="relative z-10">
            <div className="text-xs text-white/50 mb-1 font-medium">Profit / Hour</div>
            <div className="text-2xl font-bold text-green-400/95">+{gameState.profitPerHour.toLocaleString()}</div>
          </div>
        </div>

        <div className="relative bg-white/8 backdrop-blur-xl rounded-2xl p-4 border border-white/12 shadow-sm overflow-hidden">
          <div className="absolute inset-0 bg-linear-to-br from-blue-400/8 to-transparent"></div>
          <div className="relative z-10">
            <div className="text-xs text-white/50 mb-1 font-medium">Today&apos;s Taps</div>
            <div className="text-2xl font-bold text-blue-400/95">{gameState.todayTaps.toLocaleString()}</div>
          </div>
        </div>

        <div className="relative bg-white/8 backdrop-blur-xl rounded-2xl p-4 border border-white/12 shadow-sm overflow-hidden">
          <div className="absolute inset-0 bg-linear-to-br from-purple-400/8 to-transparent"></div>
          <div className="relative z-10">
            <div className="text-xs text-white/50 mb-1 font-medium">Total Earned</div>
            <div className="text-2xl font-bold text-purple-400/95">{gameState.totalEarned.toLocaleString()}</div>
          </div>
        </div>

        <div className="relative bg-white/8 backdrop-blur-xl rounded-2xl p-4 border border-white/12 shadow-sm overflow-hidden">
          <div className="absolute inset-0 bg-linear-to-br from-cyan-400/8 to-transparent"></div>
          <div className="relative z-10">
            <div className="text-xs text-white/50 mb-1 font-medium">Referral Bonus</div>
            <div className="text-2xl font-bold text-cyan-400/95">{gameState.totalReferralCoins.toLocaleString()}</div>
          </div>
        </div>
      </div>

      {/* Earnings Breakdown - Liquid Glass */}
      <div className="relative bg-white/8 backdrop-blur-xl border border-white/12 rounded-3xl p-5 shadow-sm overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-white/5 to-transparent"></div>
        <div className="relative z-10">
          <h3 className="font-semibold mb-4 text-lg text-white/95">Earnings Breakdown</h3>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-white/8">
              <div className="flex items-center gap-2">
                <span className="text-2xl">👆</span>
                <span className="text-white/80 font-medium">Tap Earnings</span>
              </div>
              <span className="text-lg font-semibold text-yellow-400/95">
                {(gameState.totalEarned - gameState.totalReferralCoins).toLocaleString()}
              </span>
            </div>

            <div className="flex justify-between items-center pb-3 border-b border-white/8">
              <div className="flex items-center gap-2">
                <span className="text-2xl">👥</span>
                <span className="text-white/80 font-medium">Referral Bonus</span>
              </div>
              <span className="text-lg font-semibold text-cyan-400/95">
                {gameState.totalReferralCoins.toLocaleString()}
              </span>
            </div>

            <div className="flex justify-between items-center pb-3 border-b border-white/8">
              <div className="flex items-center gap-2">
                <span className="text-2xl">😴</span>
                <span className="text-white/80 font-medium">Last Session</span>
              </div>
              <span className="text-lg font-semibold text-green-400/95">
                +{gameState.lastSessionGain.toLocaleString()}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="text-2xl">📊</span>
                <span className="text-white/80 font-medium">Active Upgrades</span>
              </div>
              <span className="text-lg font-semibold text-purple-400/95">
                {gameState.upgrades.filter(u => u.currentLevel > 0).length} / {gameState.upgrades.length}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Actions - Liquid Glass Buttons */}
      <div className="space-y-3">
        <button
          onClick={handleSync}
          disabled={syncing}
          className="relative w-full flex items-center justify-center gap-3 text-white font-semibold py-4 rounded-2xl transition-all shadow-md active:scale-[0.98] overflow-hidden"
        >
          <div className="absolute inset-0 bg-linear-to-r from-[#A6B1E1] to-[#6B7BBE]"></div>
          <div className="absolute inset-0 bg-white/12 backdrop-blur-sm"></div>
          <div className="absolute inset-0 bg-linear-to-t from-transparent to-white/8"></div>
          <RefreshCw size={22} className={`relative z-10 ${syncing ? 'animate-spin' : ''}`} />
          <span className="relative z-10">{syncing ? 'Syncing...' : 'Sync Now'}</span>
        </button>

        <button
          onClick={handleHowToPlay}
          className="relative w-full flex items-center justify-center gap-3 text-white/80 font-medium py-4 rounded-2xl transition-all active:scale-[0.98] overflow-hidden"
        >
          <div className="absolute inset-0 bg-white/8 backdrop-blur-xl border border-white/12"></div>
          <div className="absolute inset-0 bg-linear-to-br from-white/5 to-transparent"></div>
          <HelpCircle size={22} className="relative z-10" />
          <span className="relative z-10">How to Play</span>
        </button>

        <button
          onClick={handleSupport}
          className="relative w-full flex items-center justify-center gap-3 text-white/80 font-medium py-4 rounded-2xl transition-all active:scale-[0.98] overflow-hidden"
        >
          <div className="absolute inset-0 bg-white/8 backdrop-blur-xl border border-white/12"></div>
          <div className="absolute inset-0 bg-linear-to-br from-white/5 to-transparent"></div>
          <MessageCircle size={22} className="relative z-10" />
          <span className="relative z-10">Support / Community</span>
        </button>
      </div>

      {/* Settings - Liquid Glass */}
      <div className="relative bg-white/8 backdrop-blur-xl border border-white/12 rounded-3xl p-5 shadow-sm overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-white/5 to-transparent"></div>
        <div className="relative z-10">
          <h3 className="font-semibold mb-4 text-lg text-white/95">Settings</h3>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-white/8">
              <div>
                <div className="font-medium text-white/90">Sound Effects</div>
                <div className="text-xs text-white/50">Play sounds when tapping</div>
              </div>
              <button
                onClick={() => setSoundEnabled(!soundEnabled)}                aria-label={soundEnabled ? 'Disable sound effects' : 'Enable sound effects'}
                aria-pressed={soundEnabled}                className={`w-14 h-8 rounded-full transition-all border ${
                  soundEnabled ? 'bg-linear-to-r from-[#A6B1E1] to-[#6B7BBE] border-[#A6B1E1]/30' : 'bg-white/8 backdrop-blur-xl border-white/12'
                }`}
              >
                <div className={`w-6 h-6 bg-white rounded-full shadow-md transition-transform ${
                  soundEnabled ? 'translate-x-7' : 'translate-x-1'
                }`}></div>
              </button>
            </div>

            <div className="flex justify-between items-center pb-4 border-b border-white/8">
              <div>
                <div className="font-medium text-white/90">Haptic Feedback</div>
                <div className="text-xs text-white/50">Vibrate on tap</div>
              </div>
              <button
                onClick={() => setHapticsEnabled(!hapticsEnabled)}                aria-label={hapticsEnabled ? 'Disable haptic feedback' : 'Enable haptic feedback'}
                aria-pressed={hapticsEnabled}                className={`w-14 h-8 rounded-full transition-all border ${
                  hapticsEnabled ? 'bg-linear-to-r from-[#A6B1E1] to-[#6B7BBE] border-[#A6B1E1]/30' : 'bg-white/8 backdrop-blur-xl border-white/12'
                }`}
              >
                <div className={`w-6 h-6 bg-white rounded-full shadow-md transition-transform ${
                  hapticsEnabled ? 'translate-x-7' : 'translate-x-1'
                }`}></div>
              </button>
            </div>

            <div className="flex justify-between items-center">
              <div>
                <div className="font-medium text-white/90">Dark Mode</div>
                <div className="text-xs text-white/50">Always enabled</div>
              </div>
              <button
                disabled                aria-label="Dark mode enabled"
                aria-pressed={true}                className="w-14 h-8 rounded-full bg-linear-to-r from-[#A6B1E1] to-[#6B7BBE] border border-[#A6B1E1]/30 cursor-not-allowed opacity-50"
              >
                <div className="w-6 h-6 bg-white rounded-full shadow-md translate-x-7"></div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* App Info */}
      <div className="text-center text-sm text-white/30 pb-4">
        <p className="font-medium">Taplut v1.0.0</p>
        <p className="mt-1">Telegram Mini App</p>
      </div>
    </div>
  );
}
