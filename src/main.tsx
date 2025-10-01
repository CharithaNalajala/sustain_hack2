import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { AuthProvider } from './context/AuthContext.tsx'; // ✅ import AuthProvider

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>   {/* ✅ Wrap App inside AuthProvider */}
      <App />
    </AuthProvider>
  </StrictMode>
);
