export type TabType = 'home' | 'shop' | 'quests' | 'friends' | 'profile';

export interface GameState {
  balance: number;
  profitPerHour: number;
  level: number;
  todayTaps: number;
  lastSessionGain: number;
  totalEarned: number;
  friendsInvited: number;
  totalReferralCoins: number;
  upgrades: Upgrade[];
  referrals: Referral[];
}

export interface Upgrade {
  id: string;
  name: string;
  description: string;
  icon: string;
  currentLevel: number;
  baseCost: number;
  baseProfit: number;
  costMultiplier: number;
  profitMultiplier: number;
}

export interface Referral {
  id: string;
  username: string;
  bonus: number;
  timestamp: number;
}

export interface ToastState {
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
}

export interface FloatingNumber {
  id: number;
  value: number;
  x: number;
  y: number;
}
