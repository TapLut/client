import api from '@/lib/api';
import { CreateCampaignDto, CreateQuestDto, SocialQuest, SponsorCampaign } from '@/types/admin';

export const AdminService = {
  createCampaign: async (data: CreateCampaignDto) => {
    const response = await api.post<SponsorCampaign>('/admin/campaigns', data);
    return response.data;
  },

  getCampaigns: async () => {
    const response = await api.get<SponsorCampaign[]>('/admin/campaigns');
    return response.data;
  },

  createQuest: async (data: CreateQuestDto) => {
    const response = await api.post<SocialQuest>('/admin/quests', data);
    return response.data;
  },

  getQuests: async () => {
    const response = await api.get<SocialQuest[]>('/admin/quests');
    return response.data;
  },
  
  updateQuest: async (id: number, data: Partial<CreateQuestDto>) => {
    const response = await api.put<SocialQuest>(`/admin/quests/${id}`, data);
    return response.data;
  },

  deleteQuest: async (id: number) => {
    await api.delete(`/admin/quests/${id}`);
  }
};
