'use client';

import { X } from 'lucide-react';

interface OfflineEarningsModalProps {
  earnings: number;
  timeAway: string;
  profitPerHour: number;
  onCollect: () => void;
  onClose: () => void;
}

export function OfflineEarningsModal({
  earnings,
  timeAway,
  profitPerHour,
  onCollect,
  onClose,
}: OfflineEarningsModalProps) {
  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="relative bg-white/[0.08] rounded-3xl max-w-md w-full p-6 border border-white/10 shadow-2xl shadow-black/40 backdrop-blur-2xl">
        {/* Liquid Glass Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent rounded-3xl pointer-events-none"></div>
        <div className="absolute inset-0 bg-gradient-to-tl from-[#A6B1E1]/10 via-transparent to-transparent rounded-3xl pointer-events-none"></div>
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors z-10"
        >
          <X size={24} />
        </button>

        <div className="text-center relative z-10">
          <div className="text-7xl mb-4 animate-bounce">🎉</div>
          <h2 className="text-3xl font-black mb-2 bg-gradient-to-r from-[#F4EEFF] via-[#DCD6F7] to-[#A6B1E1] bg-clip-text text-transparent">Welcome Back!</h2>
          <p className="text-white/60 mb-6">You earned coins while away</p>

          <div className="relative bg-gradient-to-br from-green-500/10 to-emerald-500/10 border-2 border-green-400/30 rounded-3xl p-6 mb-6 backdrop-blur">
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-3xl"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent rounded-3xl"></div>
            <div className="relative z-10">
              <div className="text-6xl font-black text-green-400 mb-2">
                +{earnings.toLocaleString()}
              </div>
              <div className="flex items-center justify-center gap-2">
                <span className="text-3xl">💎</span>
                <span className="text-white/80 text-lg font-medium">coins</span>
              </div>
            </div>
          </div>

          <div className="relative bg-white/[0.05] backdrop-blur-xl rounded-2xl p-4 mb-6 space-y-3 text-sm border border-white/10">
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent rounded-2xl pointer-events-none"></div>
            <div className="relative z-10 space-y-3">
              <div className="flex justify-between">
                <span className="text-white/60">Time away:</span>
                <span className="text-white font-bold">{timeAway}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">Your profit rate:</span>
                <span className="text-green-400 font-bold">+{profitPerHour.toLocaleString()}/hr</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">Offline cap:</span>
                <span className="text-yellow-400 font-bold">Up to 3 hours</span>
              </div>
            </div>
          </div>

          <button
            onClick={onCollect}
            className="relative w-full bg-gradient-to-br from-[#A6B1E1] to-[#424874] text-white font-black text-xl py-4 rounded-2xl transition-all shadow-lg shadow-[#A6B1E1]/30 active:scale-95 overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#A6B1E1] to-[#424874] rounded-2xl"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl"></div>
            <span className="relative z-10">Collect</span>
          </button>

          <button
            onClick={onClose}
            className="w-full mt-3 text-white/60 hover:text-white transition-colors py-2 font-medium"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
