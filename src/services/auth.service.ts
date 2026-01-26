import api from '@/lib/api';

interface LoginResponse {
  user: {
    id: number;
    telegramId: string;
    username: string;
  };
  access_token: string;
  refresh_token: string;
}

export const AuthService = {
  login: async (initData: string) => {
    const response = await api.post<LoginResponse>('/auth/telegram', { initData });
    if (response.data.access_token) {
      if (typeof window !== 'undefined') {
        localStorage.setItem('accessToken', response.data.access_token);
        localStorage.setItem('refreshToken', response.data.refresh_token);
      }
    }
    return response.data;
  },

  logout: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
    }
  }
};
