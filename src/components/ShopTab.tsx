'use client';

import { useState } from 'react';
import type { GameState, Upgrade } from '@/types/game';
import { PurchaseConfirmationModal } from './PurchaseConfirmationModal';
import { NotEnoughCoinsModal } from './NotEnoughCoinsModal';

interface ShopTabProps {
  gameState: GameState;
  updateGameState: (updates: Partial<GameState>) => void;
  onGoHome?: () => void;
}

export function ShopTab({ gameState, updateGameState, onGoHome }: ShopTabProps) {
  const [selectedUpgrade, setSelectedUpgrade] = useState<Upgrade | null>(null);
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);
  const [showNotEnoughModal, setShowNotEnoughModal] = useState(false);
  const [coinsNeeded, setCoinsNeeded] = useState(0);

  const calculateUpgradeCost = (upgrade: Upgrade): number => {
    return Math.floor(upgrade.baseCost * Math.pow(upgrade.costMultiplier, upgrade.currentLevel));
  };

  const calculateUpgradeProfit = (upgrade: Upgrade, level: number): number => {
    return Math.floor(upgrade.baseProfit * Math.pow(upgrade.profitMultiplier, level));
  };

  const handleBuyClick = (upgrade: Upgrade) => {
    const cost = calculateUpgradeCost(upgrade);
    
    if (gameState.balance >= cost) {
      setSelectedUpgrade(upgrade);
      setShowPurchaseModal(true);
    } else {
      setCoinsNeeded(cost - gameState.balance);
      setShowNotEnoughModal(true);
    }
  };

  const handleConfirmPurchase = () => {
    if (!selectedUpgrade) return;

    const cost = calculateUpgradeCost(selectedUpgrade);
    const currentProfit = calculateUpgradeProfit(selectedUpgrade, selectedUpgrade.currentLevel);
    const nextProfit = calculateUpgradeProfit(selectedUpgrade, selectedUpgrade.currentLevel + 1);
    const profitIncrease = nextProfit - currentProfit;

    // Update game state
    const updatedUpgrades = gameState.upgrades.map(u =>
      u.id === selectedUpgrade.id
        ? { ...u, currentLevel: u.currentLevel + 1 }
        : u
    );

    updateGameState({
      balance: gameState.balance - cost,
      profitPerHour: gameState.profitPerHour + profitIncrease,
      upgrades: updatedUpgrades,
    });

    setShowPurchaseModal(false);
    setSelectedUpgrade(null);
  };

  return (
    <div className="space-y-5 pt-20">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-2 text-white/95">Shop</h1>
        <p className="text-white/50">Spend coins to increase Profit per Hour</p>
      </div>

      {/* Info Card - Liquid Glass */}
      <div className="relative bg-white/[0.08] backdrop-blur-xl border border-white/[0.12] rounded-3xl p-4 shadow-sm overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-400/[0.06] to-transparent"></div>
        <div className="relative z-10 flex items-start gap-3">
          <span className="text-2xl">💡</span>
          <div className="text-sm">
            <p className="text-white/80 mb-1 font-medium">
              Each purchase increases the upgrade level.
            </p>
            <p className="text-white/50">
              Costs increase with each level.
            </p>
          </div>
        </div>
      </div>

      {/* Upgrades List */}
      <div className="space-y-3">
        {gameState.upgrades.map((upgrade) => {
          const cost = calculateUpgradeCost(upgrade);
          const currentProfit = upgrade.currentLevel > 0 
            ? calculateUpgradeProfit(upgrade, upgrade.currentLevel)
            : 0;
          const nextProfit = calculateUpgradeProfit(upgrade, upgrade.currentLevel + 1);
          const canAfford = gameState.balance >= cost;

          return (
            <div
              key={upgrade.id}
              className="relative bg-white/[0.08] backdrop-blur-xl rounded-3xl p-4 border border-white/[0.12] shadow-sm hover:bg-white/[0.10] transition-all"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] to-transparent rounded-3xl"></div>
              <div className="relative z-10 flex gap-4">
                {/* Icon */}
                <div className="w-16 h-16 bg-white/[0.12] backdrop-blur-xl border border-white/[0.15] rounded-2xl flex items-center justify-center text-4xl flex-shrink-0 shadow-sm">
                  {upgrade.icon}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-lg text-white/95">{upgrade.name}</h3>
                      <p className="text-sm text-white/50">{upgrade.description}</p>
                    </div>
                    <span className="text-xs px-3 py-1.5 bg-white/[0.12] backdrop-blur-xl border border-white/[0.15] rounded-full text-white/80 font-semibold whitespace-nowrap ml-2">
                      LV {upgrade.currentLevel}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-3 mb-3 text-sm">
                    {currentProfit > 0 && (
                      <span className="text-white/50">
                        Now: <span className="text-white/90 font-medium">+{currentProfit.toLocaleString()}/hr</span>
                      </span>
                    )}
                    <span className="text-white/50">
                      Next: <span className="text-green-400/95 font-semibold">+{nextProfit.toLocaleString()}/hr</span>
                    </span>
                  </div>

                  {/* Cost and Buy Button */}
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 flex-1">
                      <span className="text-2xl">💎</span>
                      <span className={`text-xl font-bold ${
                        canAfford ? 'text-yellow-400/95' : 'text-red-400/95'
                      }`}>
                        {cost.toLocaleString()}
                      </span>
                    </div>

                    <button
                      onClick={() => handleBuyClick(upgrade)}
                      disabled={!canAfford}
                      className={`relative px-6 py-3 rounded-2xl font-semibold text-base transition-all overflow-hidden ${
                        canAfford
                          ? 'text-white shadow-md active:scale-95'
                          : 'bg-white/[0.05] backdrop-blur-xl text-white/30 cursor-not-allowed border border-white/[0.08]'
                      }`}
                    >
                      {canAfford && (
                        <>
                          <div className="absolute inset-0 bg-gradient-to-r from-[#A6B1E1] to-[#6B7BBE]"></div>
                          <div className="absolute inset-0 bg-white/[0.12] backdrop-blur-sm"></div>
                          <div className="absolute inset-0 bg-gradient-to-t from-transparent to-white/[0.08]"></div>
                        </>
                      )}
                      <span className="relative z-10">{canAfford ? 'Buy' : 'Locked'}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modals */}
      {showPurchaseModal && selectedUpgrade && (
        <PurchaseConfirmationModal
          upgrade={selectedUpgrade}
          cost={calculateUpgradeCost(selectedUpgrade)}
          profitIncrease={
            calculateUpgradeProfit(selectedUpgrade, selectedUpgrade.currentLevel + 1) -
            (selectedUpgrade.currentLevel > 0 
              ? calculateUpgradeProfit(selectedUpgrade, selectedUpgrade.currentLevel)
              : 0)
          }
          onConfirm={handleConfirmPurchase}
          onCancel={() => {
            setShowPurchaseModal(false);
            setSelectedUpgrade(null);
          }}
        />
      )}

      {showNotEnoughModal && (
        <NotEnoughCoinsModal
          coinsNeeded={coinsNeeded}
          onClose={() => setShowNotEnoughModal(false)}
          onGoTap={onGoHome}
        />
      )}
    </div>
  );
}
