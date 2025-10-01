import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { 
  UserProfile, 
  MetricsData, 
  Challenge, 
  UserChallenge, 
  Tip, 
  CommunityPost, 
  LeaderboardEntry 
} from '../types';
import { dataService } from '../services/dataService';
import { mlService } from '../services/mlService';

interface AppState {
  user: UserProfile | null;
  metrics: MetricsData[];
  challenges: Challenge[];
  userChallenges: UserChallenge[];
  tips: Tip[];
  personalizedTips: Tip[];
  communityPosts: CommunityPost[];
  leaderboard: LeaderboardEntry[];
  settings: any;
  loading: boolean;
  error: string | null;
}

type AppAction = 
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_USER'; payload: UserProfile | null }
  | { type: 'SET_METRICS'; payload: MetricsData[] }
  | { type: 'ADD_METRICS'; payload: MetricsData }
  | { type: 'SET_CHALLENGES'; payload: Challenge[] }
  | { type: 'SET_USER_CHALLENGES'; payload: UserChallenge[] }
  | { type: 'ADD_USER_CHALLENGE'; payload: UserChallenge }
  | { type: 'SET_TIPS'; payload: Tip[] }
  | { type: 'SET_PERSONALIZED_TIPS'; payload: Tip[] }
  | { type: 'SET_COMMUNITY_POSTS'; payload: CommunityPost[] }
  | { type: 'ADD_COMMUNITY_POST'; payload: CommunityPost }
  | { type: 'LIKE_COMMUNITY_POST'; payload: { postId: string; userId: string } }
  | { type: 'SET_LEADERBOARD'; payload: LeaderboardEntry[] }
  | { type: 'SET_SETTINGS'; payload: any }
  | { type: 'UPDATE_USER_POINTS'; payload: number };

const initialState: AppState = {
  user: null,
  metrics: [],
  challenges: [],
  userChallenges: [],
  tips: [],
  personalizedTips: [],
  communityPosts: [],
  leaderboard: [],
  settings: {},
  loading: true,
  error: null,
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    
    case 'SET_USER':
      return { ...state, user: action.payload };
    
    case 'SET_METRICS':
      return { ...state, metrics: action.payload };
    
    case 'ADD_METRICS':
      const updatedMetrics = [...state.metrics];
      const existingIndex = updatedMetrics.findIndex(
        m => m.month === action.payload.month
      );
      if (existingIndex >= 0) {
        updatedMetrics[existingIndex] = action.payload;
      } else {
        updatedMetrics.push(action.payload);
      }
      return { ...state, metrics: updatedMetrics };
    
    case 'SET_CHALLENGES':
      return { ...state, challenges: action.payload };
    
    case 'SET_USER_CHALLENGES':
      return { ...state, userChallenges: action.payload };
    
    case 'ADD_USER_CHALLENGE':
      return { 
        ...state, 
        userChallenges: [...state.userChallenges, action.payload] 
      };
    
    case 'SET_TIPS':
      return { ...state, tips: action.payload };
    
    case 'SET_PERSONALIZED_TIPS':
      return { ...state, personalizedTips: action.payload };
    
    case 'SET_COMMUNITY_POSTS':
      return { ...state, communityPosts: action.payload };
    
    case 'ADD_COMMUNITY_POST':
      return { 
        ...state, 
        communityPosts: [action.payload, ...state.communityPosts] 
      };
    
    case 'LIKE_COMMUNITY_POST':
      return {
        ...state,
        communityPosts: state.communityPosts.map(post =>
          post.id === action.payload.postId && !post.likedBy.includes(action.payload.userId)
            ? { 
                ...post, 
                likes: post.likes + 1, 
                likedBy: [...post.likedBy, action.payload.userId] 
              }
            : post
        ),
      };
    
    case 'SET_LEADERBOARD':
      return { ...state, leaderboard: action.payload };
    
    case 'SET_SETTINGS':
      return { ...state, settings: action.payload };
    
    case 'UPDATE_USER_POINTS':
      return {
        ...state,
        user: state.user ? { ...state.user, totalPoints: action.payload } : null,
      };
    
    default:
      return state;
  }
}

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  actions: {
    loadUserData: () => Promise<void>;
    saveMetrics: (metrics: Omit<MetricsData, 'id' | 'userId' | 'createdAt'>) => Promise<void>;
    joinChallenge: (challengeId: string) => Promise<void>;
    createPost: (content: string, emoji?: string, image?: string) => Promise<void>;
    likePost: (postId: string) => void;
    updateSettings: (settings: any) => void;
    updateUserProfile: (updates: Partial<UserProfile>) => void;
    generatePersonalizedTips: () => void;
  };
} | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Initialize mock data
  const initializeMockData = () => {
    // Mock user profile
    const mockUser: UserProfile = {
      id: 'user-1',
      name: 'Alex Johnson',
      neighborhood: 'Green Valley',
      joinDate: '2024-01-15',
      totalPoints: 1250,
      privacySettings: {
        shareData: true,
        showOnLeaderboard: true,
      },
    };

    // Mock challenges
    const mockChallenges: Challenge[] = [
      {
        id: 'challenge-1',
        title: 'LED Light Switch',
        description: 'Replace 5 incandescent bulbs with LED bulbs',
        category: 'energy',
        points: 50,
        duration: 7,
        difficulty: 'easy',
        icon: 'lightbulb',
        isActive: true,
        participantCount: 234,
      },
      {
        id: 'challenge-2',
        title: 'Water Conservation Week',
        description: 'Reduce water usage by 20% for one week',
        category: 'water',
        points: 75,
        duration: 7,
        difficulty: 'medium',
        icon: 'droplets',
        isActive: true,
        participantCount: 156,
      },
      {
        id: 'challenge-3',
        title: 'Zero Waste Weekend',
        description: 'Generate no landfill waste for an entire weekend',
        category: 'waste',
        points: 100,
        duration: 2,
        difficulty: 'hard',
        icon: 'recycle',
        isActive: true,
        participantCount: 89,
      },
    ];

    // Mock leaderboard
    const mockLeaderboard: LeaderboardEntry[] = [
      { id: '1', userName: 'EcoWarrior23', neighborhood: 'Green Valley', totalPoints: 2340, monthlyPoints: 340, rank: 1 },
      { id: '2', userName: 'SustainableSue', neighborhood: 'Maple Heights', totalPoints: 2150, monthlyPoints: 280, rank: 2 },
      { id: '3', userName: 'GreenThumb', neighborhood: 'Oak Ridge', totalPoints: 1890, monthlyPoints: 245, rank: 3 },
      { id: '4', userName: 'Alex Johnson', neighborhood: 'Green Valley', totalPoints: 1250, monthlyPoints: 120, rank: 4 },
    ];

    return { mockUser, mockChallenges, mockLeaderboard };
  };

  // Load user data
  const loadUserData = async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const { mockUser, mockChallenges, mockLeaderboard } = initializeMockData();
      
      // Load or create user profile
      let user = dataService.getUserProfile();
      if (!user) {
        user = mockUser;
        dataService.saveUserProfile(user);
      }
      dispatch({ type: 'SET_USER', payload: user });

      // Load metrics
      const metrics = dataService.getAllMetrics();
      dispatch({ type: 'SET_METRICS', payload: metrics });

      // Set challenges
      dispatch({ type: 'SET_CHALLENGES', payload: mockChallenges });

      // Load user challenges
      const userChallenges = dataService.getUserChallenges();
      dispatch({ type: 'SET_USER_CHALLENGES', payload: userChallenges });

      // Load community posts
      const posts = dataService.getCommunityPosts();
      dispatch({ type: 'SET_COMMUNITY_POSTS', payload: posts });

      // Set leaderboard
      dispatch({ type: 'SET_LEADERBOARD', payload: mockLeaderboard });

      // Load settings
      const settings = dataService.getSettings();
      dispatch({ type: 'SET_SETTINGS', payload: settings });

      // Generate personalized tips
      const personalizedTips = mlService.generatePersonalizedTips(metrics);
      dispatch({ type: 'SET_PERSONALIZED_TIPS', payload: personalizedTips });

    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to load user data' });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  // Save metrics
  const saveMetrics = async (metricsData: Omit<MetricsData, 'id' | 'userId' | 'createdAt'>) => {
    if (!state.user) return;

    const newMetrics: MetricsData = {
      id: `metrics-${Date.now()}`,
      userId: state.user.id,
      createdAt: new Date().toISOString(),
      ...metricsData,
      points: Math.round((metricsData.energy * 0.1) + (metricsData.water * 0.01) + (metricsData.waste * 0.5)),
    };

    dataService.saveMetrics(newMetrics);
    dispatch({ type: 'ADD_METRICS', payload: newMetrics });

    // Update personalized tips
    const allMetrics = [...state.metrics, newMetrics];
    const personalizedTips = mlService.generatePersonalizedTips(allMetrics);
    dispatch({ type: 'SET_PERSONALIZED_TIPS', payload: personalizedTips });

    // Update user points
    const totalPoints = state.user.totalPoints + newMetrics.points;
    const updatedUser = { ...state.user, totalPoints };
    dataService.saveUserProfile(updatedUser);
    dispatch({ type: 'SET_USER', payload: updatedUser });
  };

  // Join challenge
  const joinChallenge = async (challengeId: string) => {
    if (!state.user) return;

    const challenge = state.challenges.find(c => c.id === challengeId);
    if (!challenge) return;

    const userChallenge: UserChallenge = {
      id: `user-challenge-${Date.now()}`,
      userId: state.user.id,
      challengeId,
      startDate: new Date().toISOString(),
      endDate: new Date(Date.now() + challenge.duration * 24 * 60 * 60 * 1000).toISOString(),
      status: 'active',
      progress: 0,
    };

    dataService.saveUserChallenge(userChallenge);
    dispatch({ type: 'ADD_USER_CHALLENGE', payload: userChallenge });
  };

  // Create community post
  const createPost = async (content: string, emoji?: string, image?: string) => {
    if (!state.user) return;

    const post: CommunityPost = {
      id: `post-${Date.now()}`,
      userId: state.user.id,
      userName: state.user.name,
      content,
      emoji,
      image,
      createdAt: new Date().toISOString(),
      likes: 0,
      likedBy: [],
    };

    dataService.saveCommunityPost(post);
    dispatch({ type: 'ADD_COMMUNITY_POST', payload: post });
  };

  // Like post
  const likePost = (postId: string) => {
    if (!state.user) return;
    
    dataService.likeCommunityPost(postId, state.user.id);
    dispatch({ type: 'LIKE_COMMUNITY_POST', payload: { postId, userId: state.user.id } });
  };

  // Update settings
  const updateSettings = (newSettings: any) => {
    const updatedSettings = { ...state.settings, ...newSettings };
    dataService.saveSettings(updatedSettings);
    dispatch({ type: 'SET_SETTINGS', payload: updatedSettings });
  };

  // Update user profile
  const updateUserProfile = (updates: Partial<UserProfile>) => {
    if (!state.user) return;
    
    const updatedUser = { ...state.user, ...updates };
    dataService.saveUserProfile(updatedUser);
    dispatch({ type: 'SET_USER', payload: updatedUser });
  };

  // Generate personalized tips
  const generatePersonalizedTips = () => {
    const personalizedTips = mlService.generatePersonalizedTips(state.metrics);
    dispatch({ type: 'SET_PERSONALIZED_TIPS', payload: personalizedTips });
  };

  useEffect(() => {
    loadUserData();
  }, []);

  const actions = {
    loadUserData,
    saveMetrics,
    joinChallenge,
    createPost,
    likePost,
    updateSettings,
    updateUserProfile,
    generatePersonalizedTips,
  };

  return (
    <AppContext.Provider value={{ state, dispatch, actions }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}