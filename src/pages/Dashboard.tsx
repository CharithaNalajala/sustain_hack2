import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Zap, 
  Droplets, 
  Trash2, 
  Target, 
  FileText,
  Award,
  MessageCircle
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { ProgressBar } from '../components/common/ProgressBar';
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

export function Dashboard() {
  const { state } = useApp();

  if (state.loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const currentMonth = new Date().toISOString().slice(0, 7);
  const currentMetrics = state.metrics.find(m => m.month === currentMonth);
  const recentPosts = state.communityPosts.slice(0, 3);

  // Mock targets for progress calculation
  const targets = { energy: 300, water: 8000, waste: 50 };

  return (
    <motion.div
      className="space-y-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Welcome Header */}
      <motion.div variants={itemVariants} className="text-center lg:text-left">
        <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
          Welcome back, {state.user?.name}! 🌱
        </h1>
        <p className="text-lg text-gray-600">
          Track your sustainability journey and make a positive impact
        </p>
      </motion.div>

      {/* Stats Overview */}
      <motion.div 
        variants={itemVariants}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {/* Total Points */}
        <Card className="text-center">
          <div className="flex items-center justify-center w-12 h-12 bg-primary-100 rounded-xl mx-auto mb-4">
            <Award className="w-6 h-6 text-primary-600" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-1">
            {state.user?.totalPoints.toLocaleString() || 0}
          </h3>
          <p className="text-gray-600">Total Points</p>
        </Card>

        {/* Energy Usage */}
        <Card className="text-center">
          <div className="flex items-center justify-center w-12 h-12 bg-yellow-100 rounded-xl mx-auto mb-4">
            <Zap className="w-6 h-6 text-yellow-600" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-1">
            {currentMetrics?.energy || 0} kWh
          </h3>
          <p className="text-gray-600">This Month</p>
        </Card>

        {/* Water Usage */}
        <Card className="text-center">
          <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-xl mx-auto mb-4">
            <Droplets className="w-6 h-6 text-blue-600" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-1">
            {currentMetrics?.water || 0} L
          </h3>
          <p className="text-gray-600">This Month</p>
        </Card>

        {/* Waste Generated */}
        <Card className="text-center">
          <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-xl mx-auto mb-4">
            <Trash2 className="w-6 h-6 text-green-600" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-1">
            {currentMetrics?.waste || 0} kg
          </h3>
          <p className="text-gray-600">This Month</p>
        </Card>
      </motion.div>

      {/* Progress Tracking */}
      <motion.div variants={itemVariants}>
        <Card>
          <h2 className="text-xl font-bold text-gray-900 mb-6">Monthly Progress</h2>
          <div className="space-y-6">
            <ProgressBar
              value={currentMetrics?.energy || 0}
              max={targets.energy}
              label="Energy Usage"
              color="warning"
            />
            <ProgressBar
              value={currentMetrics?.water || 0}
              max={targets.water}
              label="Water Usage"
              color="primary"
            />
            <ProgressBar
              value={currentMetrics?.waste || 0}
              max={targets.waste}
              label="Waste Generated"
              color="success"
            />
          </div>
        </Card>
      </motion.div>

      {/* Quick Actions & Personalized Tips */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Quick Actions */}
        <motion.div variants={itemVariants}>
          <Card>
            <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
            <div className="space-y-4">
              <Link to="/challenges">
                <Button variant="primary" fullWidth icon={Target}>
                  Join New Challenges
                </Button>
              </Link>
              <Link to="/report">
                <Button variant="outline" fullWidth icon={FileText}>
                  Log Usage Data
                </Button>
              </Link>
              <Link to="/community">
                <Button variant="secondary" fullWidth icon={MessageCircle}>
                  Share Progress
                </Button>
              </Link>
            </div>
          </Card>
        </motion.div>

        {/* Personalized Tips */}
        <motion.div variants={itemVariants}>
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Tips For You</h2>
              <Link 
                to="/tips" 
                className="text-sm text-primary-600 hover:text-primary-700 font-medium"
              >
                View All
              </Link>
            </div>
            <div className="space-y-4">
              {state.personalizedTips.slice(0, 3).map((tip, index) => (
                <div key={tip.id} className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                    <span className="text-primary-600 text-sm font-bold">{index + 1}</span>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">{tip.title}</h3>
                    <p className="text-sm text-gray-600 mt-1">{tip.description}</p>
                    {tip.isPersonalized && (
                      <span className="inline-block mt-2 px-2 py-1 bg-primary-100 text-primary-600 text-xs font-medium rounded-full">
                        Personalized
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Recent Community Activity */}
      {recentPosts.length > 0 && (
        <motion.div variants={itemVariants}>
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Community Activity</h2>
              <Link 
                to="/community" 
                className="text-sm text-primary-600 hover:text-primary-700 font-medium"
              >
                View All Posts
              </Link>
            </div>
            <div className="space-y-4">
              {recentPosts.map(post => (
                <div key={post.id} className="flex gap-4 p-4 bg-gray-50 rounded-xl">
                  <div className="flex-shrink-0 w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">
                      {post.userName.charAt(0)}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-gray-900">{post.userName}</span>
                      <span className="text-sm text-gray-500">
                        {new Date(post.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-gray-700">{post.content}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-sm text-gray-500">{post.likes} likes</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      )}
    </motion.div>
  );
}