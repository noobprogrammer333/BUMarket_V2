import { useState } from 'react';
import { supabase } from '../../lib/supabase';

interface LoginPageProps {
  onLogin: (type: 'buyer' | 'seller', name: string) => void;
  onGoToSignUp: (type: 'buyer' | 'seller') => void;
}

export function LoginPage({ onLogin, onGoToSignUp }: LoginPageProps) {
  const [activeTab, setActiveTab] = useState<'buyer' | 'seller'>('buyer');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please enter your email and password.');
      return;
    }

    setIsLoading(true);

    try {
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) {
        if (authError.message.toLowerCase().includes('invalid login credentials')) {
          setError('Incorrect email or password. Please try again.');
        } else {
          setError(authError.message);
        }
        setIsLoading(false);
        return;
      }

      const user = data.user;
      const userRole = user?.user_metadata?.role as 'buyer' | 'seller' | undefined;
      const fullName = user?.user_metadata?.fullName || email;

      // Enforce role: buyer tab can only log in buyer accounts, and vice versa
      if (userRole && userRole !== activeTab) {
        setError(
          `This account is registered as a ${userRole === 'buyer' ? 'Student Buyer' : 'Student Seller'}. Please switch to the correct tab.`
        );
        await supabase.auth.signOut();
        setIsLoading(false);
        return;
      }

      // Success
      onLogin(userRole ?? activeTab, fullName);
    } catch (err) {
      console.error('Login error:', err);
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Login Form Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          {/* Logo and Title */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-3">
              <h1>
                <span className="font-bold text-black text-[36px] not-italic font-[Archivo_Black]">BU</span>
                <span className="font-bold text-blue-600 text-[36px] font-[Archivo_Black]">M</span>
                <span className="text-blue-600 text-[24px] font-[Archivo]">arket</span>
              </h1>
            </div>
            <p className="text-gray-600">A Marketplace for Student Entrepreneurs</p>
          </div>
          
          {/* Tab Selection */}
          <div className="flex gap-0 mb-6">
            <button
              onClick={() => { setActiveTab('buyer'); setError(''); }}
              className={`flex-1 py-2.5 px-4 transition-all border-b-2 ${
                activeTab === 'buyer'
                  ? 'bg-blue-500 text-white rounded-l-full border-blue-500'
                  : 'bg-gray-100 text-gray-700 border-transparent'
              }`}
            >
              Student Buyer
            </button>
            <button
              onClick={() => { setActiveTab('seller'); setError(''); }}
              className={`flex-1 py-2.5 px-4 transition-all border-b-2 ${
                activeTab === 'seller'
                  ? 'bg-blue-500 text-white rounded-r-full border-blue-500'
                  : 'bg-gray-100 text-gray-700 border-transparent'
              }`}
            >
              Student Seller
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-md">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="email" className="block text-sm text-gray-700 mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                placeholder="your.name@university.edu"
                required
                disabled={isLoading}
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm text-gray-700 mb-2">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                placeholder="••••••••"
                required
                disabled={isLoading}
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-500 text-white py-3 rounded-md hover:bg-blue-600 transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Logging in...
                </>
              ) : (
                'Secure Login'
              )}
            </button>
          </form>

          <div className="mt-4 text-center">
            <button className="text-sm text-gray-500 hover:text-blue-500 transition-colors">
              Forgot password?
            </button>
          </div>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Don&apos;t have an account?{' '}
              <button className="text-blue-600 hover:underline" onClick={() => onGoToSignUp(activeTab)}>
                Sign up here
              </button>
            </p>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-xs text-gray-500 text-center">
              {activeTab === 'seller' 
                ? 'Sellers must verify their student status before listing products'
                : 'All sellers on BUMarket are verified student entrepreneurs'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
