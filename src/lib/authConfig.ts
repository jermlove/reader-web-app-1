/**
 * Azure Entra External ID (B2C) Configuration
 * 
 * This configuration file sets up Microsoft Authentication Library (MSAL)
 * for Azure AD B2C authentication in the Reader Web application.
 */

import { Configuration, LogLevel } from '@azure/msal-browser';

// MSAL configuration for Azure AD B2C
export const msalConfig: Configuration = {
  auth: {
    clientId: process.env.NEXT_PUBLIC_AZURE_AD_CLIENT_ID || '',
    authority: process.env.NEXT_PUBLIC_AZURE_AD_AUTHORITY || '',
    knownAuthorities: [
      process.env.NEXT_PUBLIC_AZURE_AD_KNOWN_AUTHORITY || ''
    ],
    redirectUri: process.env.NEXT_PUBLIC_AZURE_AD_REDIRECT_URI || '/',
    postLogoutRedirectUri: '/',
  },
  cache: {
    cacheLocation: 'sessionStorage', // Use sessionStorage for better security
    storeAuthStateInCookie: false, // Set to true for IE11 or Edge support
  },
  system: {
    loggerOptions: {
      loggerCallback: (level, message, containsPii) => {
        if (containsPii) {
          return;
        }
        switch (level) {
          case LogLevel.Error:
            console.error(message);
            return;
          case LogLevel.Info:
            console.info(message);
            return;
          case LogLevel.Verbose:
            console.debug(message);
            return;
          case LogLevel.Warning:
            console.warn(message);
            return;
          default:
            return;
        }
      },
    },
  },
};

// Scopes for ID token and access token requests
export const loginRequest = {
  scopes: ['openid', 'profile', 'email'],
};

// Add specific API scopes if needed
export const apiRequest = {
  scopes: [
    // Add your API scopes here, e.g.:
    // `https://${process.env.NEXT_PUBLIC_AZURE_AD_DOMAIN}/api/read`,
  ],
};

// B2C policy names (User Flows)
export const b2cPolicies = {
  names: {
    signUpSignIn: process.env.NEXT_PUBLIC_B2C_SIGNUP_SIGNIN_POLICY || 'B2C_1_susi',
    forgotPassword: process.env.NEXT_PUBLIC_B2C_FORGOT_PASSWORD_POLICY || 'B2C_1_reset',
    editProfile: process.env.NEXT_PUBLIC_B2C_EDIT_PROFILE_POLICY || 'B2C_1_edit_profile',
  },
  authorities: {
    signUpSignIn: {
      authority: process.env.NEXT_PUBLIC_AZURE_AD_AUTHORITY || '',
    },
    forgotPassword: {
      authority: process.env.NEXT_PUBLIC_B2C_FORGOT_PASSWORD_AUTHORITY || '',
    },
    editProfile: {
      authority: process.env.NEXT_PUBLIC_B2C_EDIT_PROFILE_AUTHORITY || '',
    },
  },
};

// Protected routes configuration
export const protectedRoutes = [
  '/dashboard',
  '/profile',
  '/settings',
];

// Public routes that don't require authentication
export const publicRoutes = [
  '/',
  '/about',
  '/contact',
];
