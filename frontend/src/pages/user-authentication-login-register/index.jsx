import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import AuthTabs from './components/AuthTabs';
import AuthHeader from './components/AuthHeader';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import SocialLogin from './components/SocialLogin';
import { useAuth } from '../../contexts/AuthContext';

const UserAuthenticationLoginRegister = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, loading } = useAuth();
  const [activeTab, setActiveTab] = useState('login');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Redirect if user is already authenticated
  useEffect(() => {
    if (!loading && user) {
      const redirectTo = location?.state?.from || '/student-dashboard';
      navigate(redirectTo, { replace: true });
    }
  }, [user, loading, navigate, location]);

  const handleAuthSuccess = () => {
    const redirectTo = location?.state?.from || '/student-dashboard';
    navigate(redirectTo, { replace: true });
  };

  const handleAuthError = (errorMessage) => {
    setError(errorMessage);
    setIsLoading(false);
  };

  // Show loading state during auth check
  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="flex flex-col lg:flex-row">
        {/* Left Panel - Auth Header & Visual */}
        <div className="lg:w-1/2 bg-primary text-primary-foreground p-8 flex flex-col justify-center">
          <AuthHeader />
        </div>

        {/* Right Panel - Auth Forms */}
        <div className="lg:w-1/2 p-8 flex flex-col justify-center">
          <div className="max-w-md mx-auto w-full">
            {/* Error Display */}
            {error && (
              <div className="mb-6 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                <p className="text-destructive text-sm">{error}</p>
                <button 
                  onClick={() => setError(null)}
                  className="text-xs text-destructive/70 hover:text-destructive mt-1"
                >
                  Dismiss
                </button>
              </div>
            )}

            {/* Auth Tabs */}
            <AuthTabs activeTab={activeTab} onTabChange={setActiveTab} />

            {/* Auth Forms */}
            <div className="mt-6">
              {activeTab === 'login' ? (
                <LoginForm
                  onSuccess={handleAuthSuccess}
                  onError={handleAuthError}
                  isLoading={isLoading}
                  setIsLoading={setIsLoading}
                />
              ) : (
                <RegisterForm
                  onSuccess={handleAuthSuccess}
                  onError={handleAuthError}
                  isLoading={isLoading}
                  setIsLoading={setIsLoading}
                />
              )}
            </div>

            {/* Social Login */}
            <div className="mt-6">
              <SocialLogin 
                onSuccess={handleAuthSuccess}
                onError={handleAuthError}
              />
            </div>

            {/* Back to Home */}
            <div className="mt-6 text-center">
              <button
                onClick={() => navigate('/student-dashboard')}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Back to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserAuthenticationLoginRegister;