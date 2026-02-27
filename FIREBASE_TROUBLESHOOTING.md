# Firebase Google Sign-In Troubleshooting

## Your OAuth Consent Screen is in Production ✅

Since your OAuth consent screen is already in production, the issue is likely one of these:

### 1. Check Google Identity API is Enabled

1. Go to: https://console.cloud.google.com/apis/library/identitytoolkit.googleapis.com?project=clarity-ab2c9
2. Make sure "Identity Toolkit API" is **ENABLED**
3. If not, click "ENABLE"

### 2. Check Firebase Project Linking

1. Go to Firebase Console: https://console.firebase.google.com/project/clarity-ab2c9/settings/general
2. Scroll to "Your project" section
3. Check if there's a "Google Cloud Platform (GCP) project" listed
4. If it says "No GCP project", you need to link it:
   - Click "Change" or "Link project"
   - Select or create a Google Cloud project
   - This links Firebase to Google Cloud

### 3. Verify OAuth Client Credentials

1. Go to: https://console.cloud.google.com/apis/credentials?project=clarity-ab2c9
2. Look for "OAuth 2.0 Client IDs"
3. You should see one with name like "Web client (auto created by Google Service)"
4. If it doesn't exist, Firebase should create it automatically, but you can verify

### 4. Check Authorized JavaScript Origins

1. In the OAuth credentials page, click on the Web client
2. Under "Authorized JavaScript origins", ensure you have:
   - `http://localhost:3000` (for development)
   - Your production domain (when deployed)
3. Under "Authorized redirect URIs", ensure you have:
   - `http://localhost:3000` (for development)
   - Your production domain (when deployed)

### 5. Check Browser Console for Specific Error

Open browser DevTools (F12) → Console tab and look for:
- The full error object with `code`, `message`, and `customData`
- Any CORS errors
- Any network errors

### 6. Try Different Browser/Incognito Mode

Sometimes browser extensions or cached data can interfere:
- Try incognito/private mode
- Try a different browser
- Clear browser cache and cookies

### 7. Check Firebase Authentication Logs

1. Go to: https://console.firebase.google.com/project/clarity-ab2c9/authentication
2. Check the "Users" tab for any error indicators
3. Check if there are any failed authentication attempts logged

## Most Likely Fix

If OAuth consent screen is in production, the most common remaining issue is:
- **Identity Toolkit API not enabled** → Enable it at the link above
- **Firebase project not linked to Google Cloud** → Link them in Firebase project settings


