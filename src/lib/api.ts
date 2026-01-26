import axios from "axios";

const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001',
    timeout: 10000,
    headers: {'Content-Type': 'application/json'}
});

let isRefreshing = false;
let failedQueue: Array<{
  resolve: (value?: any) => void;
  reject: (reason?: any) => void;
}> = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach(promise => {
    if (error) {
      promise.reject(error);
    } else {
      promise.resolve(token);
    }
  });
  
  failedQueue = [];
};

// Request interceptor to add JWT token to all requests
api.interceptors.request.use(
    (config) => {
        // Skip adding token for auth endpoints to prevent invalid token issues
        const isAuthEndpoint = config.url?.includes('/auth/telegram') || 
                               config.url?.includes('/auth/dev-login') ||
                               config.url?.includes('/auth/refresh');

        if (isAuthEndpoint) {
            return config;
        }

        // Get token from localStorage
        const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null;
        
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor to handle 401 errors and refresh tokens
api.interceptors.response.use(
    (response) => {
        return response;
    },
    async (error) => {
        const originalRequest = error.config;

        // Skip token refresh for login/auth endpoints
        const isAuthEndpoint = originalRequest.url?.includes('/auth/telegram') || 
                               originalRequest.url?.includes('/auth/dev-login') ||
                               originalRequest.url?.includes('/auth/refresh');

        // If error is 401 and we haven't tried to refresh yet
        if (error.response?.status === 401 && !originalRequest._retry && !isAuthEndpoint) {
            if (isRefreshing) {
                // If already refreshing, queue this request
                return new Promise((resolve, reject) => {
                    failedQueue.push({ resolve, reject });
                }).then(token => {
                    originalRequest.headers.Authorization = `Bearer ${token}`;
                    return api(originalRequest);
                }).catch(err => {
                    return Promise.reject(err);
                });
            }

            originalRequest._retry = true;
            isRefreshing = true;

            const refreshToken = typeof window !== 'undefined' ? localStorage.getItem('refreshToken') : null;

            if (!refreshToken) {
                isRefreshing = false;
                if (typeof window !== 'undefined') {
                    localStorage.removeItem('accessToken');
                    localStorage.removeItem('refreshToken');
                }
                return Promise.reject(error);
            }

            try {
                // Try to refresh the token using the api instance
                // The request interceptor will skip adding Auth header because URL includes /auth/refresh
                const response = await api.post(
                    '/auth/refresh',
                    { refreshToken: refreshToken }
                );

                if (response.data && response.data.accessToken) {
                    const newAccessToken = response.data.accessToken;
                    
                    if (typeof window !== 'undefined') {
                        localStorage.setItem('accessToken', newAccessToken);
                        if (response.data.refreshToken) {
                            localStorage.setItem('refreshToken', response.data.refreshToken);
                        }
                    }
                    
                    originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
                    api.defaults.headers.common['Authorization'] = `Bearer ${newAccessToken}`;
                    
                    processQueue(null, newAccessToken);
                    isRefreshing = false;
                    
                    return api(originalRequest);
                } else {
                    throw new Error('Token refresh failed');
                }
            } catch (refreshError) {
                processQueue(refreshError, null);
                isRefreshing = false;
                
                if (typeof window !== 'undefined') {
                    localStorage.removeItem('accessToken');
                    localStorage.removeItem('refreshToken');
                }
                
                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    }
);

export default api;
