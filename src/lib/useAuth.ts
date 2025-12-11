/**
 * Authentication Hooks
 * 
 * Custom React hooks for authentication operations
 * using MSAL (Microsoft Authentication Library)
 */

import { useCallback } from 'react';
import { useMsal } from '@azure/msal-react';
import { InteractionStatus } from '@azure/msal-browser';
import { loginRequest, b2cPolicies } from './authConfig';

export function useAuth() {
  const { instance, accounts, inProgress } = useMsal();

  const isAuthenticated = accounts.length > 0;
  const isLoading = inProgress !== InteractionStatus.None;
  const account = accounts[0];

  const signIn = useCallback(async () => {
    try {
      await instance.loginRedirect(loginRequest);
    } catch (error) {
      console.error('Sign in error:', error);
      throw error;
    }
  }, [instance]);

  const signInPopup = useCallback(async () => {
    try {
      const response = await instance.loginPopup(loginRequest);
      return response;
    } catch (error) {
      console.error('Sign in popup error:', error);
      throw error;
    }
  }, [instance]);

  const signOut = useCallback(async () => {
    try {
      await instance.logoutRedirect({
        account: account,
      });
    } catch (error) {
      console.error('Sign out error:', error);
      throw error;
    }
  }, [instance, account]);

  const resetPassword = useCallback(async () => {
    try {
      await instance.loginRedirect({
        authority: b2cPolicies.authorities.forgotPassword.authority,
        scopes: [],
      });
    } catch (error) {
      console.error('Password reset error:', error);
      throw error;
    }
  }, [instance]);

  const editProfile = useCallback(async () => {
    try {
      await instance.loginRedirect({
        authority: b2cPolicies.authorities.editProfile.authority,
        scopes: [],
      });
    } catch (error) {
      console.error('Edit profile error:', error);
      throw error;
    }
  }, [instance]);

  const getAccessToken = useCallback(async (scopes: string[]) => {
    try {
      const request = {
        scopes: scopes,
        account: account,
      };

      const response = await instance.acquireTokenSilent(request);
      return response.accessToken;
    } catch (error) {
      console.error('Token acquisition error:', error);
      // If silent token acquisition fails, try interactive
      try {
        const response = await instance.acquireTokenPopup(request);
        return response.accessToken;
      } catch (interactiveError) {
        console.error('Interactive token acquisition error:', interactiveError);
        throw interactiveError;
      }
    }
  }, [instance, account]);

  return {
    isAuthenticated,
    isLoading,
    account,
    signIn,
    signInPopup,
    signOut,
    resetPassword,
    editProfile,
    getAccessToken,
  };
}
