/**
 * Home Page Component
 * 
 * Landing page for Reader Web application with authentication
 */

'use client';

import { useAuth } from '@/lib/useAuth';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function HomePage() {
  const { isAuthenticated, isLoading, account, signIn } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated && !isLoading) {
      router.push('/dashboard');
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-400 via-teal-400 to-cyan-400">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-white mx-auto mb-4"></div>
          <p className="text-white text-xl font-semibold">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen guardian-gradient">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          {/* Hero Section */}
          <div className="mb-12">
            <div className="flex justify-center mb-8">
              <img 
                src="/themes/guardian-medkit/guardian-shield-full.svg" 
                alt="Guardian MedKit" 
                className="h-32 w-auto"
              />
            </div>
            <h1 className="text-6xl font-bold text-white mb-6">
              Guardian Reader Web
            </h1>
            <p className="text-2xl text-white/90 mb-8">
              Your digital reading companion, protected by Guardian MedKit
            </p>
          </div>

          {/* Auth Card */}
          <div className="guardian-card bg-white/95 backdrop-blur-lg p-12 max-w-md mx-auto">
            <div className="mb-8">
              <div className="w-24 h-24 guardian-icon-container rounded-2xl mx-auto mb-6">
                <img 
                  src="/themes/guardian-medkit/guardian-shield-mark.svg" 
                  alt="Guardian Shield" 
                  className="w-12 h-12"
                />
              </div>
              
              {isAuthenticated && account ? (
                <>
                  <h2 className="text-3xl font-bold text-gray-800 mb-2">
                    Welcome back!
                  </h2>
                  <p className="text-gray-600 mb-4">
                    {account.name || account.username}
                  </p>
                  <button
                    onClick={() => router.push('/dashboard')}
                    className="w-full guardian-btn-primary text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200"
                  >
                    Go to Dashboard
                  </button>
                </>
              ) : (
                <>
                  <h2 className="text-3xl font-bold text-gray-800 mb-2">
                    Get Started
                  </h2>
                  <p className="text-gray-600 mb-6">
                    Sign in to access your reading library
                  </p>
                  <button
                    onClick={signIn}
                    className="w-full guardian-btn-primary text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200"
                  >
                    Sign In with Microsoft
                  </button>
                </>
              )}
            </div>

            <div className="pt-6 border-t border-gray-200">
              <p className="text-sm text-gray-500">
                Secured by Azure Entra External ID
              </p>
            </div>
          </div>

          {/* Features */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="guardian-card bg-white/80 backdrop-blur-sm p-6">
              <div className="text-4xl mb-4">🔒</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Guardian Secure</h3>
              <p className="text-gray-600">Enterprise-grade security with Azure AD B2C</p>
            </div>
            <div className="guardian-card bg-white/80 backdrop-blur-sm p-6">
              <div className="text-4xl mb-4">📚</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Your Library</h3>
              <p className="text-gray-600">Access your books anywhere, anytime</p>
            </div>
            <div className="guardian-card bg-white/80 backdrop-blur-sm p-6">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Lightning Fast</h3>
              <p className="text-gray-600">Powered by Vercel edge infrastructure</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
