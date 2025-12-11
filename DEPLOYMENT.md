# Reader Web App 1 - Deployment Guide

Complete guide for deploying Reader Web App 1 to production.

## 📋 Pre-Deployment Checklist

- [ ] Azure AD B2C tenant created and configured
- [ ] Application registered in Azure AD B2C
- [ ] User flows created (sign-in, password reset, profile edit)
- [ ] API permissions granted
- [ ] Production domain decided
- [ ] Hosting platform account created (Vercel recommended)

## 🔧 Azure AD B2C Production Configuration

### 1. Review Application Registration

1. Go to [Azure Portal](https://portal.azure.com) → Azure AD B2C tenant
2. Navigate to **App registrations** → Your application
3. Verify configuration:
   - **Application (client) ID**: Note this for environment variables
   - **Supported account types**: Accounts in any identity provider

### 2. Configure Production Redirect URIs

1. In your app registration, go to **Authentication**
2. Under **Single-page application**, add production URIs:
   - `https://your-production-domain.com`
   - `https://your-production-domain.vercel.app` (if using Vercel)
3. **Logout URL**: `https://your-production-domain.com`
4. Save changes

### 3. Enable Token Configuration

1. Go to **Token configuration** in your app registration
2. Add optional claims:
   - **ID tokens**: `email`, `family_name`, `given_name`
   - **Access tokens**: `email`
3. Save configuration

### 4. Configure CORS (if using API)

1. Go to **API permissions** → **Configured permissions**
2. Ensure proper scopes are configured
3. If you have custom APIs, configure CORS in your API settings

## 🚀 Vercel Deployment

### Initial Setup

1. **Install Vercel CLI**:
   ```powershell
   npm install -g vercel
   ```

2. **Login to Vercel**:
   ```powershell
   vercel login
   ```

3. **Link project** (from project directory):
   ```powershell
   cd c:\Dev\_poc\multi-tenant-iaas\apps\reader-web-app-1
   vercel link
   ```

### Configure Environment Variables

1. **Via Vercel CLI**:
   ```powershell
   vercel env add NEXT_PUBLIC_AZURE_AD_CLIENT_ID
   # Enter your production client ID when prompted
   # Select: Production, Preview, Development (all environments)

   vercel env add NEXT_PUBLIC_AZURE_AD_AUTHORITY
   # Enter: https://yourtenantname.b2clogin.com/yourtenantname.onmicrosoft.com/B2C_1_susi

   vercel env add NEXT_PUBLIC_AZURE_AD_KNOWN_AUTHORITY
   # Enter: yourtenantname.b2clogin.com

   vercel env add NEXT_PUBLIC_AZURE_AD_REDIRECT_URI
   # Enter: https://your-app.vercel.app

   vercel env add NEXT_PUBLIC_AZURE_AD_DOMAIN
   # Enter: yourtenantname.onmicrosoft.com

   # B2C User Flow Names
   vercel env add NEXT_PUBLIC_B2C_SIGNUP_SIGNIN
   # Enter: B2C_1_susi

   vercel env add NEXT_PUBLIC_B2C_FORGOT_PASSWORD
   # Enter: B2C_1_reset

   vercel env add NEXT_PUBLIC_B2C_EDIT_PROFILE
   # Enter: B2C_1_edit_profile

   # B2C User Flow Authorities
   vercel env add NEXT_PUBLIC_B2C_AUTHORITY_SIGNUP_SIGNIN
   # Enter: https://yourtenantname.b2clogin.com/yourtenantname.onmicrosoft.com/B2C_1_susi

   vercel env add NEXT_PUBLIC_B2C_AUTHORITY_FORGOT_PASSWORD
   # Enter: https://yourtenantname.b2clogin.com/yourtenantname.onmicrosoft.com/B2C_1_reset

   vercel env add NEXT_PUBLIC_B2C_AUTHORITY_EDIT_PROFILE
   # Enter: https://yourtenantname.b2clogin.com/yourtenantname.onmicrosoft.com/B2C_1_edit_profile
   ```

2. **Via Vercel Dashboard**:
   - Go to your project → Settings → Environment Variables
   - Add all variables from above
   - Set scope: Production, Preview, Development

### Deploy

1. **Deploy to production**:
   ```powershell
   vercel --prod
   ```

2. **Verify deployment**:
   - Vercel will provide a production URL
   - Visit the URL and test authentication flow
   - Check browser console for any errors

3. **Set up custom domain** (optional):
   ```powershell
   vercel domains add your-domain.com
   ```

### Automatic Deployments

1. **Connect to Git**:
   - Go to Vercel dashboard → Your project
   - Settings → Git
   - Connect your GitHub/GitLab/Bitbucket repository

2. **Configure automatic deployments**:
   - Production branch: `main`
   - Preview branches: All other branches
   - Vercel will automatically deploy on push

## 🌊 Azure Static Web Apps Deployment

### Prerequisites

- Azure account
- Azure CLI installed

### Steps

1. **Create Static Web App**:
   ```powershell
   az staticwebapp create `
     --name reader-web-app-1 `
     --resource-group your-resource-group `
     --location eastus2 `
     --sku Free
   ```

2. **Get deployment token**:
   ```powershell
   az staticwebapp secrets list `
     --name reader-web-app-1 `
     --query "properties.apiKey" `
     --output tsv
   ```

3. **Configure GitHub Actions** (create `.github/workflows/azure-static-web-apps.yml`):
   ```yaml
   name: Azure Static Web Apps CI/CD

   on:
     push:
       branches:
         - main
     pull_request:
       types: [opened, synchronize, reopened, closed]
       branches:
         - main

   jobs:
     build_and_deploy_job:
       runs-on: ubuntu-latest
       name: Build and Deploy Job
       steps:
         - uses: actions/checkout@v3
           with:
             submodules: true
         
         - name: Build And Deploy
           uses: Azure/static-web-apps-deploy@v1
           with:
             azure_static_web_apps_api_token: ${{ secrets.AZURE_STATIC_WEB_APPS_API_TOKEN }}
             repo_token: ${{ secrets.GITHUB_TOKEN }}
             action: "upload"
             app_location: "apps/reader-web-app-1"
             output_location: ".next"
   ```

4. **Configure environment variables**:
   ```powershell
   az staticwebapp appsettings set `
     --name reader-web-app-1 `
     --setting-names `
       NEXT_PUBLIC_AZURE_AD_CLIENT_ID="your-client-id" `
       NEXT_PUBLIC_AZURE_AD_AUTHORITY="your-authority-url"
   ```

## 🐳 Docker Deployment

### Build Docker Image

1. **Create Dockerfile** (in project root):
   ```dockerfile
   FROM node:18-alpine AS base

   # Dependencies
   FROM base AS deps
   RUN apk add --no-cache libc6-compat
   WORKDIR /app
   COPY package*.json ./
   RUN npm ci

   # Builder
   FROM base AS builder
   WORKDIR /app
   COPY --from=deps /app/node_modules ./node_modules
   COPY . .
   ENV NEXT_TELEMETRY_DISABLED 1
   RUN npm run build

   # Runner
   FROM base AS runner
   WORKDIR /app
   ENV NODE_ENV production
   ENV NEXT_TELEMETRY_DISABLED 1

   RUN addgroup --system --gid 1001 nodejs
   RUN adduser --system --uid 1001 nextjs

   COPY --from=builder /app/public ./public
   COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
   COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

   USER nextjs
   EXPOSE 3000
   ENV PORT 3000

   CMD ["node", "server.js"]
   ```

2. **Update next.config.js** for standalone output:
   ```javascript
   module.exports = {
     // ... existing config
     output: 'standalone',
   }
   ```

3. **Build image**:
   ```powershell
   docker build -t reader-web-app-1:latest .
   ```

4. **Run container**:
   ```powershell
   docker run -p 3000:3000 `
     -e NEXT_PUBLIC_AZURE_AD_CLIENT_ID="your-client-id" `
     -e NEXT_PUBLIC_AZURE_AD_AUTHORITY="your-authority" `
     reader-web-app-1:latest
   ```

### Deploy to Container Registry

1. **Azure Container Registry**:
   ```powershell
   # Login
   az acr login --name yourregistry

   # Tag image
   docker tag reader-web-app-1:latest yourregistry.azurecr.io/reader-web-app-1:latest

   # Push
   docker push yourregistry.azurecr.io/reader-web-app-1:latest
   ```

2. **Deploy to Azure Container Instances**:
   ```powershell
   az container create `
     --name reader-web-app-1 `
     --resource-group your-resource-group `
     --image yourregistry.azurecr.io/reader-web-app-1:latest `
     --cpu 1 --memory 1 `
     --ports 3000 `
     --environment-variables `
       NEXT_PUBLIC_AZURE_AD_CLIENT_ID="your-client-id" `
       NEXT_PUBLIC_AZURE_AD_AUTHORITY="your-authority"
   ```

## ✅ Post-Deployment Validation

### 1. Test Authentication Flow

1. **Sign In**:
   - Go to production URL
   - Click "Sign In with Microsoft"
   - Verify redirect to Azure AD B2C
   - Complete sign-in
   - Verify redirect back to dashboard

2. **Sign Up**:
   - Click "Sign In" → "Sign up now"
   - Create new account
   - Verify email verification (if configured)
   - Confirm account creation

3. **Password Reset**:
   - Trigger password reset flow
   - Verify email received
   - Reset password
   - Sign in with new password

4. **Profile Edit**:
   - Go to profile page
   - Click "Edit Profile"
   - Update information
   - Verify changes saved

### 2. Check Browser Console

- No MSAL errors
- No CORS errors
- All resources loading correctly

### 3. Test Protected Routes

- `/dashboard` - Should redirect if not authenticated
- `/profile` - Should redirect if not authenticated
- `/` - Should be accessible to all

### 4. Verify Token Storage

1. Open browser DevTools
2. Application → Session Storage
3. Verify MSAL tokens are present
4. Check token expiration times

## 🔍 Monitoring and Logging

### Vercel Analytics

1. Enable Vercel Analytics:
   ```powershell
   npm install @vercel/analytics
   ```

2. Add to `src/app/layout.tsx`:
   ```typescript
   import { Analytics } from '@vercel/analytics/react';

   export default function RootLayout({ children }) {
     return (
       <html lang="en">
         <body>
           {children}
           <Analytics />
         </body>
       </html>
     );
   }
   ```

### Azure Application Insights

1. **Create Application Insights resource**:
   ```powershell
   az monitor app-insights component create `
     --app reader-web-app-1-insights `
     --location eastus `
     --resource-group your-resource-group
   ```

2. **Get instrumentation key**:
   ```powershell
   az monitor app-insights component show `
     --app reader-web-app-1-insights `
     --resource-group your-resource-group `
     --query instrumentationKey
   ```

3. **Add to environment variables**:
   ```
   NEXT_PUBLIC_APPINSIGHTS_KEY=your-instrumentation-key
   ```

## 🐛 Troubleshooting Production Issues

### "Failed to fetch" errors
- Check CORS configuration in Azure AD B2C
- Verify redirect URIs match production domain
- Check network tab for failed requests

### Blank page after authentication
- Check browser console for errors
- Verify all environment variables are set
- Check that `NEXT_PUBLIC_` prefix is used for client-side variables

### "Invalid state" errors
- Clear browser session storage
- Verify session storage is enabled in MSAL config
- Check for conflicting auth cookies

### Performance issues
- Enable Vercel Edge Functions
- Implement caching strategies
- Optimize images with Next.js Image component
- Enable React Strict Mode for development

## 📊 Performance Optimization

1. **Enable image optimization**:
   - Use Next.js `<Image>` component
   - Configure image domains in `next.config.js`

2. **Implement caching**:
   - Configure ISR (Incremental Static Regeneration) for static pages
   - Use SWR for data fetching

3. **Code splitting**:
   - Use dynamic imports for large components
   - Implement route-based code splitting

4. **Enable compression**:
   - Vercel automatically compresses assets
   - For custom servers, enable gzip/brotli

## 🔒 Security Best Practices

1. **Environment variables**:
   - Never commit `.env.local` to version control
   - Use different values for development/production
   - Rotate secrets periodically

2. **HTTPS only**:
   - Enforce HTTPS in production
   - Configure security headers

3. **Content Security Policy**:
   - Add CSP headers in `next.config.js`
   - Whitelist Azure AD B2C domains

4. **Regular updates**:
   - Keep dependencies updated
   - Monitor security advisories
   - Run `npm audit` regularly

## 📞 Support Resources

- **Vercel Support**: https://vercel.com/support
- **Azure Support**: https://portal.azure.com → Support
- **Next.js Discord**: https://nextjs.org/discord
- **MSAL Issues**: https://github.com/AzureAD/microsoft-authentication-library-for-js/issues

## 🎉 Deployment Complete!

Your Reader Web App 1 is now live in production with secure Azure AD B2C authentication.
