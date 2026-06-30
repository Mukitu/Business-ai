import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';
import { useTheme } from './hooks/useTheme';

// Views
import LandingPage from './views/LandingPage';
import LoginPage from './views/LoginPage';
import RegisterPage from './views/RegisterPage';
import ForgotPasswordPage from './views/ForgotPasswordPage';
import ResetPasswordPage from './views/ResetPasswordPage';
import VerificationPage from './views/VerificationPage';
import DashboardPage from './views/DashboardPage';
import NotFoundPage from './views/NotFoundPage';
import SubscribePage from './views/SubscribePage';
import AIHubPage from './views/AIHubPage';
import AIAgentPage from './views/AIAgentPage';

// Protected Route Wrapper
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-xs font-semibold tracking-wide font-mono uppercase text-slate-400">Loading OS Instance...</p>
        </div>
      </div>
    );
  }

  // Redirect to login if user session is absent
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

export default function App() {
  const { initialize } = useAuth();
  const { initTheme } = useTheme();

  useEffect(() => {
    // Bootstrap Core Services
    initTheme();
    initialize();
  }, [initialize, initTheme]);

  return (
    <BrowserRouter>
      <Routes>
        {/* Public Marketing Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
        <Route path="/verify" element={<VerificationPage />} />

        {/* Protected Operational Dashboards */}
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/subscribe" 
          element={
            <ProtectedRoute>
              <SubscribePage />
            </ProtectedRoute>
          } 
        />

        <Route 
          path="/ai" 
          element={
            <ProtectedRoute>
              <AIHubPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/ai/:agentId" 
          element={
            <ProtectedRoute>
              <AIAgentPage />
            </ProtectedRoute>
          } 
        />
        {/* 404 Fallback page */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
