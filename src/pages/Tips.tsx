import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  Filter, 
  Lightbulb, 
  Zap, 
  Droplets, 
  Trash2, 
  Star,
  Clock,
  Bookmark
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { Tip } from '../types';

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

// Mock tips data
const mockTips: Tip[] = [
  {
    id: '1',
    title: 'Switch to LED Bulbs',
    description: 'LED bulbs use up to 80% less energy than traditional incandescent bulbs and last 25 times longer.',
    category: 'energy',
    difficulty: 'easy',
    estimatedSavings: '50-100 kWh/year',
    tags: ['lighting', 'electricity', 'easy', 'cost-effective'],
  },
  {
    id: '2',
    title: 'Unplug Electronics When Not in Use',
    description: 'Many devices continue to draw power even when turned off. Unplugging them can reduce phantom energy consumption.',
    category: 'energy',
    difficulty: 'easy',
    estimatedSavings: '10-20 kWh/month',
    tags: ['electronics', 'standby', 'easy'],
  },
  {
    id: '3',
    title: 'Install a Programmable Thermostat',
    description: 'Automatically adjust temperature when youre away to save energy without sacrificing comfort.',
    category: 'energy',
    difficulty: 'medium',
    estimatedSavings: '100-200 kWh/year',
    tags: ['heating', 'cooling', 'automation', 'comfort'],
  },
  {
    id: '4',
    title: 'Fix Water Leaks Immediately',
    description: 'A single dripping faucet can waste over 3,000 gallons per year. Regular maintenance prevents waste.',
    category: 'water',
    difficulty: 'medium',
    estimatedSavings: '1000-3000L/year',
    tags: ['plumbing', 'leaks', 'maintenance'],
  },
  {
    id: '5',
    title: 'Take Shorter Showers',
    description: 'Reducing shower time by just 2 minutes can save 10 gallons per shower and significant energy.',
    category: 'water',
    difficulty: 'easy',
    estimatedSavings: '300-500L/month',
    tags: ['shower', 'bathroom', 'habits', 'daily'],
  },
  {
    id: '6',
    title: 'Install Low-Flow Showerheads',
    description: 'Modern low-flow showerheads maintain good water pressure while using 30-50% less water.',
    category: 'water',
    difficulty: 'medium',
    estimatedSavings: '1000-2000L/month',
    tags: ['shower', 'bathroom', 'hardware', 'efficiency'],
  },
  {
    id: '7',
    title: 'Compost Organic Waste',
    description: 'Turn food scraps into nutrient-rich soil amendment while reducing landfill waste by up to 30%.',
    category: 'waste',
    difficulty: 'medium',
    estimatedSavings: '30-50% waste reduction',
    tags: ['composting', 'organic', 'gardening', 'soil'],
  },
  {
    id: '8',
    title: 'Use Reusable Shopping Bags',
    description: 'Replace single-use plastic bags with durable reusable alternatives to reduce plastic waste.',
    category: 'waste',
    difficulty: 'easy',
    estimatedSavings: '100+ bags/year',
    tags: ['plastic', 'shopping', 'reusable', 'daily'],
  },
  {
    id: '9',
    title: 'Repair Instead of Replace',
    description: 'Before discarding broken items, consider repair options to extend their lifespan and reduce waste.',
    category: 'waste',
    difficulty: 'medium',
    estimatedSavings: '20-40% less purchases',
    tags: ['repair', 'maintenance', 'sustainability', 'money-saving'],
  },
  {
    id: '10',
    title: 'Start a Neighborhood Tool Library',
    description: 'Share tools with neighbors to reduce individual purchases and build community connections.',
    category: 'general',
    difficulty: 'hard',
    estimatedSavings: 'Varies',
    tags: ['community', 'sharing', 'tools', 'cooperation'],
  }
];

function Tips() {
  const { state } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'energy' | 'water' | 'waste' | 'general'>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | 'easy' | 'medium' | 'hard'>('all');
  const [savedTips, setSavedTips] = useState<Set<string>>(new Set());

  // Use mock tips instead of state.tips for now
  const allTips = mockTips;

  const filteredTips = useMemo(() => {
    return allTips.filter(tip => {
      const matchesSearch = tip.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           tip.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           tip.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesCategory = categoryFilter === 'all' || tip.category === categoryFilter;
      const matchesDifficulty = difficultyFilter === 'all' || tip.difficulty === difficultyFilter;
      
      return matchesSearch && matchesCategory && matchesDifficulty;
    });
  }, [allTips, searchTerm, categoryFilter, difficultyFilter]);

  const toggleSaveTip = (tipId: string) => {
    const newSaved = new Set(savedTips);
    if (newSaved.has(tipId)) {
      newSaved.delete(tipId);
    } else {
      newSaved.add(tipId);
    }
    setSavedTips(newSaved);
  };

  const getCategoryIcon = (category: Tip['category']) => {
    switch (category) {
      case 'energy':
        return <Zap className="w-4 h-4" />;
      case 'water':
        return <Droplets className="w-4 h-4" />;
      case 'waste':
        return <Trash2 className="w-4 h-4" />;
      default:
        return <Lightbulb className="w-4 h-4" />;
    }
  };

  const getCategoryColor = (category: Tip['category']) => {
    switch (category) {
      case 'energy':
        return 'bg-yellow-100 text-yellow-600';
      case 'water':
        return 'bg-blue-100 text-blue-600';
      case 'waste':
        return 'bg-green-100 text-green-600';
      default:
        return 'bg-purple-100 text-purple-600';
    }
  };

  const getDifficultyColor = (difficulty: Tip['difficulty']) => {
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

  if (state.loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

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
          Sustainability Tips 💡
        </h1>
        <p className="text-lg text-gray-600">
          Discover actionable tips to reduce your environmental impact
        </p>
      </motion.div>

      {/* Personalized Tips Section */}
      {state.personalizedTips.length > 0 && (
        <motion.div variants={itemVariants}>
          <Card>
            <div className="flex items-center gap-2 mb-4">
              <Star className="w-5 h-5 text-primary-600" />
              <h2 className="text-xl font-bold text-gray-900">Personalized for You</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {state.personalizedTips.map((tip) => (
                <div key={tip.id} className="p-4 bg-primary-50 rounded-xl border border-primary-200">
                  <div className="flex items-start justify-between mb-2">
                    <div className={`p-1.5 rounded-lg ${getCategoryColor(tip.category)}`}>
                      {getCategoryIcon(tip.category)}
                    </div>
                    <button
                      onClick={() => toggleSaveTip(tip.id)}
                      className="text-primary-600 hover:text-primary-700"
                    >
                      <Bookmark size={16} className={savedTips.has(tip.id) ? 'fill-current' : ''} />
                    </button>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1">{tip.title}</h3>
                  <p className="text-sm text-gray-600">{tip.description}</p>
                  <div className="flex items-center justify-between mt-3">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getDifficultyColor(tip.difficulty)}`}>
                      {tip.difficulty}
                    </span>
                    <span className="text-xs text-primary-600 font-medium">
                      Save: {tip.estimatedSavings}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      )}

      {/* Search and Filters */}
      <motion.div variants={itemVariants}>
        <Card>
          <div className="space-y-4">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search tips..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              />
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category
                </label>
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value as any)}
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
                  value={difficultyFilter}
                  onChange={(e) => setDifficultyFilter(e.target.value as any)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                >
                  <option value="all">All Difficulties</option>
                  <option value="easy">Easy</option>
                  <option value="medium">Medium</option>
                  <option value="hard">Hard</option>
                </select>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Tips Grid */}
      <motion.div variants={itemVariants}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTips.map((tip) => (
            <motion.div key={tip.id} variants={itemVariants}>
              <Card hover className="h-full flex flex-col">
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-2 rounded-xl ${getCategoryColor(tip.category)}`}>
                      {getCategoryIcon(tip.category)}
                    </div>
                    <button
                      onClick={() => toggleSaveTip(tip.id)}
                      className="text-gray-400 hover:text-primary-600 transition-colors"
                    >
                      <Bookmark size={20} className={savedTips.has(tip.id) ? 'fill-current text-primary-600' : ''} />
                    </button>
                  </div>

                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {tip.title}
                  </h3>
                  <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                    {tip.description}
                  </p>

                  <div className="flex items-center gap-2 mb-4">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getDifficultyColor(tip.difficulty)}`}>
                      {tip.difficulty}
                    </span>
                    <span className="px-2 py-1 text-xs font-medium rounded-full bg-primary-100 text-primary-600">
                      {tip.category}
                    </span>
                  </div>

                  <div className="flex items-center gap-1 text-sm text-success-600 mb-4">
                    <Clock size={14} />
                    <span>Save: {tip.estimatedSavings}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1 mt-auto">
                  {tip.tags.slice(0, 3).map(tag => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                  {tip.tags.length > 3 && (
                    <span className="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded-full">
                      +{tip.tags.length - 3}
                    </span>
                  )}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {filteredTips.length === 0 && (
          <div className="text-center py-12">
            <Lightbulb className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">No tips found</h3>
            <p className="text-gray-600">Try adjusting your search terms or filters.</p>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

export default Tips;