// API Service - Ready for backend integration
// Replace dataService calls with these API calls when backend is ready

import { 
  UserProfile, 
  MetricsData, 
  Challenge, 
  UserChallenge, 
  Tip, 
  CommunityPost, 
  LeaderboardEntry 
} from '../types';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

class ApiService {
  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    // Add auth token if available
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers = {
        ...config.headers,
        Authorization: `Bearer ${token}`,
      };
    }

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error(`API request failed: ${endpoint}`, error);
      throw error;
    }
  }

  // Auth endpoints
  async login(email: string, password: string): Promise<{ token: string; user: UserProfile }> {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  async register(userData: Partial<UserProfile> & { email: string; password: string }): Promise<{ token: string; user: UserProfile }> {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async logout(): Promise<void> {
    return this.request('/auth/logout', { method: 'POST' });
  }

  // User Profile endpoints
  async getUserProfile(): Promise<UserProfile> {
    return this.request('/user/profile');
  }

  async updateUserProfile(profile: Partial<UserProfile>): Promise<UserProfile> {
    return this.request('/user/profile', {
      method: 'PUT',
      body: JSON.stringify(profile),
    });
  }

  // Metrics endpoints
  async getAllMetrics(): Promise<MetricsData[]> {
    return this.request('/metrics');
  }

  async getMetricsByMonth(month: string): Promise<MetricsData | null> {
    return this.request(`/metrics/${month}`);
  }

  async saveMetrics(metrics: Omit<MetricsData, 'id' | 'userId' | 'createdAt'>): Promise<MetricsData> {
    return this.request('/metrics', {
      method: 'POST',
      body: JSON.stringify(metrics),
    });
  }

  async updateMetrics(id: string, metrics: Partial<MetricsData>): Promise<MetricsData> {
    return this.request(`/metrics/${id}`, {
      method: 'PUT',
      body: JSON.stringify(metrics),
    });
  }

  // Challenges endpoints
  async getAllChallenges(): Promise<Challenge[]> {
    return this.request('/challenges');
  }

  async getUserChallenges(): Promise<UserChallenge[]> {
    return this.request('/user/challenges');
  }

  async joinChallenge(challengeId: string): Promise<UserChallenge> {
    return this.request('/user/challenges', {
      method: 'POST',
      body: JSON.stringify({ challengeId }),
    });
  }

  async updateChallengeProgress(userChallengeId: string, progress: number): Promise<UserChallenge> {
    return this.request(`/user/challenges/${userChallengeId}`, {
      method: 'PUT',
      body: JSON.stringify({ progress }),
    });
  }

  // Tips endpoints
  async getAllTips(): Promise<Tip[]> {
    return this.request('/tips');
  }

  async getPersonalizedTips(): Promise<Tip[]> {
    return this.request('/tips/personalized');
  }

  // Community endpoints
  async getCommunityPosts(page = 1, limit = 20): Promise<{ posts: CommunityPost[]; total: number }> {
    return this.request(`/community/posts?page=${page}&limit=${limit}`);
  }

  async createCommunityPost(post: Omit<CommunityPost, 'id' | 'userId' | 'userName' | 'createdAt' | 'likes' | 'likedBy'>): Promise<CommunityPost> {
    return this.request('/community/posts', {
      method: 'POST',
      body: JSON.stringify(post),
    });
  }

  async likeCommunityPost(postId: string): Promise<void> {
    return this.request(`/community/posts/${postId}/like`, {
      method: 'POST',
    });
  }

  // Leaderboard endpoints
  async getLeaderboard(): Promise<LeaderboardEntry[]> {
    return this.request('/leaderboard');
  }

  async getNeighborhoodLeaderboard(neighborhood: string): Promise<LeaderboardEntry[]> {
    return this.request(`/leaderboard/neighborhood/${neighborhood}`);
  }

  // Reports endpoints
  async generateMonthlyReport(month: string): Promise<{
    metrics: MetricsData;
    comparison: any;
    achievements: any[];
  }> {
    return this.request(`/reports/monthly/${month}`);
  }
}

export const apiService = new ApiService();

// Migration helper - switches between localStorage and API
export const getDataSource = () => {
  const useApi = process.env.REACT_APP_USE_API === 'true';
  return useApi ? 'api' : 'local';
};