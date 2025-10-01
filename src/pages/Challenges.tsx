import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Target, 
  Clock, 
  Users, 
  Star, 
  CheckCircle, 
  TrendingUp,
  Zap,
  Droplets,
  Trash2
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { Challenge } from '../types';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 100,
    },
  },
};

function Challenges() {
  const { state, actions } = useApp();
  const [filter, setFilter] = useState<'all' | 'energy' | 'water' | 'waste' | 'general'>('all');
  const [difficulty, setDifficulty] = useState<'all' | 'easy' | 'medium' | 'hard'>('all');

  if (state.loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const filteredChallenges = state.challenges.filter(challenge => {
    const categoryMatch = filter === 'all' || challenge.category === filter;
    const difficultyMatch = difficulty === 'all' || challenge.difficulty === difficulty;
    return categoryMatch && difficultyMatch;
  });

  const getCategoryIcon = (category: Challenge['category']) => {
    switch (category) {
      case 'energy':
        return <Zap className="w-5 h-5" />;
      case 'water':
        return <Droplets className="w-5 h-5" />;
      case 'waste':
        return <Trash2 className="w-5 h-5" />;
      default:
        return <Target className="w-5 h-5" />;
    }
  };

  const getCategoryColor = (category: Challenge['category']) => {
    switch (category) {
      case 'energy':
        return 'bg-yellow-100 text-yellow-600';
      case 'water':
        return 'bg-blue-100 text-blue-600';
      case 'waste':
        return 'bg-green-100 text-green-600';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  const getDifficultyColor = (difficulty: Challenge['difficulty']) => {
    switch (difficulty) {
      case 'easy':
        return 'bg-success-100 text-success-600';
      case 'medium':
        return 'bg-warning-100 text-warning-600';
      case 'hard':
        return 'bg-error-100 text-error-600';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  const isUserInChallenge = (challengeId: string) => {
    return state.userChallenges.some(uc => uc.challengeId === challengeId && uc.status === 'active');
  };

  return (
    <motion.div
      className="space-y-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="text-center lg:text-left">
        <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
          Sustainability Challenges 🎯
        </h1>
        <p className="text-lg text-gray-600">
          Take on challenges to earn points and improve your sustainability impact
        </p>
      </motion.div>

      {/* Active Challenges Summary */}
      <motion.div variants={itemVariants}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-primary-100 rounded-xl mx-auto mb-4">
              <Target className="w-6 h-6 text-primary-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">
              {state.userChallenges.filter(uc => uc.status === 'active').length}
            </h3>
            <p className="text-gray-600">Active Challenges</p>
          </Card>

          <Card className="text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-success-100 rounded-xl mx-auto mb-4">
              <CheckCircle className="w-6 h-6 text-success-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">
              {state.userChallenges.filter(uc => uc.status === 'completed').length}
            </h3>
            <p className="text-gray-600">Completed</p>
          </Card>

          <Card className="text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-warning-100 rounded-xl mx-auto mb-4">
              <TrendingUp className="w-6 h-6 text-warning-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">
              {state.userChallenges.reduce((acc, uc) => acc + (uc.status === 'completed' ? state.challenges.find(c => c.id === uc.challengeId)?.points || 0 : 0), 0)}
            </h3>
            <p className="text-gray-600">Points Earned</p>
          </Card>
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div variants={itemVariants}>
        <Card>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category
              </label>
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value as any)}
                className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              >
                <option value="all">All Categories</option>
                <option value="energy">Energy</option>
                <option value="water">Water</option>
                <option value="waste">Waste</option>
                <option value="general">General</option>
              </select>
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Difficulty
              </label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as any)}
                className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              >
                <option value="all">All Difficulties</option>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Challenges Grid */}
      <motion.div variants={itemVariants}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredChallenges.map((challenge) => {
            const isJoined = isUserInChallenge(challenge.id);
            const userChallenge = state.userChallenges.find(uc => uc.challengeId === challenge.id && uc.status === 'active');

            return (
              <motion.div key={challenge.id} variants={itemVariants}>
                <Card hover className="h-full flex flex-col">
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`p-2 rounded-xl ${getCategoryColor(challenge.category)}`}>
                        {getCategoryIcon(challenge.category)}
                      </div>
                      <div className="flex gap-2">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getDifficultyColor(challenge.difficulty)}`}>
                          {challenge.difficulty}
                        </span>
                        <span className="px-2 py-1 text-xs font-medium rounded-full bg-primary-100 text-primary-600">
                          {challenge.points} pts
                        </span>
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {challenge.title}
                    </h3>
                    <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                      {challenge.description}
                    </p>

                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                      <div className="flex items-center gap-1">
                        <Clock size={14} />
                        <span>{challenge.duration} days</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users size={14} />
                        <span>{challenge.participantCount || 0} joined</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-auto">
                    {isJoined ? (
                      <div className="space-y-3">
                        {userChallenge && (
                          <div>
                            <div className="flex justify-between text-sm text-gray-600 mb-1">
                              <span>Progress</span>
                              <span>{userChallenge.progress}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-primary-500 h-2 rounded-full transition-all duration-300"
                                style={{ width: `${userChallenge.progress}%` }}
                              />
                            </div>
                          </div>
                        )}
                        <Button variant="ghost" fullWidth disabled>
                          <CheckCircle size={16} />
                          Challenge Active
                        </Button>
                      </div>
                    ) : (
                      <Button 
                        variant="primary" 
                        fullWidth 
                        onClick={() => actions.joinChallenge(challenge.id)}
                      >
                        <Star size={16} />
                        Accept Challenge
                      </Button>
                    )}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {filteredChallenges.length === 0 && (
          <div className="text-center py-12">
            <Target className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">No challenges found</h3>
            <p className="text-gray-600">Try adjusting your filters to see more challenges.</p>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

export default Challenges;