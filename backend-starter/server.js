const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// Security middleware
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use('/api/', limiter);

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Auth routes
app.post('/api/auth/register', (req, res) => {
  // Implement user registration
  res.json({ message: 'Register endpoint - implement me!' });
});

app.post('/api/auth/login', (req, res) => {
  // Implement user login
  res.json({ message: 'Login endpoint - implement me!' });
});

app.post('/api/auth/logout', (req, res) => {
  // Implement user logout
  res.json({ message: 'Logout endpoint - implement me!' });
});

// User routes
app.get('/api/user/profile', (req, res) => {
  // Implement get user profile
  res.json({ message: 'Get profile endpoint - implement me!' });
});

app.put('/api/user/profile', (req, res) => {
  // Implement update user profile
  res.json({ message: 'Update profile endpoint - implement me!' });
});

// Metrics routes
app.get('/api/metrics', (req, res) => {
  // Implement get all metrics
  res.json({ message: 'Get metrics endpoint - implement me!' });
});

app.post('/api/metrics', (req, res) => {
  // Implement save metrics
  res.json({ message: 'Save metrics endpoint - implement me!' });
});

app.get('/api/metrics/:month', (req, res) => {
  // Implement get metrics by month
  res.json({ message: `Get metrics for ${req.params.month} - implement me!` });
});

// Community routes
app.get('/api/community/posts', (req, res) => {
  // Implement get community posts
  res.json({ message: 'Get posts endpoint - implement me!' });
});

app.post('/api/community/posts', (req, res) => {
  // Implement create community post
  res.json({ message: 'Create post endpoint - implement me!' });
});

app.post('/api/community/posts/:id/like', (req, res) => {
  // Implement like post
  res.json({ message: `Like post ${req.params.id} - implement me!` });
});

// Challenges routes
app.get('/api/challenges', (req, res) => {
  // Implement get challenges
  res.json({ message: 'Get challenges endpoint - implement me!' });
});

app.get('/api/user/challenges', (req, res) => {
  // Implement get user challenges
  res.json({ message: 'Get user challenges endpoint - implement me!' });
});

app.post('/api/user/challenges', (req, res) => {
  // Implement join challenge
  res.json({ message: 'Join challenge endpoint - implement me!' });
});

// Leaderboard routes
app.get('/api/leaderboard', (req, res) => {
  // Implement get leaderboard
  res.json({ message: 'Get leaderboard endpoint - implement me!' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📱 Frontend should connect to: http://localhost:${PORT}/api`);
});