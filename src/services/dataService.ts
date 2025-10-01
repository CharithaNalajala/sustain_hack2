import { 
  UserProfile, 
  MetricsData, 
  Challenge, 
  UserChallenge, 
  Tip, 
  CommunityPost, 
  LeaderboardEntry 
} from '../types';

const STORAGE_KEYS = {
  USER_PROFILE: 'sustainability_user_profile',
  METRICS_DATA: 'sustainability_metrics_data',
  USER_CHALLENGES: 'sustainability_user_challenges',
  COMMUNITY_POSTS: 'sustainability_community_posts',
  SETTINGS: 'sustainability_settings',
} as const;

class DataService {
  // User Profile
  getUserProfile(): UserProfile | null {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.USER_PROFILE);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error getting user profile:', error);
      return null;
    }
  }

  saveUserProfile(profile: UserProfile): void {
    try {
      localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(profile));
    } catch (error) {
      console.error('Error saving user profile:', error);
    }
  }

  // Metrics Data
  getAllMetrics(): MetricsData[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.METRICS_DATA);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting metrics data:', error);
      return [];
    }
  }

  saveMetrics(metrics: MetricsData): void {
    try {
      const allMetrics = this.getAllMetrics();
      const existingIndex = allMetrics.findIndex(
        m => m.month === metrics.month && m.userId === metrics.userId
      );
      
      if (existingIndex >= 0) {
        allMetrics[existingIndex] = metrics;
      } else {
        allMetrics.push(metrics);
      }
      
      localStorage.setItem(STORAGE_KEYS.METRICS_DATA, JSON.stringify(allMetrics));
    } catch (error) {
      console.error('Error saving metrics:', error);
    }
  }

  getMetricsByMonth(month: string): MetricsData | null {
    const allMetrics = this.getAllMetrics();
    return allMetrics.find(m => m.month === month) || null;
  }

  // User Challenges
  getUserChallenges(): UserChallenge[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.USER_CHALLENGES);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting user challenges:', error);
      return [];
    }
  }

  saveUserChallenge(userChallenge: UserChallenge): void {
    try {
      const challenges = this.getUserChallenges();
      const existingIndex = challenges.findIndex(c => c.id === userChallenge.id);
      
      if (existingIndex >= 0) {
        challenges[existingIndex] = userChallenge;
      } else {
        challenges.push(userChallenge);
      }
      
      localStorage.setItem(STORAGE_KEYS.USER_CHALLENGES, JSON.stringify(challenges));
    } catch (error) {
      console.error('Error saving user challenge:', error);
    }
  }

  // Community Posts
  getCommunityPosts(): CommunityPost[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.COMMUNITY_POSTS);
      const posts = data ? JSON.parse(data) : [];
      return posts.sort((a: CommunityPost, b: CommunityPost) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    } catch (error) {
      console.error('Error getting community posts:', error);
      return [];
    }
  }

  saveCommunityPost(post: CommunityPost): void {
    try {
      const posts = this.getCommunityPosts();
      posts.unshift(post);
      localStorage.setItem(STORAGE_KEYS.COMMUNITY_POSTS, JSON.stringify(posts));
    } catch (error) {
      console.error('Error saving community post:', error);
    }
  }

  likeCommunityPost(postId: string, userId: string): void {
    try {
      const posts = this.getCommunityPosts();
      const postIndex = posts.findIndex(p => p.id === postId);
      
      if (postIndex >= 0) {
        const post = posts[postIndex];
        if (!post.likedBy.includes(userId)) {
          post.likedBy.push(userId);
          post.likes += 1;
          localStorage.setItem(STORAGE_KEYS.COMMUNITY_POSTS, JSON.stringify(posts));
        }
      }
    } catch (error) {
      console.error('Error liking post:', error);
    }
  }

  // Settings
  getSettings(): any {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      return data ? JSON.parse(data) : {
        notifications: {
          challenges: true,
          tips: true,
          community: true,
          reports: true,
        },
        theme: 'light',
        accessibility: {
          highContrast: false,
          reducedMotion: false,
        }
      };
    } catch (error) {
      console.error('Error getting settings:', error);
      return {};
    }
  }

  saveSettings(settings: any): void {
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    } catch (error) {
      console.error('Error saving settings:', error);
    }
  }

  // Data Export/Import
  exportData(): string {
    try {
      const data = {
        userProfile: this.getUserProfile(),
        metrics: this.getAllMetrics(),
        userChallenges: this.getUserChallenges(),
        communityPosts: this.getCommunityPosts(),
        settings: this.getSettings(),
        exportDate: new Date().toISOString(),
      };
      return JSON.stringify(data, null, 2);
    } catch (error) {
      console.error('Error exporting data:', error);
      return '';
    }
  }

  clearAllData(): void {
    try {
      Object.values(STORAGE_KEYS).forEach(key => {
        localStorage.removeItem(key);
      });
    } catch (error) {
      console.error('Error clearing data:', error);
    }
  }
}

export const dataService = new DataService();