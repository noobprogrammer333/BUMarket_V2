import { useState, useEffect } from 'react';
import { LoginPage } from './components/LoginPage';
import { Dashboard } from './components/Dashboard';
import { SignUpPageBuyer } from './components/SignUpPageBuyer';
import { SignUpPageSeller } from './components/SignUpPageSeller';
import { SellerDashboard } from './components/SellerDashboard';
import { supabase } from '../lib/supabase';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userType, setUserType] = useState<'buyer' | 'seller' | null>(null);
  const [userName, setUserName] = useState('');
  const [currentView, setCurrentView] = useState<'login' | 'signupBuyer' | 'signupSeller'>('login');
  const [isCheckingSession, setIsCheckingSession] = useState(true);

  // ── On mount: restore existing Supabase session ──────────────────────────
  useEffect(() => {
    const checkSession = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();

        if (session?.user) {
          const role = session.user.user_metadata?.role as 'buyer' | 'seller' | undefined;
          const fullName = session.user.user_metadata?.fullName || session.user.email || 'User';

          if (role) {
            setUserType(role);
            setUserName(fullName);
            setIsLoggedIn(true);
          }
        }
      } catch (err) {
        console.error('Session check error:', err);
      } finally {
        setIsCheckingSession(false);
      }
    };

    checkSession();

    // Listen for auth state changes (sign in / sign out from other tabs, etc.)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        const role = session.user.user_metadata?.role as 'buyer' | 'seller' | undefined;
        const fullName = session.user.user_metadata?.fullName || session.user.email || 'User';
        if (role) {
          setUserType(role);
          setUserName(fullName);
          setIsLoggedIn(true);
        }
      } else {
        // Signed out
        setIsLoggedIn(false);
        setUserType(null);
        setUserName('');
        setCurrentView('login');
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  // ── Loading spinner while checking session ───────────────────────────────
  if (isCheckingSession) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600 flex items-center justify-center">
        <div className="text-center text-white space-y-4">
          <div className="w-10 h-10 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-lg font-medium">Loading BUMarket…</p>
        </div>
      </div>
    );
  }

  const handleLogin = (type: 'buyer' | 'seller', name: string) => {
    setUserType(type);
    setUserName(name);
    setIsLoggedIn(true);
  };

  const handleSignUp = (type: 'buyer' | 'seller', name: string) => {
    setUserType(type);
    setUserName(name);
    setIsLoggedIn(true);
  };

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
    } catch (err) {
      console.error('Logout error:', err);
    }
    setIsLoggedIn(false);
    setUserType(null);
    setUserName('');
    setCurrentView('login');
  };

  const handleGoToSignUp = (type: 'buyer' | 'seller') => {
    setCurrentView(type === 'buyer' ? 'signupBuyer' : 'signupSeller');
  };

  const handleBackToLogin = () => {
    setCurrentView('login');
  };

  // ── Unauthenticated views ────────────────────────────────────────────────
  if (!isLoggedIn) {
    if (currentView === 'signupBuyer') {
      return (
        <SignUpPageBuyer
          onSignUp={(name) => handleSignUp('buyer', name)}
          onBackToLogin={handleBackToLogin}
        />
      );
    }

    if (currentView === 'signupSeller') {
      return (
        <SignUpPageSeller
          onSignUp={(name) => handleSignUp('seller', name)}
          onBackToLogin={handleBackToLogin}
        />
      );
    }

    return <LoginPage onLogin={handleLogin} onGoToSignUp={handleGoToSignUp} />;
  }

  // ── Authenticated views (role-gated) ─────────────────────────────────────
  if (userType === 'seller') {
    return <SellerDashboard userName={userName} onLogout={handleLogout} />;
  }

  return <Dashboard userName={userName} userType={userType!} onLogout={handleLogout} />;
}
