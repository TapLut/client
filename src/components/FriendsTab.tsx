'use client';

import { useState } from 'react';
import { Copy, Share2, Check } from 'lucide-react';
import type { GameState } from '@/types/game';

interface FriendsTabProps {
  gameState: GameState;
  botUsername?: string;
  referralCode?: string;
}

export function FriendsTab({ gameState, botUsername = 'TaplutBot', referralCode = 'ref_12345' }: FriendsTabProps) {
  const [copied, setCopied] = useState(false);
  
  const referralLink = `https://t.me/${botUsername}?start=${referralCode}`;

  const handleCopy = async () => {
    try {
      // Try modern Clipboard API first
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(referralLink);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } else {
        // Fallback for environments where Clipboard API is blocked
        const textArea = document.createElement('textarea');
        textArea.value = referralLink;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        
        try {
          const successful = document.execCommand('copy');
          if (successful) {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          }
        } finally {
          document.body.removeChild(textArea);
        }
      }
    } catch (err) {
      console.error('Failed to copy:', err);
      // Fallback method
      const textArea = document.createElement('textarea');
      textArea.value = referralLink;
      textArea.style.position = 'fixed';
      textArea.style.left = '-999999px';
      textArea.style.top = '-999999px';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      
      try {
        document.execCommand('copy');
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } finally {
        document.body.removeChild(textArea);
      }
    }
  };

  const handleShare = () => {
    // In Telegram WebApp, this would use Telegram.WebApp.openTelegramLink
    // For now, just copy to clipboard
    handleCopy();
  };

  const formatTimeAgo = (timestamp: number) => {
    const seconds = Math.floor((Date.now() - timestamp) / 1000);
    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  };

  return (
    <div className="space-y-5 pb-4">
      {/* Hero Banner - Liquid Glass */}
      <div className="relative bg-white/8 backdrop-blur-xl rounded-3xl p-6 text-center shadow-sm border border-white/12 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-purple-400/6 to-blue-400/6"></div>
        <div className="absolute inset-0 bg-linear-to-br from-white/5 to-transparent"></div>
        <div className="relative z-10">
          <div className="text-6xl mb-4">🎁</div>
          <h1 className="text-3xl font-bold mb-4 text-white/95">Invite Friends</h1>
          
          <div className="space-y-3">
            <div className="bg-white/12 backdrop-blur-xl border border-white/15 rounded-2xl p-4">
              <div className="text-sm text-white/60 mb-1">You both get</div>
              <div className="flex items-center justify-center gap-2">
                <span className="text-3xl">💎</span>
                <span className="text-4xl font-bold text-white/95">+5,000</span>
              </div>
            </div>
          </div>

          <p className="text-sm text-white/60 mt-4 font-medium">
            Earn bonus coins for every friend you invite
          </p>
        </div>
      </div>

      {/* Referral Link Section - Liquid Glass */}
      <div className="relative bg-white/8 backdrop-blur-xl border border-white/12 rounded-3xl p-5 shadow-sm overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-white/5 to-transparent"></div>
        <div className="relative z-10">
          <h2 className="font-semibold mb-3 text-lg text-white/95">Your invite link</h2>
          
          <div className="bg-white/8 backdrop-blur-xl border border-white/12 rounded-2xl p-3 mb-4">
            <p className="text-sm text-white/70 break-all font-mono">
              {referralLink}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-4">
            <button
              onClick={handleCopy}
              className="relative flex items-center justify-center gap-2 text-white/80 font-medium py-3.5 rounded-2xl transition-all active:scale-[0.98] overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/12 backdrop-blur-xl border border-white/15 rounded-2xl"></div>
              <div className="absolute inset-0 bg-linear-to-br from-white/5 to-transparent rounded-2xl"></div>
              <div className="relative z-10 flex items-center gap-2">
                {copied ? <Check size={20} /> : <Copy size={20} />}
                {copied ? 'Copied!' : 'Copy'}
              </div>
            </button>

            <button
              onClick={handleShare}
              className="relative flex items-center justify-center gap-2 text-white font-semibold py-3.5 rounded-2xl transition-all shadow-md active:scale-[0.98] overflow-hidden"
            >
              <div className="absolute inset-0 bg-linear-to-r from-[#A6B1E1] to-[#6B7BBE] rounded-2xl"></div>
              <div className="absolute inset-0 bg-white/12 backdrop-blur-sm rounded-2xl"></div>
              <div className="absolute inset-0 bg-linear-to-t from-transparent to-white/8 rounded-2xl"></div>
              <div className="relative z-10 flex items-center gap-2">
                <Share2 size={20} />
                Share
              </div>
            </button>
          </div>

          <p className="text-xs text-white/50 text-center leading-relaxed">
            When your friend starts the bot using your link and joins the app, both of you receive the bonus.
          </p>
        </div>
      </div>

      {/* Referral Stats - Liquid Glass */}
      <div className="grid grid-cols-2 gap-3">
        <div className="relative bg-white/8 backdrop-blur-xl rounded-3xl p-5 border border-white/12 shadow-sm overflow-hidden">
          <div className="absolute inset-0 bg-linear-to-br from-purple-400/6 to-transparent"></div>
          <div className="relative z-10">
            <div className="text-xs text-white/50 mb-2 font-medium">Friends invited</div>
            <div className="text-4xl font-bold text-purple-400/95">{gameState.friendsInvited}</div>
          </div>
        </div>
        
        <div className="relative bg-linear-to-br from-green-500/10 to-emerald-500/10 border-2 border-green-400/30 rounded-3xl p-5 backdrop-blur">
          <div className="absolute inset-0 bg-linear-to-br from-green-500/10 to-emerald-500/10 rounded-3xl"></div>
          <div className="absolute inset-0 bg-linear-to-br from-white/5 via-transparent to-transparent rounded-3xl"></div>
          <div className="relative z-10">
            <div className="text-xs text-gray-400 mb-2 font-medium">Total earned</div>
            <div className="flex items-center gap-1">
              <span className="text-2xl">💎</span>
              <span className="text-3xl font-black text-green-400">
                {(gameState.totalReferralCoins / 1000).toFixed(0)}k
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Referral History */}
      <div className="relative bg-white/8 backdrop-blur-xl border border-white/12 rounded-3xl p-5 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-white/5 to-transparent"></div>
        <div className="relative z-10">
          <h2 className="font-bold mb-4 text-lg text-white/95">Recent invites</h2>
          
          {gameState.referrals.length > 0 ? (
            <div className="space-y-3">
              {gameState.referrals.map((referral) => (
                <div
                  key={referral.id}
                  className="flex items-center gap-3 bg-white/8 backdrop-blur-xl border border-white/12 rounded-2xl p-3.5"
                >
                  <div className="w-12 h-12 rounded-2xl bg-linear-to-br from-purple-500 to-pink-500 flex items-center justify-center text-xl shrink-0">
                    👤
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="font-medium truncate text-white/90">{referral.username}</div>
                    <div className="text-xs text-white/50">{formatTimeAgo(referral.timestamp)}</div>
                  </div>

                  <div className="flex items-center gap-1 text-green-400 font-bold shrink-0">
                    <span className="text-xl">💎</span>
                    <span className="text-lg">+{(referral.bonus / 1000).toFixed(0)}k</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-6xl mb-3">👥</div>
              <p className="text-white/60 mb-2 font-medium">No invites yet</p>
              <p className="text-sm text-white/40">Share your link to earn bonuses</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
