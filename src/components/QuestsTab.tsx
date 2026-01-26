'use client';

import { useState, useEffect } from 'react';
import { QuestsService } from '@/services/quests.service';
import { QuestResponseDto } from '@/types/quests';
import { Check } from 'lucide-react';

export const QuestsTab = () => {
  const [quests, setQuests] = useState<QuestResponseDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [verifying, setVerifying] = useState<number | null>(null);

  const fetchQuests = async () => {
    try {
      const data = await QuestsService.listSocialQuests();
      setQuests(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuests();
  }, []);

  const handleQuestClick = async (quest: QuestResponseDto) => {
    if (quest.completed) return;

    // First start the quest (log attempt)
    try {
      if (!quest.started) {
        // Optimistically update or just call API
         await QuestsService.startQuest(quest.id);
      }
      
      // Open target URL
      if (quest.targetUrl) {
        window.open(quest.targetUrl, '_blank');
      }
      
      // Refresh list to show potential state change or just allow verification
      fetchQuests();

    } catch (error) {
      console.error('Failed to start quest', error);
    }
  };

  const handleVerify = async (e: React.MouseEvent, questId: number) => {
    e.stopPropagation();
    setVerifying(questId);
    try {
      // NOTE: Based on typical flows, there should be a 'verify' endpoint if it's not auto-webhook.
      // Since I don't have verify endpoint in service yet, I'll just refresh.
      await fetchQuests();
      alert('Verification status updated');
    } catch (error) {
      alert('Verification failed');
    } finally {
      setVerifying(null);
    }
  };

  return (
    <div className="p-4 safe-area-bottom pb-24">
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold text-white mb-2">Social Quests</h1>
        <p className="text-gray-400 text-sm">Complete tasks to earn huge rewards!</p>
      </div>

      {loading ? (
        <div className="flex justify-center p-8">
           <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
        </div>
      ) : (
        <div className="space-y-3">
          {quests.map((quest) => (
            <div 
              key={quest.id}
              onClick={() => handleQuestClick(quest)}
              className={`bg-[#1e1e1e] rounded-xl p-4 flex items-center justify-between border border-gray-800 transition-all active:scale-95 cursor-pointer ${quest.completed ? 'opacity-60' : 'hover:border-blue-500'}`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-900/30 flex items-center justify-center text-xl">
                  {quest.platform === 'twitter' ? '🐦' : 
                   quest.platform === 'youtube' ? '▶️' : 
                   quest.platform === 'instagram' ? '📷' : '📋'}
                </div>
                <div>
                  <h3 className="font-medium text-white text-sm line-clamp-1">{quest.title}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-yellow-400 font-bold text-xs">+{quest.rewardPoints} BP</span>
                    {quest.platform && <span className="text-xs text-gray-500 bg-gray-800 px-1.5 py-0.5 rounded capitalize">{quest.platform}</span>}
                  </div>
                </div>
              </div>

              <div className="flex items-center">
                {quest.completed ? (
                  <Check className="text-green-500 w-6 h-6" />
                ) : (
                   <button 
                     className="bg-blue-600 text-white text-xs px-3 py-1.5 rounded-full font-medium"
                   >
                     {quest.started ? 'Verify' : 'Start'}
                   </button>
                )}
              </div>
            </div>
          ))}

          {quests.length === 0 && (
            <div className="text-center text-gray-500 py-8">
              No active quests available currently.
            </div>
          )}
        </div>
      )}
    </div>
  );
};
