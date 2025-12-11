# Reader Web App 1

A modern, secure web application built with Next.js 14 and authenticated via Azure Entra External ID (Azure AD B2C).

## 🚀 Features

- **Azure AD B2C Authentication**: Secure user authentication with Microsoft Entra External ID
- **Next.js 14**: Modern React framework with App Router and server components
- **TypeScript**: Full type safety and excellent developer experience
- **Responsive Design**: Built with Tailwind CSS for beautiful, mobile-first UI
- **Vercel Ready**: Optimized for Vercel deployment with edge functions

## 📋 Prerequisites

Before you begin, ensure you have:

- Node.js 18.17 or later
- npm or yarn package manager
- An Azure account with an Azure AD B2C tenant configured
- (Optional) Vercel account for deployment

## 🔧 Azure AD B2C Setup

### 1. Create Azure AD B2C Tenant

1. Go to [Azure Portal](https://portal.azure.com)
2. Create a new Azure AD B2C tenant
3. Note your tenant name (e.g., `yourtenantname.onmicrosoft.com`)

### 2. Register Application

1. In your B2C tenant, go to **App registrations**
2. Click **New registration**
3. Configure:
   - **Name**: Reader Web App 1
   - **Supported account types**: Accounts in any identity provider or organizational directory
   - **Redirect URI**: 
     - Type: Single-page application (SPA)
     - URI: `http://localhost:3000` (for development)
     - Add production URI later: `https://your-domain.vercel.app`
4. Click **Register**
5. Note the **Application (client) ID**

### 3. Create User Flows

Create three user flows in your B2C tenant:

**Sign-up and Sign-in Flow** (`B2C_1_susi`):
1. Go to **User flows** → **New user flow**
2. Select **Sign up and sign in**
3. Name: `susi`
4. Identity providers: Email signup
5. User attributes: Email Address, Display Name, Given Name, Surname
6. Application claims: Same as attributes plus User's Object ID

**Password Reset Flow** (`B2C_1_reset`):
1. Create new user flow
2. Select **Password reset**
3. Name: `reset`
4. Configure email verification

**Profile Edit Flow** (`B2C_1_edit_profile`):
1. Create new user flow
2. Select **Profile editing**
3. Name: `edit_profile`
4. Allow users to edit: Display Name, Given Name, Surname

### 4. Configure API Permissions

1. In your app registration, go to **API permissions**
2. Add permissions:
   - Microsoft Graph: `openid`, `profile`, `email`, `offline_access`
3. Grant admin consent

## 🛠️ Installation

1. **Clone or navigate to the project directory**:
   ```powershell
   cd c:\Dev\_poc\multi-tenant-iaas\apps\reader-web-app-1
   ```

2. **Install dependencies**:
   ```powershell
   npm install
   ```

3. **Configure environment variables**:
   
   Copy `.env.example` to `.env.local`:
   ```powershell
   Copy-Item .env.example .env.local
   ```

   Edit `.env.local` with your Azure AD B2C details:
   ```env
   # Azure AD B2C Configuration
   NEXT_PUBLIC_AZURE_AD_CLIENT_ID=your-client-id-here
   NEXT_PUBLIC_AZURE_AD_AUTHORITY=https://yourtenantname.b2clogin.com/yourtenantname.onmicrosoft.com/B2C_1_susi
   NEXT_PUBLIC_AZURE_AD_KNOWN_AUTHORITY=yourtenantname.b2clogin.com
   NEXT_PUBLIC_AZURE_AD_REDIRECT_URI=http://localhost:3000
   NEXT_PUBLIC_AZURE_AD_DOMAIN=yourtenantname.onmicrosoft.com

   # B2C User Flow Names
   NEXT_PUBLIC_B2C_SIGNUP_SIGNIN=B2C_1_susi
   NEXT_PUBLIC_B2C_FORGOT_PASSWORD=B2C_1_reset
   NEXT_PUBLIC_B2C_EDIT_PROFILE=B2C_1_edit_profile

   # B2C User Flow Authorities
   NEXT_PUBLIC_B2C_AUTHORITY_SIGNUP_SIGNIN=https://yourtenantname.b2clogin.com/yourtenantname.onmicrosoft.com/B2C_1_susi
   NEXT_PUBLIC_B2C_AUTHORITY_FORGOT_PASSWORD=https://yourtenantname.b2clogin.com/yourtenantname.onmicrosoft.com/B2C_1_reset
   NEXT_PUBLIC_B2C_AUTHORITY_EDIT_PROFILE=https://yourtenantname.b2clogin.com/yourtenantname.onmicrosoft.com/B2C_1_edit_profile
   ```

## 🚀 Development

Run the development server:

```powershell
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Development Scripts

- `npm run dev` - Start development server
- `npm run build` - Build production bundle
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Check TypeScript types

## 📁 Project Structure

```
reader-web-app-1/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── layout.tsx         # Root layout with AuthProvider
│   │   ├── page.tsx           # Home page
│   │   ├── dashboard/         # Dashboard page (protected)
│   │   ├── profile/           # Profile page (protected)
│   │   └── globals.css        # Global styles
│   ├── components/            # Reusable React components
│   ├── lib/                   # Utilities and configurations
│   │   ├── authConfig.ts      # MSAL configuration
│   │   ├── AuthProvider.tsx   # Auth context provider
│   │   └── useAuth.ts         # Custom auth hooks
├── public/                    # Static assets
├── styles/                    # Additional stylesheets
├── .env.local                 # Environment variables (local)
├── .env.example              # Environment template
├── next.config.js            # Next.js configuration
├── tailwind.config.js        # Tailwind CSS configuration
├── tsconfig.json             # TypeScript configuration
└── package.json              # Dependencies and scripts
```

## 🔐 Authentication Flow

The app uses Microsoft Authentication Library (MSAL) for React:

1. **Sign In**: Users click "Sign In with Microsoft" → redirected to Azure AD B2C
2. **Authentication**: Azure AD B2C handles authentication (email/password, social providers, MFA)
3. **Token Exchange**: On success, MSAL receives ID token and stores in session
4. **Protected Routes**: App checks authentication state before rendering protected pages
5. **Token Refresh**: MSAL automatically handles token refresh silently

### Protected Routes

These routes require authentication:
- `/dashboard` - User dashboard
- `/profile` - User profile and settings
- `/settings` - Application settings

### Public Routes

These routes are accessible without authentication:
- `/` - Home page
- `/about` - About page
- `/contact` - Contact page

## 🌐 Deployment

### Deploy to Vercel

1. **Install Vercel CLI**:
   ```powershell
   npm install -g vercel
   ```

2. **Login to Vercel**:
   ```powershell
   vercel login
   ```

3. **Deploy**:
   ```powershell
   vercel
   ```

4. **Configure environment variables in Vercel**:
   - Go to your project in Vercel dashboard
   - Settings → Environment Variables
   - Add all variables from `.env.local`
   - Update `NEXT_PUBLIC_AZURE_AD_REDIRECT_URI` to your Vercel domain

5. **Update Azure AD B2C redirect URI**:
   - Go to your app registration in Azure Portal
   - Add your Vercel domain as a redirect URI (e.g., `https://your-app.vercel.app`)

### Deploy to Other Platforms

The app can be deployed to any platform that supports Next.js:
- **Azure Static Web Apps**
- **AWS Amplify**
- **Netlify**
- **Docker** (use `npm run build` and `npm run start`)

## 🧪 Testing Authentication

1. Start the dev server: `npm run dev`
2. Navigate to `http://localhost:3000`
3. Click "Sign In with Microsoft"
4. You should be redirected to Azure AD B2C sign-in page
5. Create an account or sign in
6. After authentication, you'll be redirected back to the dashboard

## 🐛 Troubleshooting

### "AADB2C90205: This application does not have sufficient permissions"
- Check API permissions in Azure Portal
- Grant admin consent for the permissions

### "Redirect URI mismatch"
- Ensure the redirect URI in `.env.local` matches the one registered in Azure Portal
- For development: `http://localhost:3000`
- For production: Your Vercel domain

### "Authority validation failed"
- Check that `NEXT_PUBLIC_AZURE_AD_KNOWN_AUTHORITY` is set correctly
- Format: `yourtenantname.b2clogin.com` (no https://)

### "User flow not found"
- Verify user flow names in Azure Portal match those in `.env.local`
- User flow names are case-sensitive

### Console errors about environment variables
- Ensure all required variables are set in `.env.local`
- Restart the dev server after changing environment variables

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Azure AD B2C Documentation](https://docs.microsoft.com/azure/active-directory-b2c/)
- [MSAL React Documentation](https://github.com/AzureAD/microsoft-authentication-library-for-js/tree/dev/lib/msal-react)
- [Vercel Deployment Guide](https://vercel.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Test authentication flow thoroughly
4. Submit a pull request

## 📄 License

This project is part of the multi-tenant IaaS proof of concept.

## 🆘 Support

For issues or questions:
1. Check the troubleshooting section
2. Review Azure AD B2C logs in Azure Portal
3. Check browser console for MSAL errors
4. Verify environment variables are set correctly
