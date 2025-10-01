import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, 
  Zap, 
  Droplets, 
  Trash2, 
  Save, 
  TrendingUp,
  Calendar,
  AlertCircle
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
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

function Report() {
  const { state, actions } = useApp();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    month: new Date().toISOString().slice(0, 7),
    energy: '',
    water: '',
    waste: '',
    note: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.energy || parseFloat(formData.energy) < 0) {
      newErrors.energy = 'Please enter a valid energy value';
    }
    if (!formData.water || parseFloat(formData.water) < 0) {
      newErrors.water = 'Please enter a valid water value';
    }
    if (!formData.waste || parseFloat(formData.waste) < 0) {
      newErrors.waste = 'Please enter a valid waste value';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      await actions.saveMetrics({
        month: formData.month,
        energy: parseFloat(formData.energy),
        water: parseFloat(formData.water),
        waste: parseFloat(formData.waste),
        points: 0, // Set to 0 or calculate based on your logic
        note: formData.note,
      });

      // Reset form
      setFormData({
        month: new Date().toISOString().slice(0, 7),
        energy: '',
        water: '',
        waste: '',
        note: '',
      });

      // Show success message (you could implement a toast notification here)
      alert('Metrics saved successfully!');
    } catch (error) {
      console.error('Error saving metrics:', error);
      alert('Failed to save metrics. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [field]: e.target.value,
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: '',
      }));
    }
  };

  // Get existing data for the selected month
  const existingData = state.metrics.find(m => m.month === formData.month);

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
          Report Usage Data 📊
        </h1>
        <p className="text-lg text-gray-600">
          Log your monthly sustainability metrics to track progress
        </p>
      </motion.div>

      {/* Quick Stats */}
      <motion.div variants={itemVariants}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-primary-100 rounded-xl mx-auto mb-4">
              <FileText className="w-6 h-6 text-primary-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">
              {state.metrics.length}
            </h3>
            <p className="text-gray-600">Reports Submitted</p>
          </Card>

          <Card className="text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-success-100 rounded-xl mx-auto mb-4">
              <TrendingUp className="w-6 h-6 text-success-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">
              {state.user?.totalPoints || 0}
            </h3>
            <p className="text-gray-600">Points Earned</p>
          </Card>

          <Card className="text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-xl mx-auto mb-4">
              <Calendar className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">
              {formData.month}
            </h3>
            <p className="text-gray-600">Current Period</p>
          </Card>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Usage Form */}
        <motion.div variants={itemVariants}>
          <Card>
            <h2 className="text-xl font-bold text-gray-900 mb-6">Log Usage Data</h2>
            
            {existingData && (
              <div className="mb-6 p-4 bg-warning-50 border border-warning-200 rounded-xl">
                <div className="flex gap-2">
                  <AlertCircle className="w-5 h-5 text-warning-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-warning-800">
                      Data already exists for this month
                    </p>
                    <p className="text-sm text-warning-700">
                      Submitting new data will update the existing record.
                    </p>
                  </div>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Month Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Report Month
                </label>
                <input
                  type="month"
                  value={formData.month}
                  onChange={handleChange('month')}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                />
              </div>

              {/* Energy Usage */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-yellow-600" />
                    Energy Usage (kWh)
                  </div>
                </label>
                <input
                  type="number"
                  step="0.1"
                  placeholder="e.g., 250.5"
                  value={formData.energy}
                  onChange={handleChange('energy')}
                  className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 ${
                    errors.energy ? 'border-error-500' : 'border-gray-300'
                  }`}
                />
                {errors.energy && (
                  <p className="text-sm text-error-600 mt-1">{errors.energy}</p>
                )}
              </div>

              {/* Water Usage */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <div className="flex items-center gap-2">
                    <Droplets className="w-4 h-4 text-blue-600" />
                    Water Usage (Liters)
                  </div>
                </label>
                <input
                  type="number"
                  step="1"
                  placeholder="e.g., 5000"
                  value={formData.water}
                  onChange={handleChange('water')}
                  className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 ${
                    errors.water ? 'border-error-500' : 'border-gray-300'
                  }`}
                />
                {errors.water && (
                  <p className="text-sm text-error-600 mt-1">{errors.water}</p>
                )}
              </div>

              {/* Waste Generated */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <div className="flex items-center gap-2">
                    <Trash2 className="w-4 h-4 text-green-600" />
                    Waste Generated (kg)
                  </div>
                </label>
                <input
                  type="number"
                  step="0.1"
                  placeholder="e.g., 25.5"
                  value={formData.waste}
                  onChange={handleChange('waste')}
                  className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 ${
                    errors.waste ? 'border-error-500' : 'border-gray-300'
                  }`}
                />
                {errors.waste && (
                  <p className="text-sm text-error-600 mt-1">{errors.waste}</p>
                )}
              </div>

              {/* Optional Note */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Notes (Optional)
                </label>
                <textarea
                  rows={3}
                  placeholder="Any additional notes about your usage this month..."
                  value={formData.note}
                  onChange={handleChange('note')}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 resize-none"
                />
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                variant="primary"
                fullWidth
                loading={loading}
                icon={Save}
              >
                {existingData ? 'Update Data' : 'Save Data'}
              </Button>
            </form>
          </Card>
        </motion.div>

        {/* Recent Reports */}
        <motion.div variants={itemVariants}>
          <Card>
            <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Reports</h2>
            
            {state.metrics.length === 0 ? (
              <div className="text-center py-12">
                <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No reports yet</h3>
                <p className="text-gray-600">Start by logging your first month's data.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {state.metrics
                  .sort((a, b) => b.month.localeCompare(a.month))
                  .slice(0, 6)
                  .map(metric => (
                    <div key={metric.id} className="p-4 bg-gray-50 rounded-xl">
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-semibold text-gray-900">{metric.month}</span>
                        <span className="px-2 py-1 bg-primary-100 text-primary-600 text-sm font-medium rounded-full">
                          {metric.points} pts
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <Zap className="w-4 h-4 text-yellow-600" />
                          <span>{metric.energy} kWh</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Droplets className="w-4 h-4 text-blue-600" />
                          <span>{metric.water} L</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Trash2 className="w-4 h-4 text-green-600" />
                          <span>{metric.waste} kg</span>
                        </div>
                      </div>
                      {metric.note && (
                        <p className="text-sm text-gray-600 mt-2">{metric.note}</p>
                      )}
                    </div>
                  ))}
              </div>
            )}
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default Report;