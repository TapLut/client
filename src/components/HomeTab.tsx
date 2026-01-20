'use client';

import { useState, useRef, useEffect } from 'react';
import type { GameState, FloatingNumber } from '@/types/game';

interface HomeTabProps {
  gameState: GameState;
  onTap: (coinsPerTap: number) => void;
}

export function HomeTab({ gameState, onTap }: HomeTabProps) {
  const [floatingNumbers, setFloatingNumbers] = useState<FloatingNumber[]>([]);
  const [tapRate, setTapRate] = useState(0);
  const [showWarning, setShowWarning] = useState(false);
  const tapTimestamps = useRef<number[]>([]);
  const floatingIdRef = useRef(0);

  useEffect(() => {
    // Calculate tap rate every second
    const interval = setInterval(() => {
      const now = Date.now();
      const recentTaps = tapTimestamps.current.filter(t => now - t < 1000);
      
      setTapRate(recentTaps.length);
      
      // Anti-cheat: warn if rate is too high (>15 taps/sec is suspicious)
      if (recentTaps.length > 15) {
        setShowWarning(true);
        setTimeout(() => setShowWarning(false), 2000);
      } else {
        setShowWarning(false);
      }
      
      // Keep only recent timestamps
      tapTimestamps.current = recentTaps;
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Remove floating numbers after animation
    const cleanup = setInterval(() => {
      setFloatingNumbers(prev => 
        prev.filter(num => Date.now() - num.id < 1000)
      );
    }, 100);

    return () => clearInterval(cleanup);
  }, []);

  const handleTap = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (showWarning) return; // Don't process taps if warning is active

    const coinsPerTap = 1;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Add floating number animation
    setFloatingNumbers(prev => [
      ...prev,
      {
        id: Date.now() + floatingIdRef.current++,
        value: coinsPerTap,
        x,
        y,
      },
    ]);

    // Update counts
    tapTimestamps.current.push(Date.now());
    
    onTap(coinsPerTap);
  };

  return (
    <div className="space-y-4 pt-55">
      {/* Zero Profit Warning Card - Liquid Glass */}
      {gameState.profitPerHour === 0 && (
        <div className="relative bg-white/8 backdrop-blur-xl border border-white/12 rounded-3xl p-4 shadow-sm overflow-hidden">
          <div className="absolute inset-0 bg-linear-to-br from-orange-500/12 to-red-500/8"></div>
          <div className="relative z-10 flex items-start gap-3">
            <span className="text-2xl">⚠️</span>
            <div>
              <h3 className="font-semibold text-orange-300/95 mb-1">Passive income is 0</h3>
              <p className="text-sm text-white/60">
                Buy upgrades in Shop to start earning while away.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Main Tap Area */}
      <div className="flex flex-col items-center justify-center min-h-105 relative">
        <p className="text-sm text-white/60 mb-3 font-medium">
          {showWarning ? '⚠️ Too fast, slow down!' : 'Tap to earn coins'}
        </p>

        {/* Tap Button - Liquid Glass */}
        <button
          onClick={handleTap}
          className={`relative w-72 h-72 rounded-full transition-all mb-4 ${
            showWarning ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105 active:scale-95'
          }`}
          disabled={showWarning}
        >
          {/* Outer glow - subtle */}
          <div className="absolute -inset-3 bg-[#A6B1E1]/20 rounded-full blur-xl"></div>
          
          {/* Main button - Liquid Glass Material */}
          <div className="relative w-full h-full rounded-full overflow-hidden shadow-xl">
            {/* Base linear */}
            <div className="absolute inset-0 bg-linear-to-br from-[#A6B1E1] via-[#8B99D8] to-[#6B7BBE]"></div>
            
            {/* Glass overlay - ultra thin */}
            <div className="absolute inset-0 bg-white/15 backdrop-blur-sm"></div>
            
            {/* Subtle highlight */}
            <div className="absolute inset-0 bg-linear-to-t from-transparent via-transparent to-white/12"></div>
            
            {/* Light refraction effect */}
            <div className="absolute top-6 right-6 w-20 h-20 bg-white/18 rounded-full blur-xl"></div>
            
            {/* Content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-8xl mb-2 filter brightness-105">💎</span>
              <span className="text-3xl font-bold text-white/95">TAP</span>
            </div>
          </div>

          {/* Floating Numbers */}
          {floatingNumbers.map((num) => (
            <div
              key={num.id}
              className="absolute text-3xl font-bold text-yellow-300 pointer-events-none animate-float-up"
              style={{
                left: num.x,
                top: num.y,
                textShadow: '0 2px 12px rgba(234, 179, 8, 0.5)',
              }}
            >
              +{num.value}
            </div>
          ))}
        </button>
      </div>

      {/* Tap Speed Indicator - Liquid Glass */}
      <div className={`relative backdrop-blur-xl rounded-3xl p-4 shadow-sm border overflow-hidden ${
        showWarning 
          ? 'bg-red-500/12 border-red-400/15' 
          : 'bg-white/8 border-white/12'
      }`}>
        <div className="absolute inset-0 bg-linear-to-br from-white/05 to-transparent"></div>
        <div className="relative z-10 text-center">
          <div className="text-xs text-white/50 mb-1 font-medium">Tap speed</div>
          <div className={`text-3xl font-black drop-shadow-lg ${
            showWarning ? 'text-red-400' : tapRate > 10 ? 'text-yellow-400' : 'text-green-400'
          }`}>
            {tapRate} <span className="text-lg">taps/sec</span>
          </div>
          {showWarning && (
            <p className="text-xs text-red-400 mt-2 font-medium drop-shadow-lg">⚠️ Slow down to continue</p>
          )}
        </div>
      </div>

      {/* Session Stats - Enhanced Glass */}
      <div className="grid grid-cols-2 gap-3">
        <div className="relative bg-linear-to-br from-green-500/10 to-emerald-500/10 border border-green-400/30 rounded-3xl p-4 backdrop-blur-xl shadow-lg overflow-hidden">
          <div className="absolute inset-0 bg-linear-to-br from-white/5 via-transparent to-transparent"></div>
          <div className="relative z-10">
            <div className="text-xs text-gray-300/90 mb-1 font-medium">Last session</div>
            <div className="text-2xl font-black text-green-400 drop-shadow-lg">+{gameState.lastSessionGain.toLocaleString()}</div>
          </div>
        </div>
        
        <div className="relative bg-linear-to-br from-blue-500/10 to-cyan-500/10 border border-blue-400/30 rounded-3xl p-4 backdrop-blur-xl shadow-lg overflow-hidden">
          <div className="absolute inset-0 bg-linear-to-br from-white/5 via-transparent to-transparent"></div>
          <div className="relative z-10">
            <div className="text-xs text-gray-300/90 mb-1 font-medium">Today&apos;s taps</div>
            <div className="text-2xl font-black text-blue-400 drop-shadow-lg">{gameState.todayTaps.toLocaleString()}</div>
          </div>
        </div>
      </div>

      {/* Daily Goal Progress - Enhanced Glass */}
      <div className="relative bg-slate-800/30 backdrop-blur-xl border border-slate-700/30 rounded-3xl p-5 shadow-lg overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-white/5 via-transparent to-transparent"></div>
        <div className="relative z-10">
          <div className="flex justify-between items-center mb-3">
            <span className="text-sm font-bold text-white drop-shadow-lg">Daily goal</span>
            <span className="text-sm font-bold text-purple-400 drop-shadow-lg">{gameState.todayTaps.toLocaleString()} / 5,000</span>
          </div>
          <div className="relative w-full bg-slate-700/30 rounded-full h-3 overflow-hidden border border-slate-600/30">
            <div
              className="bg-linear-to-r from-purple-500 via-pink-500 to-purple-600 h-3 rounded-full transition-all shadow-lg shadow-purple-500/50"
              style={{ width: `${Math.min((gameState.todayTaps / 5000) * 100, 100)}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
}
