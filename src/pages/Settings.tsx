import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  MapPin, 
  Shield, 
  Bell, 
  Download, 
  Trash2, 
  Save,
  AlertTriangle,
  Check,
  Upload,
  Eye,
  EyeOff
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { dataService } from '../services/dataService';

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

function Settings() {
  const { state, actions } = useApp();
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [profileForm, setProfileForm] = useState({
    name: state.user?.name || '',
    neighborhood: state.user?.neighborhood || '',
  });
  const [privacySettings, setPrivacySettings] = useState(
    state.user?.privacySettings || {
      shareData: true,
      showOnLeaderboard: true,
    }
  );
  const [notifications, setNotifications] = useState(
    state.settings?.notifications || {
      challenges: true,
      tips: true,
      community: true,
      reports: true,
    }
  );

  const handleSaveProfile = async () => {
    setLoading(true);
    try {
      await actions.updateUserProfile({
        ...profileForm,
        privacySettings,
      });
      
      await actions.updateSettings({
        ...state.settings,
        notifications,
      });

      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (error) {
      console.error('Error saving settings:', error);
      alert('Failed to save settings. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleExportData = () => {
    const data = dataService.exportData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `sustainability-data-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleImportData = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string);
        // Here you would implement data import logic
        console.log('Import data:', data);
        alert('Data import functionality would be implemented here');
      } catch (error) {
        alert('Invalid file format');
      }
    };
    reader.readAsText(file);
  };

  const handleDeleteAllData = () => {
    if (showDeleteConfirm) {
      dataService.clearAllData();
      window.location.reload();
    } else {
      setShowDeleteConfirm(true);
      setTimeout(() => setShowDeleteConfirm(false), 5000);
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
          Settings ⚙️
        </h1>
        <p className="text-lg text-gray-600">
          Manage your profile, privacy, and app preferences
        </p>
      </motion.div>

      {/* Save Success Message */}
      {saved && (
        <motion.div 
          variants={itemVariants}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 p-4 bg-success-50 border border-success-200 rounded-xl"
        >
          <Check className="w-5 h-5 text-success-600" />
          <span className="text-success-800 font-medium">Settings saved successfully!</span>
        </motion.div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Profile Settings */}
        <motion.div variants={itemVariants}>
          <Card>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-primary-100 rounded-xl">
                <User className="w-5 h-5 text-primary-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-900">Profile</h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  value={profileForm.name}
                  onChange={(e) => setProfileForm(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    Neighborhood
                  </div>
                </label>
                <input
                  type="text"
                  value={profileForm.neighborhood}
                  onChange={(e) => setProfileForm(prev => ({ ...prev, neighborhood: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="Enter your neighborhood"
                />
              </div>

              <div className="pt-4">
                <h3 className="font-semibold text-gray-900 mb-3">Account Stats</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-gray-50 rounded-xl">
                    <div className="text-2xl font-bold text-primary-600">
                      {state.user?.totalPoints || 0}
                    </div>
                    <div className="text-sm text-gray-600">Total Points</div>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-xl">
                    <div className="text-2xl font-bold text-primary-600">
                      {state.metrics.length}
                    </div>
                    <div className="text-sm text-gray-600">Reports</div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Privacy Settings */}
        <motion.div variants={itemVariants}>
          <Card>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-blue-100 rounded-xl">
                <Shield className="w-5 h-5 text-blue-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-900">Privacy</h2>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">Share Data</h3>
                  <p className="text-sm text-gray-600">Allow your data to be used for community insights</p>
                </div>
                <button
                  onClick={() => setPrivacySettings(prev => ({ ...prev, shareData: !prev.shareData }))}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    privacySettings.shareData ? 'bg-primary-500' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      privacySettings.shareData ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">Show on Leaderboard</h3>
                  <p className="text-sm text-gray-600">Display your rank and points publicly</p>
                </div>
                <button
                  onClick={() => setPrivacySettings(prev => ({ ...prev, showOnLeaderboard: !prev.showOnLeaderboard }))}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    privacySettings.showOnLeaderboard ? 'bg-primary-500' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      privacySettings.showOnLeaderboard ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Notification Settings */}
        <motion.div variants={itemVariants}>
          <Card>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-yellow-100 rounded-xl">
                <Bell className="w-5 h-5 text-yellow-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-900">Notifications</h2>
            </div>

            <div className="space-y-4">
              {Object.entries(notifications).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium text-gray-900 capitalize">{key}</h3>
                    <p className="text-sm text-gray-600">
                      {key === 'challenges' && 'Get notified about new challenges'}
                      {key === 'tips' && 'Receive personalized sustainability tips'}
                      {key === 'community' && 'Updates on community posts and activity'}
                      {key === 'reports' && 'Monthly report generation reminders'}
                    </p>
                  </div>
                  <button
                    onClick={() => setNotifications(prev => ({ ...prev, [key]: !value }))}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      value ? 'bg-primary-500' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        value ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Data Management */}
        <motion.div variants={itemVariants}>
          <Card>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-green-100 rounded-xl">
                <Download className="w-5 h-5 text-green-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-900">Data Management</h2>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Export Data</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Download all your data in JSON format for backup or transfer
                </p>
                <Button variant="outline" onClick={handleExportData} icon={Download}>
                  Export Data
                </Button>
              </div>

              <div>
                <h3 className="font-medium text-gray-900 mb-2">Import Data</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Import previously exported data
                </p>
                <div className="flex items-center gap-4">
                  <input
                    type="file"
                    accept=".json"
                    onChange={handleImportData}
                    className="hidden"
                    id="import-data"
                  />
                  <label htmlFor="import-data">
                    <Button variant="outline" icon={Upload} onClick={() => {}}>
                      Import Data
                    </Button>
                  </label>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <h3 className="font-medium text-gray-900 mb-2 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-warning-500" />
                  Danger Zone
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  Permanently delete all your data. This action cannot be undone.
                </p>
                <Button
                  variant={showDeleteConfirm ? "error" : "outline"}
                  onClick={handleDeleteAllData}
                  icon={Trash2}
                >
                  {showDeleteConfirm ? 'Click again to confirm' : 'Delete All Data'}
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Save Button */}
      <motion.div variants={itemVariants}>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-gray-900">Save Changes</h3>
              <p className="text-sm text-gray-600">
                Make sure to save your changes before leaving this page
              </p>
            </div>
            <Button
              variant="primary"
              onClick={handleSaveProfile}
              loading={loading}
              icon={Save}
              size="lg"
            >
              Save Settings
            </Button>
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
}

export default Settings;