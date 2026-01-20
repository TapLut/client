'use client';

interface NotEnoughCoinsModalProps {
  coinsNeeded: number;
  onClose: () => void;
  onGoTap?: () => void;
}

export function NotEnoughCoinsModal({ coinsNeeded, onClose, onGoTap }: NotEnoughCoinsModalProps) {
  const handleGoTap = () => {
    if (onGoTap) {
      onGoTap();
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="relative bg-white/[0.08] rounded-3xl max-w-md w-full p-6 border border-red-500/30 shadow-2xl shadow-red-500/20 backdrop-blur-2xl">
        {/* Liquid Glass Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent rounded-3xl pointer-events-none"></div>
        <div className="absolute inset-0 bg-gradient-to-tl from-red-500/10 via-transparent to-transparent rounded-3xl pointer-events-none"></div>
        
        <div className="text-center relative z-10">
          <div className="text-7xl mb-4">😢</div>
          <h2 className="text-2xl font-black mb-2 text-red-400">Not enough coins</h2>
          
          <div className="relative bg-gradient-to-br from-red-500/10 to-orange-500/10 border-2 border-red-400/30 rounded-3xl p-6 mb-6 backdrop-blur">
            <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-orange-500/10 rounded-3xl"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent rounded-3xl"></div>
            <div className="relative z-10">
              <p className="text-white/80 mb-3 font-medium">You need</p>
              <div className="flex items-center justify-center gap-2 mb-2">
                <span className="text-3xl">💎</span>
                <span className="text-5xl font-black text-red-400">
                  {coinsNeeded.toLocaleString()}
                </span>
              </div>
              <p className="text-sm text-white/60 mt-2">more coins</p>
            </div>
          </div>

          <div className="space-y-3">
            <button
              onClick={handleGoTap}
              className="relative w-full text-white font-black text-xl py-4 rounded-2xl transition-all shadow-lg shadow-purple-500/40 active:scale-95 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600"></div>
              <div className="absolute inset-0 bg-white/[0.12] backdrop-blur-sm"></div>
              <span className="relative z-10">Go Tap</span>
            </button>

            <button
              onClick={onClose}
              className="w-full text-white/60 hover:text-white transition-colors py-2 font-medium"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
