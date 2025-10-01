import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  MessageCircle, 
  Heart, 
  Share, 
  Plus, 
  Image, 
  X,
  Send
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

const popularEmojis = ['🌱', '♻️', '💚', '🌍', '✨', '👍', '🎉', '💡', '🌿', '🌺'];

function Community() {
  const { state, actions } = useApp();
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [newPost, setNewPost] = useState({
    content: '',
    emoji: '',
    image: '',
  });
  const [loading, setLoading] = useState(false);

  const handleCreatePost = async () => {
    if (!newPost.content.trim()) return;

    setLoading(true);
    try {
      await actions.createPost(newPost.content, newPost.emoji, newPost.image);
      setNewPost({ content: '', emoji: '', image: '' });
      setShowCreatePost(false);
    } catch (error) {
      console.error('Error creating post:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      setNewPost(prev => ({ ...prev, image: event.target?.result as string }));
    };
    reader.readAsDataURL(file);
  };

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));

    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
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
          Community Feed 🌍
        </h1>
        <p className="text-lg text-gray-600">
          Share your sustainability journey and connect with others
        </p>
      </motion.div>

      {/* Community Stats */}
      <motion.div variants={itemVariants}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-primary-100 rounded-xl mx-auto mb-4">
              <MessageCircle className="w-6 h-6 text-primary-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">
              {state.communityPosts.length}
            </h3>
            <p className="text-gray-600">Community Posts</p>
          </Card>

          <Card className="text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-error-100 rounded-xl mx-auto mb-4">
              <Heart className="w-6 h-6 text-error-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">
              {state.communityPosts.reduce((acc, post) => acc + post.likes, 0)}
            </h3>
            <p className="text-gray-600">Total Likes</p>
          </Card>

          <Card className="text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-secondary-100 rounded-xl mx-auto mb-4">
              <Share className="w-6 h-6 text-secondary-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">
              {new Set(state.communityPosts.map(post => post.userId)).size}
            </h3>
            <p className="text-gray-600">Active Members</p>
          </Card>
        </div>
      </motion.div>

      {/* Create Post Button */}
      <motion.div variants={itemVariants}>
        {!showCreatePost ? (
          <Button
            variant="primary"
            onClick={() => setShowCreatePost(true)}
            icon={Plus}
            size="lg"
            fullWidth
          >
            Share Your Progress
          </Button>
        ) : (
          <Card>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Create Post</h3>
                <button
                  onClick={() => setShowCreatePost(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X size={20} className="text-gray-500" />
                </button>
              </div>

              <textarea
                value={newPost.content}
                onChange={(e) => setNewPost(prev => ({ ...prev, content: e.target.value }))}
                placeholder="Share your sustainability wins, tips, or challenges..."
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 resize-none"
              />

              {/* Emoji Selector */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Add an emoji (optional)
                </label>
                <div className="flex flex-wrap gap-2">
                  {popularEmojis.map(emoji => (
                    <button
                      key={emoji}
                      onClick={() => setNewPost(prev => ({ ...prev, emoji }))}
                      className={`p-2 text-2xl hover:bg-gray-100 rounded-lg transition-colors ${
                        newPost.emoji === emoji ? 'bg-primary-100' : ''
                      }`}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
                {newPost.emoji && (
                  <div className="mt-2">
                    <span className="text-sm text-gray-600">Selected: </span>
                    <span className="text-2xl">{newPost.emoji}</span>
                    <button
                      onClick={() => setNewPost(prev => ({ ...prev, emoji: '' }))}
                      className="ml-2 text-sm text-error-600 hover:text-error-700"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>

              {/* Image Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Add an image (optional)
                </label>
                <div className="flex items-center gap-4">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="image-upload"
                  />
                  <label
                    htmlFor="image-upload"
                    className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-xl cursor-pointer transition-colors"
                  >
                    <Image size={16} />
                    <span className="text-sm">Choose Image</span>
                  </label>
                  {newPost.image && (
                    <button
                      onClick={() => setNewPost(prev => ({ ...prev, image: '' }))}
                      className="text-sm text-error-600 hover:text-error-700"
                    >
                      Remove Image
                    </button>
                  )}
                </div>
                {newPost.image && (
                  <div className="mt-3">
                    <img
                      src={newPost.image}
                      alt="Preview"
                      className="max-w-full h-32 object-cover rounded-xl"
                    />
                  </div>
                )}
              </div>

              <div className="flex gap-3">
                <Button
                  variant="primary"
                  onClick={handleCreatePost}
                  loading={loading}
                  disabled={!newPost.content.trim()}
                  icon={Send}
                >
                  Post
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => setShowCreatePost(false)}
                >
                  Cancel
                </Button>
              </div>
            </div>
          </Card>
        )}
      </motion.div>

      {/* Posts Feed */}
      <motion.div variants={itemVariants} className="space-y-6">
        {state.communityPosts.length === 0 ? (
          <Card>
            <div className="text-center py-12">
              <MessageCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">No posts yet</h3>
              <p className="text-gray-600 mb-6">
                Be the first to share your sustainability journey!
              </p>
              <Button
                variant="primary"
                onClick={() => setShowCreatePost(true)}
                icon={Plus}
              >
                Create First Post
              </Button>
            </div>
          </Card>
        ) : (
          state.communityPosts.map(post => (
            <motion.div key={post.id} variants={itemVariants}>
              <Card hover>
                <div className="space-y-4">
                  {/* Post Header */}
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center">
                      <span className="text-lg font-bold text-white">
                        {post.userName.charAt(0)}
                      </span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-gray-900">{post.userName}</h4>
                        {post.emoji && <span className="text-lg">{post.emoji}</span>}
                      </div>
                      <p className="text-sm text-gray-500">{formatTimeAgo(post.createdAt)}</p>
                    </div>
                  </div>

                  {/* Post Content */}
                  <div>
                    <p className="text-gray-700 leading-relaxed">{post.content}</p>
                    {post.image && (
                      <div className="mt-4">
                        <img
                          src={post.image}
                          alt="Post image"
                          className="max-w-full h-64 object-cover rounded-xl"
                        />
                      </div>
                    )}
                  </div>

                  {/* Post Actions */}
                  <div className="flex items-center gap-6 pt-4 border-t border-gray-100">
                    <button
                      onClick={() => actions.likePost(post.id)}
                      className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                        post.likedBy.includes(state.user?.id || '')
                          ? 'text-error-600'
                          : 'text-gray-500 hover:text-error-600'
                      }`}
                    >
                      <Heart 
                        size={16} 
                        className={post.likedBy.includes(state.user?.id || '') ? 'fill-current' : ''}
                      />
                      <span>{post.likes} {post.likes === 1 ? 'Like' : 'Likes'}</span>
                    </button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))
        )}
      </motion.div>
    </motion.div>
  );
}

export default Community;