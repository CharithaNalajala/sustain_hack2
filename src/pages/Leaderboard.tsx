import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Trophy, 
  Medal, 
  Award, 
  TrendingUp, 
  Users,
  Filter,
  MapPin
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Card } from '../components/common/Card';
import { LoadingSpinner } from '../components/common/LoadingSpinner';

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

function Leaderboard() {
  const { state } = useApp();
  const [filter, setFilter] = useState<'all' | 'neighborhood'>('all');

  if (state.loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const filteredLeaderboard = state.leaderboard.filter(entry => 
    filter === 'all' || entry.neighborhood === state.user?.neighborhood
  );

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Trophy className="w-6 h-6 text-yellow-500" />;
    if (rank === 2) return <Medal className="w-6 h-6 text-gray-400" />;
    if (rank === 3) return <Award className="w-6 h-6 text-amber-600" />;
    return (
      <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center">
        <span className="text-sm font-bold text-gray-600">{rank}</span>
      </div>
    );
  };

  const getRankBadgeColor = (rank: number) => {
    if (rank === 1) return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    if (rank === 2) return 'bg-gray-100 text-gray-800 border-gray-200';
    if (rank === 3) return 'bg-amber-100 text-amber-800 border-amber-200';
    return 'bg-blue-100 text-blue-800 border-blue-200';
  };

  const currentUserEntry = state.leaderboard.find(entry => entry.userName === state.user?.name);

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
          Community Leaderboard 🏆
        </h1>
        <p className="text-lg text-gray-600">
          See how you stack up against other sustainability champions
        </p>
      </motion.div>

      {/* Stats Overview */}
      <motion.div variants={itemVariants}>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-primary-100 rounded-xl mx-auto mb-4">
              <Users className="w-6 h-6 text-primary-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">
              {state.leaderboard.length}
            </h3>
            <p className="text-gray-600">Active Users</p>
          </Card>

          <Card className="text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-yellow-100 rounded-xl mx-auto mb-4">
              <Trophy className="w-6 h-6 text-yellow-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">
              {currentUserEntry?.rank || 'N/A'}
            </h3>
            <p className="text-gray-600">Your Rank</p>
          </Card>

          <Card className="text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-success-100 rounded-xl mx-auto mb-4">
              <TrendingUp className="w-6 h-6 text-success-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">
              {state.user?.totalPoints || 0}
            </h3>
            <p className="text-gray-600">Your Points</p>
          </Card>

          <Card className="text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-xl mx-auto mb-4">
              <MapPin className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">
              {state.user?.neighborhood || 'N/A'}
            </h3>
            <p className="text-gray-600">Neighborhood</p>
          </Card>
        </div>
      </motion.div>

      {/* Filter */}
      <motion.div variants={itemVariants}>
        <Card>
          <div className="flex items-center gap-4">
            <Filter className="w-5 h-5 text-gray-600" />
            <div className="flex gap-2">
              <button
                onClick={() => setFilter('all')}
                className={`px-4 py-2 rounded-xl font-medium transition-colors ${
                  filter === 'all'
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                All Users
              </button>
              <button
                onClick={() => setFilter('neighborhood')}
                className={`px-4 py-2 rounded-xl font-medium transition-colors ${
                  filter === 'neighborhood'
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                My Neighborhood
              </button>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Top 3 Podium */}
      <motion.div variants={itemVariants}>
        <Card>
          <h2 className="text-xl font-bold text-gray-900 mb-6 text-center">Top Performers</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredLeaderboard.slice(0, 3).map((entry, index) => (
              <motion.div
                key={entry.id}
                className={`text-center p-6 rounded-xl border-2 ${
                  entry.userName === state.user?.name
                    ? 'border-primary-300 bg-primary-50'
                    : 'border-gray-200 bg-white'
                }`}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex justify-center mb-4">
                  {getRankIcon(entry.rank)}
                </div>
                
                <div className="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-white">
                    {entry.userName.charAt(0)}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  {entry.userName}
                  {entry.userName === state.user?.name && (
                    <span className="ml-2 text-primary-600">(You)</span>
                  )}
                </h3>
                
                <p className="text-sm text-gray-600 mb-3">{entry.neighborhood}</p>
                
                <div className="space-y-2">
                  <div className={`px-3 py-1 rounded-full border ${getRankBadgeColor(entry.rank)}`}>
                    <span className="text-sm font-medium">
                      {entry.totalPoints.toLocaleString()} total points
                    </span>
                  </div>
                  <div className="px-3 py-1 rounded-full bg-secondary-100 text-secondary-700">
                    <span className="text-sm font-medium">
                      +{entry.monthlyPoints} this month
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Full Leaderboard */}
      <motion.div variants={itemVariants}>
        <Card>
          <h2 className="text-xl font-bold text-gray-900 mb-6">
            {filter === 'neighborhood' ? 'Neighborhood Rankings' : 'Global Rankings'}
          </h2>
          
          <div className="space-y-3">
            {filteredLeaderboard.map((entry) => (
              <motion.div
                key={entry.id}
                className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${
                  entry.userName === state.user?.name
                    ? 'border-primary-300 bg-primary-50 shadow-sm'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
                whileHover={{ scale: 1.01 }}
              >
                <div className="flex-shrink-0">
                  {getRankIcon(entry.rank)}
                </div>

                <div className="w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center">
                  <span className="text-lg font-bold text-white">
                    {entry.userName.charAt(0)}
                  </span>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-gray-900">
                      {entry.userName}
                    </h3>
                    {entry.userName === state.user?.name && (
                      <span className="px-2 py-1 bg-primary-500 text-white text-xs font-medium rounded-full">
                        You
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600">{entry.neighborhood}</p>
                </div>

                <div className="flex flex-col items-end gap-1">
                  <span className="text-lg font-bold text-gray-900">
                    {entry.totalPoints.toLocaleString()}
                  </span>
                  <span className="text-sm text-secondary-600">
                    +{entry.monthlyPoints} this month
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredLeaderboard.length === 0 && (
            <div className="text-center py-12">
              <Trophy className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">No rankings available</h3>
              <p className="text-gray-600">
                {filter === 'neighborhood' 
                  ? 'No other users in your neighborhood yet.'
                  : 'Leaderboard data is not available.'}
              </p>
            </div>
          )}
        </Card>
      </motion.div>
    </motion.div>
  );
}

export default Leaderboard;