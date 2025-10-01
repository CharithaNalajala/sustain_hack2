# Backend Integration Guide

This guide explains how to migrate from localStorage to a backend API.

## Overview

The application is designed with a clear separation between data storage and business logic. The current MVP uses `dataService` for localStorage operations, while `apiService` provides the skeleton for backend integration.

## Migration Steps

### 1. Set Up Environment Variables

Create a `.env` file in your project root:

```env
VITE_API_URL=https://your-backend-api.com/api
VITE_USE_API=true
```

### 2. Update Service Layer

Replace `dataService` imports with `apiService` in these files:

- `src/context/AppContext.tsx`
- Any components directly calling data services

```typescript
// Before
import { dataService } from '../services/dataService';

// After
import { apiService } from '../services/apiService';
```

### 3. Handle Async Operations

Update all data operations to handle promises:

```typescript
// Before (localStorage - synchronous)
const metrics = dataService.getAllMetrics();

// After (API - asynchronous)
const metrics = await apiService.getAllMetrics();
```

### 4. Update Context Actions

Modify actions in `AppContext.tsx` to handle async operations:

```typescript
const saveMetrics = async (metricsData) => {
  setLoading(true);
  try {
    const newMetrics = await apiService.saveMetrics(metricsData);
    dispatch({ type: 'ADD_METRICS', payload: newMetrics });
  } catch (error) {
    dispatch({ type: 'SET_ERROR', payload: error.message });
  } finally {
    setLoading(false);
  }
};
```

## Required Backend Endpoints

### Authentication
```
POST /auth/register
POST /auth/login  
POST /auth/logout
```

### User Management
```
GET /user/profile
PUT /user/profile
```

### Metrics
```
GET /metrics
GET /metrics/:month
POST /metrics
PUT /metrics/:id
DELETE /metrics/:id
```

### Challenges  
```
GET /challenges
GET /user/challenges
POST /user/challenges
PUT /user/challenges/:id
```

### Community
```
GET /community/posts?page=1&limit=20
POST /community/posts
POST /community/posts/:id/like
DELETE /community/posts/:id/like
```

### Leaderboard
```
GET /leaderboard
GET /leaderboard/neighborhood/:neighborhood
```

## Authentication Flow

The `apiService` includes token management:

```typescript
// Login stores token automatically
const { token, user } = await apiService.login(email, password);

// Token is included in subsequent requests
const metrics = await apiService.getAllMetrics();

// Logout clears token
await apiService.logout();
```

## Error Handling

The API service includes comprehensive error handling:

```typescript
try {
  const data = await apiService.getAllMetrics();
} catch (error) {
  if (error.status === 401) {
    // Redirect to login
  } else if (error.status === 500) {
    // Show server error message
  }
}
```

## Data Migration

To migrate existing localStorage data to the backend:

```typescript
// Export existing data
const localData = dataService.exportData();

// Import to backend (implement this endpoint)
await apiService.importData(localData);

// Clear localStorage after successful migration
dataService.clearAllData();
```

## Testing with Backend

Update your tests to mock API calls:

```typescript
// Mock API service for tests
jest.mock('../services/apiService', () => ({
  apiService: {
    getAllMetrics: jest.fn().mockResolvedValue(mockMetrics),
    saveMetrics: jest.fn().mockResolvedValue(mockNewMetrics),
  }
}));
```

## Starter Backend

A minimal Express.js backend is available in `/backend-starter/`. See the README in that directory for setup instructions.