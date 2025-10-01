import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/layout/Layout';
import { LoadingSpinner } from './components/common/LoadingSpinner';
import { Dashboard } from './pages/Dashboard';
import Signup from './pages/Signup';
import Login from './pages/Login';
import Savings from "./pages/Savings";

// Lazy load pages for code splitting
const Challenges = React.lazy(() => import('./pages/Challenges'));
const Tips = React.lazy(() => import('./pages/Tips'));
const Report = React.lazy(() => import('./pages/Report'));
const Leaderboard = React.lazy(() => import('./pages/Leaderboard'));
const Community = React.lazy(() => import('./pages/Community'));
const Reports = React.lazy(() => import('./pages/Reports'));
const Settings = React.lazy(() => import('./pages/Settings'));

function App() {
  return (
    <AppProvider>
      <Router>
        <Layout>
          <Suspense 
            fallback={
              <div className="flex items-center justify-center min-h-[400px]">
                <LoadingSpinner size="lg" />
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/challenges" element={<Challenges />} />
              <Route path="/tips" element={<Tips />} />
              <Route path="/report" element={<Report />} />
              <Route path="/leaderboard" element={<Leaderboard />} />
              <Route path="/community" element={<Community />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/login" element={<Login/>} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/savings" element={<Savings />} />
            </Routes>
          </Suspense>
        </Layout>
      </Router>
    </AppProvider>
  );
}

export default App;