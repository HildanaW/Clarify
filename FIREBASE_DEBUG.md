# Firebase Google Sign-In Debugging Guide

## Common Issues and Solutions

### 1. Check Authorized Domains
- Go to: https://console.firebase.google.com/project/clarity-ab2c9/authentication/settings
- Under "Authorized domains", ensure `localhost` is listed
- If not, click "Add domain" and add `localhost`

### 2. Check Google OAuth Configuration
The `auth/internal-error` often means:
- Google OAuth consent screen is not configured in Google Cloud Console
- OAuth credentials are missing or incorrect

**Steps to fix:**
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Select project: `clarity-ab2c9` (or the project linked to Firebase)
3. Go to **APIs & Services** → **OAuth consent screen**
4. Configure the consent screen:
   - User Type: External (for testing) or Internal (for Google Workspace)
   - App name: Clarify
   - User support email: Your email
   - Developer contact: Your email
   - Click "Save and Continue"
5. Add scopes: `email`, `profile`, `openid`
6. Add test users if using External type
7. Go to **APIs & Services** → **Credentials**
8. Check if OAuth 2.0 Client ID exists for your Firebase project
9. If not, Firebase should create it automatically, but you can verify

### 3. Check Browser Console
Open browser DevTools (F12) and check:
- Console tab for detailed error messages
- Network tab to see if requests are being blocked
- Application tab → Cookies to see if Firebase cookies are being set

### 4. Test with Different Browser
- Try Chrome, Firefox, or Safari
- Disable browser extensions temporarily
- Try incognito/private mode

### 5. Verify Firebase Project Settings
1. Go to Firebase Console → Project Settings
2. Check that the Web App configuration matches your `firebase.ts`
3. Verify the API key is correct

### 6. Check Network/Firewall
- Ensure you're not behind a corporate firewall blocking OAuth
- Try a different network (mobile hotspot)

## Quick Diagnostic Test

Open browser console and run:
```javascript
// Check if Firebase is initialized
console.log('Firebase App:', window.firebase || 'Not found');

// Check auth instance
import { auth } from '@/lib/firebase';
console.log('Auth instance:', auth);
console.log('Auth app:', auth.app.name);
```

## Alternative: Use signInWithRedirect

If popup continues to fail, we can switch to redirect-based flow:
- More reliable across browsers
- Better for mobile devices
- Requires handling redirect callback

