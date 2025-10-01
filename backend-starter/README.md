# Sustainability Tracker Backend

A minimal Node.js/Express backend starter for the Community Sustainability Tracker.

## Quick Start

```bash
# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Start development server
npm run dev
```

## Environment Variables

Create a `.env` file:

```env
PORT=3001
JWT_SECRET=your-super-secret-jwt-key
FRONTEND_URL=http://localhost:5173
DATABASE_URL=./sustainability.db
```

## API Endpoints

### Health Check
```
GET /api/health
```

### Authentication
```
POST /api/auth/register
POST /api/auth/login
POST /api/auth/logout
```

### User Management
```
GET /api/user/profile
PUT /api/user/profile
```

### Metrics
```
GET /api/metrics
POST /api/metrics
GET /api/metrics/:month
```

### Community
```
GET /api/community/posts
POST /api/community/posts
POST /api/community/posts/:id/like
```

### Challenges
```
GET /api/challenges
GET /api/user/challenges
POST /api/user/challenges
```

### Leaderboard
```
GET /api/leaderboard
```

## Implementation Notes

This is a starter template with endpoint stubs. You'll need to implement:

1. **Database Integration**: Add SQLite, PostgreSQL, or MongoDB
2. **Authentication**: Implement JWT token handling
3. **Data Validation**: Add request validation middleware
4. **Business Logic**: Implement the actual endpoint functionality
5. **Testing**: Add comprehensive API tests

## Recommended Next Steps

1. Choose a database (SQLite for development, PostgreSQL for production)
2. Implement user authentication with JWT
3. Add data validation with express-validator
4. Implement the core business logic
5. Add comprehensive error handling
6. Set up database migrations
7. Add API documentation (Swagger/OpenAPI)
8. Implement rate limiting and security measures