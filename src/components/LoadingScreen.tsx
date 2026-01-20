'use client';

export function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-[#424874] via-slate-950 to-[#424874] flex flex-col items-center justify-center overflow-hidden">
      {/* Animated Background Effects - Liquid Glass */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 -left-20 w-96 h-96 bg-[#A6B1E1]/30 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-20 -right-20 w-96 h-96 bg-[#DCD6F7]/30 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#A6B1E1]/20 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="text-center relative z-10">
        <div className="text-8xl mb-6 animate-pulse">💰</div>
        <h1 className="text-5xl font-bold bg-gradient-to-r from-[#F4EEFF] via-[#DCD6F7] to-[#A6B1E1] bg-clip-text text-transparent mb-4">
          Taplut
        </h1>
        <p className="text-white/60 text-lg mb-8">Loading your account…</p>
        <div className="flex items-center justify-center gap-2">
          <div className="w-3 h-3 bg-[#A6B1E1] rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
          <div className="w-3 h-3 bg-[#DCD6F7] rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
          <div className="w-3 h-3 bg-[#F4EEFF] rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
        </div>
      </div>
    </div>
  );
}
