export interface UserProfile {
  id: string;
  name: string;
  neighborhood: string;
  joinDate: string;
  totalPoints: number;
  avatar?: string;
  privacySettings: {
    shareData: boolean;
    showOnLeaderboard: boolean;
  };
}

export interface MetricsData {
  id: string;
  userId: string;
  month: string; // YYYY-MM format
  energy: number; // kWh
  water: number; // Liters
  waste: number; // kg
  points: number;
  note?: string;
  createdAt: string;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  category: 'energy' | 'water' | 'waste' | 'general';
  points: number;
  duration: number; // days
  difficulty: 'easy' | 'medium' | 'hard';
  icon: string;
  isActive: boolean;
  participantCount?: number;
}

export interface UserChallenge {
  id: string;
  userId: string;
  challengeId: string;
  startDate: string;
  endDate: string;
  status: 'active' | 'completed' | 'failed';
  progress: number; // 0-100
}

export interface Tip {
  id: string;
  title: string;
  description: string;
  category: 'energy' | 'water' | 'waste' | 'general';
  difficulty: 'easy' | 'medium' | 'hard';
  estimatedSavings: string;
  tags: string[];
  isPersonalized?: boolean;
}

export interface CommunityPost {
  id: string;
  userId: string;
  userName: string;
  content: string;
  image?: string; // base64 for MVP
  emoji?: string;
  createdAt: string;
  likes: number;
  likedBy: string[];
}

export interface LeaderboardEntry {
  id: string;
  userName: string;
  neighborhood: string;
  totalPoints: number;
  monthlyPoints: number;
  rank: number;
  avatar?: string;
}

export type MetricType = 'energy' | 'water' | 'waste';

export interface NotificationSettings {
  challenges: boolean;
  tips: boolean;
  community: boolean;
  reports: boolean;
}