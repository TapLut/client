import api from '@/lib/api';
import { LinkSocialAccountDto, QuestResponseDto, QuestStartResponseDto } from '@/types/quests';

export const QuestsService = {
  listSocialQuests: async () => {
    const response = await api.get<QuestResponseDto[]>('/quests/social');
    return response.data;
  },

  startQuest: async (questId: number) => {
    const response = await api.post<QuestStartResponseDto>(`/quests/social/${questId}/start`);
    return response.data;
  },

  linkSocialAccount: async (data: LinkSocialAccountDto) => {
    const response = await api.post('/quests/social/accounts/link', data);
    return response.data;
  },

  getLinkedAccounts: async () => {
    const response = await api.get('/quests/social/accounts');
    return response.data;
  }
};
