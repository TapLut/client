'use client';

import { useEffect, useState, useRef, useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { incrementBalance, setUserData } from '../store/gameSlice';
import { useTelegram } from '../hooks/useTelegram';
import api from '../lib/api';
import type { TabType, GameState, ToastState } from '@/types/game';
import {
  LoadingScreen,
  BottomNav,
  TopHeader,
  HomeTab,
  ShopTab,
  FriendsTab,
  ProfileTab,
  QuestsTab,
  OfflineEarningsModal,
  Toast,
} from '@/components';

// Default upgrades for new users
const defaultUpgrades = [
  {
    id: '1',
    name: 'Mining GPU',
    description: 'Boost your passive mining power',
    icon: '🖥️',
    currentLevel: 0,
    baseCost: 1000,
    baseProfit: 150,
    costMultiplier: 1.5,
    profitMultiplier: 1.3,
  },
  {
    id: '2',
    name: 'Auto Clicker',
    description: 'Automatically tap for you',
    icon: '🖱️',
    currentLevel: 0,
    baseCost: 2500,
    baseProfit: 300,
    costMultiplier: 1.6,
    profitMultiplier: 1.4,
  },
  {
    id: '3',
    name: 'Energy Drink',
    description: 'Increase tap efficiency',
    icon: '⚡',
    currentLevel: 0,
    baseCost: 500,
    baseProfit: 100,
    costMultiplier: 1.4,
    profitMultiplier: 1.2,
  },
  {
    id: '4',
    name: 'Server Farm',
    description: 'Massive passive income boost',
    icon: '🏭',
    currentLevel: 0,
    baseCost: 10000,
    baseProfit: 1000,
    costMultiplier: 2.0,
    profitMultiplier: 1.8,
  },
  {
    id: '5',
    name: 'Quantum Core',
    description: 'Ultra-advanced mining technology',
    icon: '💎',
    currentLevel: 0,
    baseCost: 50000,
    baseProfit: 5000,
    costMultiplier: 2.5,
    profitMultiplier: 2.0,
  },
];

export default function Home() {
  const { webApp, user } = useTelegram();
  const dispatch = useAppDispatch();
  const { balance } = useAppSelector((state) => state.game);

  // App state
  const [isLoading, setIsLoading] = useState(true);
  const [showOfflineModal, setShowOfflineModal] = useState(false);
  const [offlineEarnings, setOfflineEarnings] = useState(0);
  const [timeAway, setTimeAway] = useState('');
  const [currentTab, setCurrentTab] = useState<TabType>('home');
  const [toast, setToast] = useState<ToastState | null>(null);

  // Game state (local for UI, synced with Redux for balance)
  const [gameState, setGameState] = useState<GameState>({
    balance: 0,
    profitPerHour: 0,
    level: 1,
    todayTaps: 0,
    lastSessionGain: 0,
    totalEarned: 0,
    friendsInvited: 0,
    totalReferralCoins: 0,
    upgrades: defaultUpgrades,
    referrals: [],
  });

  // Sync queue for taps
  const clicksQueue = useRef<number>(0);
  const syncTimer = useRef<NodeJS.Timeout | null>(null);

  // Keep gameState.balance in sync with Redux balance
  useEffect(() => {
    setGameState(prev => ({ ...prev, balance }));
  }, [balance]);

  // Initial authentication and data fetch
  useEffect(() => {
    const initApp = async () => {
      try {
        if (user?.id && webApp?.initData) {
          const res = await api.post('/auth/telegram', 
            Object.fromEntries(new URLSearchParams(webApp.initData))
          );
          
          const { user: serverUser, offlineEarnings: earnings, hoursAway, accessToken, refreshToken } = res.data;

          // Save tokens
          if (accessToken) {
            localStorage.setItem('accessToken', accessToken);
            if (refreshToken) localStorage.setItem('refreshToken', refreshToken);
          }
          
          // Update Redux store
          dispatch(setUserData({
            balance: Number(serverUser.points),
            telegramId: user.id.toString(),
          }));

          // Update local game state
          setGameState(prev => ({
            ...prev,
            balance: Number(serverUser.points),
            profitPerHour: Number(serverUser.profitPerHour) || 0,
            level: serverUser.level || 1,
            totalEarned: Number(serverUser.totalEarned) || Number(serverUser.points),
            friendsInvited: serverUser.referralCount || 0,
            totalReferralCoins: Number(serverUser.referralEarnings) || 0,
          }));

          // Show offline earnings modal if applicable
          if (earnings && earnings > 0) {
            setOfflineEarnings(earnings);
            setTimeAway(hoursAway ? `${Math.floor(hoursAway)}h ${Math.floor((hoursAway % 1) * 60)}m` : '0h 0m');
            setShowOfflineModal(true);
          }
        } else if (process.env.NODE_ENV === 'development') {
           // DEV LOGIN FALLBACK for Browser Testing
           console.log('Trying Dev Login...');
           const res = await api.post('/auth/dev-login');
           const { user: serverUser, accessToken, refreshToken } = res.data;

            if (accessToken) {
                localStorage.setItem('accessToken', accessToken);
                if (refreshToken) localStorage.setItem('refreshToken', refreshToken);
            }

            dispatch(setUserData({
                balance: Number(serverUser.points),
                telegramId: serverUser.telegramId,
            }));
            
             setGameState(prev => ({
                ...prev,
                balance: Number(serverUser.points),
                profitPerHour: Number(serverUser.profitPerHour) || 0,
                level: serverUser.level || 1,
                totalEarned: Number(serverUser.totalEarned) || Number(serverUser.points),
                friendsInvited: serverUser.referralCount || 0,
                totalReferralCoins: Number(serverUser.referralEarnings) || 0,
              }));
        }
      } catch (err) {
        console.error('Login failed', err);
        // Demo mode - show with mock data
        setGameState(prev => ({
          ...prev,
          balance: 1250500,
          profitPerHour: 5000,
          level: 3,
          todayTaps: 1250,
          lastSessionGain: 350,
          totalEarned: 2500000,
          friendsInvited: 5,
          totalReferralCoins: 25000,
          upgrades: [
            { ...defaultUpgrades[0], currentLevel: 2 },
            { ...defaultUpgrades[1], currentLevel: 1 },
            { ...defaultUpgrades[2], currentLevel: 0 },
            { ...defaultUpgrades[3], currentLevel: 1 },
            { ...defaultUpgrades[4], currentLevel: 0 },
          ],
          referrals: [
            { id: '1', username: '@alice_crypto', bonus: 5000, timestamp: Date.now() - 86400000 },
            { id: '2', username: '@bob_miner', bonus: 5000, timestamp: Date.now() - 172800000 },
            { id: '3', username: '@charlie_tap', bonus: 5000, timestamp: Date.now() - 259200000 },
          ],
        }));
      } finally {
        // Simulate minimum loading time for UX
        setTimeout(() => setIsLoading(false), 1500);
      }
    };

    initApp();
  }, [user, webApp, dispatch]);

  // Sync taps to server
  const syncClicks = useCallback(async () => {
    if (clicksQueue.current === 0 || !user?.id) return;
    
    const amount = clicksQueue.current;
    clicksQueue.current = 0;
    
    try {
      await api.post('/game/tap', {
        userId: user.id,
        taps: amount,
      });
    } catch (error) {
      console.error('Sync failed', error);
      // Re-add to queue on failure
      clicksQueue.current += amount;
    }
  }, [user?.id]);

  // Handle tap from HomeTab
  const handleTap = useCallback((coinsPerTap: number = 1) => {
    // Haptic feedback
    webApp?.HapticFeedback?.impactOccurred('light');

    // Update Redux balance
    dispatch(incrementBalance(coinsPerTap));

    // Update local game state
    setGameState(prev => ({
      ...prev,
      todayTaps: prev.todayTaps + 1,
      totalEarned: prev.totalEarned + coinsPerTap,
    }));

    // Queue for sync
    clicksQueue.current += coinsPerTap;

    // Debounce sync
    if (syncTimer.current) clearTimeout(syncTimer.current);
    syncTimer.current = setTimeout(syncClicks, 1000);
  }, [dispatch, webApp, syncClicks]);

  // Handle collecting offline earnings
  const handleCollectOfflineEarnings = useCallback(() => {
    dispatch(incrementBalance(offlineEarnings));
    setGameState(prev => ({
      ...prev,
      lastSessionGain: offlineEarnings,
      totalEarned: prev.totalEarned + offlineEarnings,
    }));
    setShowOfflineModal(false);
    setToast({ message: `+${offlineEarnings.toLocaleString()} coins collected!`, type: 'success' });
  }, [offlineEarnings, dispatch]);

  // Update game state handler for shop purchases
  const updateGameState = useCallback((updates: Partial<GameState>) => {
    setGameState(prev => ({ ...prev, ...updates }));
    
    // If balance is being updated, sync with Redux
    if (updates.balance !== undefined) {
      dispatch(setUserData({ balance: updates.balance, telegramId: user?.id?.toString() || '' }));
    }
  }, [dispatch, user?.id]);

  // Handle tab change
  const handleTabChange = useCallback((tab: TabType) => {
    setCurrentTab(tab);
    webApp?.HapticFeedback?.selectionChanged();
  }, [webApp]);

  // Loading screen
  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#424874] via-slate-950 to-[#424874] text-white pb-20 relative overflow-hidden select-none">
      {/* Animated Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 -left-20 w-96 h-96 bg-[#A6B1E1]/30 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-20 -right-20 w-96 h-96 bg-[#DCD6F7]/30 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#A6B1E1]/20 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Offline Earnings Modal */}
      {showOfflineModal && (
        <OfflineEarningsModal
          earnings={offlineEarnings}
          timeAway={timeAway}
          profitPerHour={gameState.profitPerHour}
          onCollect={handleCollectOfflineEarnings}
          onClose={() => setShowOfflineModal(false)}
        />
      )}

      {/* Top Header */}
      <TopHeader
        balance={gameState.balance}
        profitPerHour={gameState.profitPerHour}
        level={gameState.level}
        todayTaps={gameState.todayTaps}
        currentTab={currentTab}
        username={user?.first_name || 'Player'}
      />

      {/* Main Content */}
      <main className="px-4 pt-4 relative z-10">
        {currentTab === 'home' && (
          <HomeTab gameState={gameState} onTap={handleTap} />
        )}
        {currentTab === 'shop' && (
          <ShopTab
            gameState={gameState}
            updateGameState={updateGameState}
            onGoHome={() => setCurrentTab('home')}
          />
        )}
        {currentTab === 'quests' && (
          <QuestsTab />
        )}
        {currentTab === 'friends' && (
          <FriendsTab 
            gameState={gameState}
            botUsername="TaplutBot"
            referralCode={user?.id?.toString() || 'ref_demo'}
          />
        )}
        {currentTab === 'profile' && (
          <ProfileTab
            gameState={gameState}
            username={user?.first_name || 'Player'}
            onSync={syncClicks}
          />
        )}
      </main>

      {/* Bottom Navigation */}
      <BottomNav currentTab={currentTab} onTabChange={handleTabChange} />

      {/* Toast Notifications */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
