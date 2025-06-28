# 🔐 OAuth Provider Setup Guide

This guide will help you set up Google and Apple OAuth providers for your Clarify app using Supabase.

## 📋 Prerequisites

- Supabase project set up
- Domain name for your app (for production)
- Google Cloud Console account
- Apple Developer account (for Apple Sign-In)

---

## 🔵 Google OAuth Setup

### 1. **Google Cloud Console Setup**

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google+ API:
   - Go to "APIs & Services" > "Library"
   - Search for "Google+ API" and enable it
   - Also enable "Google Identity" if available

### 2. **Create OAuth 2.0 Credentials**

1. Go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "OAuth 2.0 Client IDs"
3. Choose "Web application" as the application type
4. Add authorized redirect URIs:
   - **Development**: `http://localhost:3000/auth/callback`
   - **Production**: `https://your-domain.vercel.app/auth/callback`
5. Copy the **Client ID** and **Client Secret**

### 3. **Configure Supabase**

1. Go to your Supabase dashboard
2. Navigate to "Authentication" > "Providers"
3. Find "Google" and click "Enable"
4. Enter your Google OAuth credentials:
   - **Client ID**: Your Google Client ID
   - **Client Secret**: Your Google Client Secret
5. Save the configuration

---

## 🍎 Apple Sign-In Setup

### 1. **Apple Developer Account Setup**

1. Go to [Apple Developer](https://developer.apple.com/)
2. Sign in with your Apple ID
3. Accept the Apple Developer Agreement if prompted

### 2. **Create App ID**

1. Go to "Certificates, Identifiers & Profiles"
2. Click "Identifiers" > "+" to create a new identifier
3. Select "App IDs" and click "Continue"
4. Choose "App" and click "Continue"
5. Fill in the details:
   - **Description**: Clarify College Planner
   - **Bundle ID**: `com.yourcompany.clarify` (use reverse domain notation)
6. Enable "Sign In with Apple" capability
7. Click "Continue" and "Register"

### 3. **Create Service ID**

1. In the same section, click "+" to create another identifier
2. Select "Services IDs" and click "Continue"
3. Fill in the details:
   - **Description**: Clarify Web Service
   - **Identifier**: `com.yourcompany.clarify.web`
4. Enable "Sign In with Apple" and click "Configure"
5. Add your domain and redirect URL:
   - **Primary App ID**: Select the App ID you created
   - **Domains and Subdomains**: `your-domain.vercel.app`
   - **Return URLs**: `https://your-domain.vercel.app/auth/callback`
6. Click "Save" and "Continue"

### 4. **Create Private Key**

1. Go to "Keys" section
2. Click "+" to create a new key
3. Enable "Sign In with Apple"
4. Click "Configure" and select your primary App ID
5. Click "Save" and "Continue"
6. Download the key file (`.p8`) - **SAVE THIS SECURELY**
7. Note the **Key ID** and **Team ID**

### 5. **Configure Supabase**

1. Go to your Supabase dashboard
2. Navigate to "Authentication" > "Providers"
3. Find "Apple" and click "Enable"
4. Enter your Apple credentials:
   - **Client ID**: Your Service ID (e.g., `com.yourcompany.clarify.web`)
   - **Client Secret**: Generate using the key file (see below)
   - **Team ID**: Your Apple Team ID
   - **Key ID**: Your private key ID

### 6. **Generate Apple Client Secret**

You'll need to generate a JWT token as the client secret. Here's a Node.js script:

```javascript
const jwt = require('jsonwebtoken');
const fs = require('fs');

const privateKey = fs.readFileSync('path/to/your/AuthKey_KEYID.p8');
const teamId = 'YOUR_TEAM_ID';
const clientId = 'com.yourcompany.clarify.web';
const keyId = 'YOUR_KEY_ID';

const token = jwt.sign({}, privateKey, {
  algorithm: 'ES256',
  expiresIn: '180d',
  audience: 'https://appleid.apple.com',
  issuer: teamId,
  subject: clientId,
  keyid: keyId
});

console.log(token);
```

---

## 🔧 Environment Variables

Add these to your `.env.local` file:

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# OAuth Redirect URLs (for production)
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
```

For Vercel deployment, add these in your Vercel dashboard under "Settings" > "Environment Variables".

---

## 🚀 Testing OAuth

### 1. **Local Development**

1. Start your development server: `npm run dev`
2. Go to `http://localhost:3000/signup`
3. Click "Continue with Google" or "Continue with Apple"
4. Complete the OAuth flow
5. You should be redirected to `/dashboard`

### 2. **Production Testing**

1. Deploy your app to Vercel
2. Update your OAuth provider settings with the production domain
3. Test the OAuth flow on the live site

---

## 🔒 Security Considerations

### 1. **Domain Verification**

- Ensure your production domain is properly configured in both Google and Apple consoles
- Use HTTPS in production (Vercel provides this automatically)

### 2. **Redirect URLs**

- Only allow redirects to your own domain
- Never use wildcard redirects in production
- Keep development and production URLs separate

### 3. **Client Secrets**

- Store client secrets securely in environment variables
- Never commit secrets to version control
- Rotate secrets regularly

### 4. **User Data Handling**

- Handle OAuth user data securely
- Implement proper error handling for OAuth failures
- Log OAuth events for security monitoring

---

## 🐛 Troubleshooting

### Common Issues

1. **"Invalid redirect URI"**
   - Check that your redirect URI exactly matches what's configured in the OAuth provider
   - Ensure the protocol (http/https) matches

2. **"Client ID not found"**
   - Verify your Client ID is correct
   - Check that the OAuth provider is enabled in Supabase

3. **"Apple Sign-In not working"**
   - Verify your Service ID is configured correctly
   - Check that your domain is added to the allowed domains
   - Ensure your private key is valid and not expired

4. **"OAuth flow completes but user not created"**
   - Check your Supabase RLS policies
   - Verify the user creation logic in your auth callback

### Debug Steps

1. Check browser console for errors
2. Verify Supabase logs in the dashboard
3. Test with a fresh browser session
4. Check network tab for failed requests

---

## 📞 Support

If you encounter issues:

1. Check the [Supabase Auth documentation](https://supabase.com/docs/guides/auth)
2. Review [Google OAuth documentation](https://developers.google.com/identity/protocols/oauth2)
3. Check [Apple Sign-In documentation](https://developer.apple.com/sign-in-with-apple/)
4. Contact support with specific error messages and steps to reproduce

---

**Last Updated**: December 2024
**Next Review**: March 2025 