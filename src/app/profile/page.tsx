/**
 * Profile Page Component
 * 
 * User profile page with account information and settings
 */

'use client';

import { useAuth } from '@/lib/useAuth';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function ProfilePage() {
  const { isAuthenticated, isLoading, account, signOut, editProfile } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated && !isLoading) {
      router.push('/');
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading || !isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center guardian-gradient">
        <div className="text-center">
          <div className="guardian-spinner h-16 w-16 mx-auto mb-4"></div>
          <p className="text-white text-xl font-semibold">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Header */}
      <nav className="guardian-nav">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <img 
                src="/themes/guardian-medkit/guardian-shield-mark.svg" 
                alt="Guardian" 
                className="w-10 h-10"
              />
              <span className="text-xl font-bold text-gray-800">Guardian Reader</span>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => router.push('/dashboard')}
                className="guardian-nav-link font-medium"
              >
                Dashboard
              </button>
              <button
                onClick={signOut}
                className="guardian-btn-primary px-4 py-2 rounded-lg font-medium text-white"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Profile Header */}
        <div className="guardian-card bg-white p-8 mb-6">
          <div className="flex items-center space-x-6">
            <div className="w-24 h-24 guardian-gradient rounded-full flex items-center justify-center text-white text-4xl font-bold">
              {account?.name?.charAt(0) || 'U'}
            </div>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                {account?.name || 'User Profile'}
              </h1>
              <p className="text-gray-600">{account?.username}</p>
            </div>
            <button
              onClick={editProfile}
              className="guardian-btn-primary px-6 py-3 rounded-lg font-medium text-white"
            >
              Edit Profile
            </button>
          </div>
        </div>

        {/* Account Information */}
        <div className="guardian-card bg-white p-8 mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Account Information</h2>
          
          <div className="space-y-4">
            {/* Name */}
            <div className="border-b border-gray-200 pb-4">
              <label className="text-sm font-medium text-gray-500 uppercase tracking-wide">Full Name</label>
              <p className="text-lg text-gray-800 mt-1">{account?.name || 'Not available'}</p>
            </div>

            {/* Email/Username */}
            <div className="border-b border-gray-200 pb-4">
              <label className="text-sm font-medium text-gray-500 uppercase tracking-wide">Email</label>
              <p className="text-lg text-gray-800 mt-1">{account?.username || 'Not available'}</p>
            </div>

            {/* Account ID */}
            <div className="border-b border-gray-200 pb-4">
              <label className="text-sm font-medium text-gray-500 uppercase tracking-wide">Account ID</label>
              <p className="text-sm text-gray-600 mt-1 font-mono break-all">
                {account?.localAccountId || account?.homeAccountId || 'Not available'}
              </p>
            </div>

            {/* Environment */}
            <div className="border-b border-gray-200 pb-4">
              <label className="text-sm font-medium text-gray-500 uppercase tracking-wide">Environment</label>
              <p className="text-lg text-gray-800 mt-1">{account?.environment || 'Not available'}</p>
            </div>

            {/* Tenant ID */}
            <div className="pb-4">
              <label className="text-sm font-medium text-gray-500 uppercase tracking-wide">Tenant ID</label>
              <p className="text-sm text-gray-600 mt-1 font-mono break-all">
                {account?.tenantId || 'Not available'}
              </p>
            </div>
          </div>
        </div>

        {/* Security Settings */}
        <div className="guardian-card bg-white p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Security & Privacy</h2>
          
          <div className="space-y-4">
            {/* Authentication Provider */}
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 guardian-icon-container rounded-lg">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium text-gray-800">Microsoft Entra ID</p>
                  <p className="text-sm text-gray-500">Authentication provider</p>
                </div>
              </div>
              <span className="guardian-badge">
                Active
              </span>
            </div>

            {/* Session Info */}
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-cyan-200 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium text-gray-800">Session Storage</p>
                  <p className="text-sm text-gray-500">Secure session management</p>
                </div>
              </div>
              <span className="guardian-badge">
                Enabled
              </span>
            </div>

            {/* Privacy Notice */}
            <div className="mt-6 guardian-alert-info">
              <div className="flex items-start space-x-3">
                <svg className="w-6 h-6 text-pink-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <p className="text-sm font-medium text-gray-900">Your privacy matters</p>
                  <p className="text-sm text-gray-700 mt-1">
                    Your account information is secured by Microsoft Entra External ID (Azure AD B2C). 
                    We use industry-standard encryption and follow best practices to protect your data.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
