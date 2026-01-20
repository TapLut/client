'use client';

import type { Upgrade } from '@/types/game';

interface PurchaseConfirmationModalProps {
  upgrade: Upgrade;
  cost: number;
  profitIncrease: number;
  onConfirm: () => void;
  onCancel: () => void;
}

export function PurchaseConfirmationModal({
  upgrade,
  cost,
  profitIncrease,
  onConfirm,
  onCancel,
}: PurchaseConfirmationModalProps) {
  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="relative bg-white/[0.08] rounded-3xl max-w-md w-full p-6 border border-purple-500/30 shadow-2xl shadow-purple-500/20 backdrop-blur-2xl">
        {/* Liquid Glass Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent rounded-3xl pointer-events-none"></div>
        <div className="absolute inset-0 bg-gradient-to-tl from-purple-500/10 via-transparent to-transparent rounded-3xl pointer-events-none"></div>
        
        <div className="text-center relative z-10">
          <div className="text-7xl mb-4">{upgrade.icon}</div>
          <h2 className="text-2xl font-black mb-2 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Confirm Purchase</h2>
          
          <div className="bg-white/[0.08] backdrop-blur-xl rounded-2xl p-5 mb-6 space-y-4 border border-white/[0.12]">
            <div>
              <p className="text-white/60 text-sm mb-1">Buy upgrade</p>
              <p className="text-xl font-bold text-white/95">{upgrade.name} Level {upgrade.currentLevel + 1}</p>
            </div>
            
            <div className="border-t border-white/[0.08] pt-4">
              <p className="text-white/60 text-sm mb-2">Cost</p>
              <div className="flex items-center justify-center gap-2">
                <span className="text-4xl">💎</span>
                <span className="text-4xl font-black text-yellow-400">
                  {cost.toLocaleString()}
                </span>
              </div>
            </div>

            <div className="border-t border-white/[0.08] pt-4">
              <p className="text-white/60 text-sm mb-2">Profit increase</p>
              <p className="text-3xl font-black text-green-400">
                +{profitIncrease.toLocaleString()}/hr
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <button
              onClick={onConfirm}
              className="relative w-full text-white font-black text-xl py-4 rounded-2xl transition-all shadow-lg shadow-purple-500/40 active:scale-95 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600"></div>
              <div className="absolute inset-0 bg-white/[0.12] backdrop-blur-sm"></div>
              <span className="relative z-10">Confirm</span>
            </button>

            <button
              onClick={onCancel}
              className="w-full bg-white/[0.08] backdrop-blur-xl border border-white/[0.12] text-white font-medium py-3 rounded-2xl transition-all hover:bg-white/[0.12]"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
