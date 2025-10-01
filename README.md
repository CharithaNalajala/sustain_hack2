# Community Sustainability Tracker

A production-quality web application for tracking sustainability metrics, participating in challenges, and building community around environmental impact.

![Community Sustainability Tracker](./docs/screenshot.png)

## 🌱 Features

### Core Functionality
- **Metrics Tracking**: Monitor energy (kWh), water (L), and waste (kg) consumption
- **Challenge System**: Accept and complete sustainability challenges to earn points
- **Personalized Tips**: ML-powered recommendations based on your usage patterns
- **Community Feed**: Share progress, tips, and connect with other users
- **Monthly Reports**: Generate and download PDF reports of your sustainability journey
- **Leaderboard**: Compare your progress with community members
- **Data Management**: Export/import your data with privacy controls

### Technical Features
- **Responsive Design**: Optimized for mobile (360px+) and desktop (up to 1440px)
- **Accessibility**: WCAG 2.1 AA compliant with keyboard navigation and screen reader support
- **Performance**: Code-splitting, lazy loading, sub-3s load times on 4G
- **Offline Ready**: LocalStorage-based MVP with backend-ready architecture
- **Progressive Enhancement**: Works without JavaScript for core functionality

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/sustainability-tracker.git
cd sustainability-tracker

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:5173` to view the application.

### Building for Production

```bash
# Create production build
npm run build

# Preview production build locally
npm run preview
```

## 🧪 Testing

```bash
# Run unit tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage

# Run UI tests
npm run test:ui
```

## 📦 Deployment

### Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Set up environment variables (if using backend)
3. Deploy automatically on push to main branch

### Manual Deployment

```bash
# Build the application
npm run build

# Deploy the dist/ folder to your hosting provider
```

### GitHub Actions CI/CD

The repository includes a GitHub Actions workflow (`.github/workflows/ci-cd.yml`) that:
- Runs tests on every PR and push
- Deploys to Vercel on main branch updates
- Requires these secrets in your GitHub repository:
  - `VERCEL_TOKEN`
  - `VERCEL_ORG_ID` 
  - `VERCEL_PROJECT_ID`

## 🏗️ Architecture

### Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── common/          # Button, Card, ProgressBar, etc.
│   └── layout/          # Navbar, Layout
├── context/             # React Context for state management
├── pages/               # Route components
├── services/            # Data layer and API services
├── types/               # TypeScript type definitions
└── test/                # Test utilities and setup
```

### State Management

The app uses React Context for global state management:

```typescript
// Access app state and actions
const { state, actions } = useApp();

// Available actions
actions.saveMetrics(metricsData);
actions.joinChallenge(challengeId);
actions.createPost(content, emoji, image);
actions.likePost(postId);
```

### Data Layer

The application includes two service layers:

**LocalStorage (Current MVP)**
```typescript
import { dataService } from './services/dataService';

// Save user metrics
dataService.saveMetrics(metricsData);

// Get all metrics
const metrics = dataService.getAllMetrics();
```

**Backend API (Ready for integration)**
```typescript
import { apiService } from './services/apiService';

// Switch to API calls when backend is ready
const metrics = await apiService.getAllMetrics();
await apiService.saveMetrics(metricsData);
```

## 🔗 Backend Integration

### Migrating from LocalStorage to Backend

1. **Update Environment Variables**
   ```env
   REACT_APP_API_URL=https://your-api.com/api
   REACT_APP_USE_API=true
   ```

2. **Update Service Calls**
   Replace `dataService` imports with `apiService`:
   ```typescript
   // Before
   import { dataService } from './services/dataService';
   
   // After  
   import { apiService } from './services/apiService';
   ```

3. **Update Context Actions**
   Modify actions in `src/context/AppContext.tsx` to use async API calls.

### Required Backend Endpoints

The `apiService` expects these endpoints:

```typescript
// Authentication
POST /auth/login
POST /auth/register
POST /auth/logout

// User Profile
GET /user/profile
PUT /user/profile

// Metrics
GET /metrics
GET /metrics/:month
POST /metrics
PUT /metrics/:id

// Challenges
GET /challenges
GET /user/challenges
POST /user/challenges
PUT /user/challenges/:id

// Community
GET /community/posts
POST /community/posts
POST /community/posts/:id/like

// Reports
GET /reports/monthly/:month
```

### Starter Backend (Optional)

A minimal Node.js/Express backend starter is available in `/backend-starter/`:

```bash
cd backend-starter
npm install
npm run dev
```

## 🎨 Design System

### Colors
```css
--primary: #16a34a      /* Green */
--secondary: #0d9488    /* Teal */  
--accent: #f97316       /* Orange */
--success: #10b981      /* Success green */
--warning: #f59e0b      /* Warning amber */
--error: #ef4444        /* Error red */
```

### Typography
- **Font Stack**: system-ui, -apple-system, sans-serif
- **Scales**: text-xl (20px), text-lg (18px), text-base (16px)
- **Weights**: font-bold (700), font-semibold (600), font-medium (500)

### Components
- **Buttons**: 2xl border radius, subtle shadows, clear focus states
- **Cards**: Soft elevation, consistent padding, hover animations
- **Forms**: Rounded inputs, proper focus rings, validation states

## ♿ Accessibility

### WCAG 2.1 AA Compliance
- ✅ Keyboard navigation support
- ✅ Screen reader compatibility  
- ✅ Color contrast ratios (4.5:1 minimum)
- ✅ Focus indicators on all interactive elements
- ✅ Semantic HTML structure
- ✅ Alternative text for images
- ✅ ARIA labels and descriptions

### Testing Accessibility

```bash
# Install accessibility testing tools
npm install --save-dev @axe-core/react

# Run accessibility tests
npm run test:a11y
```

## 📱 Browser Support

- **Modern Browsers**: Chrome 88+, Firefox 78+, Safari 14+, Edge 88+
- **Mobile**: iOS Safari 14+, Android Chrome 88+
- **Progressive Enhancement**: Basic functionality works without JavaScript

## 🧪 Machine Learning

### Current Implementation
The app includes a rule-based ML heuristic for personalized tips:

```typescript
import { mlService } from './services/mlService';

// Generate personalized tips based on user metrics
const tips = mlService.generatePersonalizedTips(userMetrics, avgMetrics);

// Calculate sustainability score
const score = mlService.calculateSustainabilityScore(metrics, targets);
```

### Upgrading to TensorFlow.js

To integrate advanced ML models:

1. **Install TensorFlow.js**
   ```bash
   npm install @tensorflow/tfjs
   ```

2. **Replace Rule Engine**
   ```typescript
   // Load pre-trained model
   await mlService.loadTensorFlowModel('/models/sustainability-model.json');
   
   // Generate predictions
   const predictions = await mlService.predict(userMetrics);
   ```

## 🔧 Configuration

### Environment Variables
```env
# API Configuration (optional)
REACT_APP_API_URL=http://localhost:3001/api
REACT_APP_USE_API=false

# Feature Flags
REACT_APP_ENABLE_ANALYTICS=false
REACT_APP_ENABLE_NOTIFICATIONS=true

# Build Configuration
REACT_APP_VERSION=1.0.0
```

### Tailwind Configuration
Customize the design system in `tailwind.config.js`:

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          500: '#16a34a', // Customize primary color
        }
      }
    }
  }
}
```

## 📊 Performance Optimization

### Bundle Optimization
- **Code Splitting**: Route-based lazy loading
- **Tree Shaking**: Unused code elimination
- **Asset Optimization**: Image compression and lazy loading

### Performance Monitoring

```bash
# Analyze bundle size
npm run build
npm run analyze

# Run Lighthouse audit
npm run audit
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`  
5. Open a Pull Request

### Development Guidelines
- Follow TypeScript best practices
- Write tests for new components
- Maintain accessibility standards
- Update documentation for new features

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙋‍♀️ Support

- **Documentation**: Check this README and inline code comments
- **Issues**: Report bugs on GitHub Issues
- **Discussions**: Join GitHub Discussions for questions

## 🗓️ Roadmap

### v1.1.0
- [ ] Real-time notifications
- [ ] Advanced data visualization
- [ ] Social features (friends, groups)
- [ ] Mobile app (React Native)

### v1.2.0  
- [ ] IoT device integration
- [ ] Advanced ML recommendations
- [ ] Gamification features
- [ ] Multi-language support

---

Built with ❤️ and ♻️ for a sustainable future.