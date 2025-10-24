# Google OAuth Setup Guide - Synaphack

## 📋 Prerequisites
- A Google account
- Your Synaphack app running locally on `http://localhost:3000`

---

## 🚀 Step-by-Step Setup

### Step 1: Go to Google Cloud Console

1. Open your browser and go to: [https://console.cloud.google.com/](https://console.cloud.google.com/)
2. Sign in with your Google account

### Step 2: Create a New Project (or Select Existing)

1. Click on the **project dropdown** at the top (next to "Google Cloud")
2. Click **"NEW PROJECT"**
3. Enter project details:
   - **Project name**: `Synaphack` (or any name you prefer)
   - **Organization**: Leave as default or select if you have one
4. Click **"CREATE"**
5. Wait for the project to be created (takes a few seconds)
6. Make sure your new project is selected in the dropdown

### Step 3: Enable Google+ API (or Google Identity Services)

1. In the left sidebar, click **"APIs & Services"** → **"Library"**
   - Or use the search bar and type "APIs & Services"
2. In the search box, type: **"Google+ API"** or **"Google Identity"**
3. Click on **"Google+ API"** from the results
4. Click the **"ENABLE"** button
5. Wait for it to enable (takes a moment)

### Step 4: Configure OAuth Consent Screen

1. In the left sidebar, go to **"APIs & Services"** → **"OAuth consent screen"**
2. Choose **"External"** user type (unless you have a Google Workspace)
3. Click **"CREATE"**
4. Fill in the required fields:
   
   **App information:**
   - **App name**: `Synaphack`
   - **User support email**: Your email address
   - **App logo**: (Optional) Upload your logo
   
   **App domain (Optional but recommended):**
   - **Application home page**: `http://localhost:3000`
   - **Application privacy policy link**: `http://localhost:3000/privacy` (create this page later)
   - **Application terms of service link**: `http://localhost:3000/terms` (create this page later)
   
   **Developer contact information:**
   - **Email addresses**: Your email address
   
5. Click **"SAVE AND CONTINUE"**

6. **Scopes page:**
   - Click **"ADD OR REMOVE SCOPES"**
   - Select these scopes:
     - `userinfo.email`
     - `userinfo.profile`
     - `openid`
   - Click **"UPDATE"**
   - Click **"SAVE AND CONTINUE"**

7. **Test users page:**
   - Click **"ADD USERS"**
   - Add your email address (for testing)
   - Click **"ADD"**
   - Click **"SAVE AND CONTINUE"**

8. Click **"BACK TO DASHBOARD"**

### Step 5: Create OAuth 2.0 Credentials

1. In the left sidebar, go to **"APIs & Services"** → **"Credentials"**
2. Click **"+ CREATE CREDENTIALS"** at the top
3. Select **"OAuth client ID"**
4. Choose **"Web application"** as Application type
5. Fill in the details:
   
   **Name**: `Synaphack Web Client`
   
   **Authorized JavaScript origins:**
   - Click **"+ ADD URI"**
   - Add: `http://localhost:3000`
   
   **Authorized redirect URIs:**
   - Click **"+ ADD URI"**
   - Add: `http://localhost:3000/api/auth/callback/google`
   - **Important**: This must match exactly!
   
6. Click **"CREATE"**

### Step 6: Copy Your Credentials

1. A popup will appear with your credentials
2. **Copy the Client ID** (looks like: `123456789-abc123xyz.apps.googleusercontent.com`)
3. **Copy the Client Secret** (looks like: `GOCSPX-abc123xyz...`)
4. Click **"OK"**

> 💡 **Tip**: You can always find these again by clicking on your OAuth 2.0 Client ID in the Credentials page

### Step 7: Add Credentials to Your Project

1. Open your project folder: `/Users/sagarsahu/Developer/synaphack-Main`
2. Open the file: `.env.local`
3. Add these lines (replace with your actual values):

```env
# Google OAuth
GOOGLE_CLIENT_ID=123456789-abc123xyz.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-abc123xyz...
```

4. Save the file

### Step 8: Restart Your Development Server

1. Stop your current dev server (Ctrl+C in terminal)
2. Start it again:
   ```bash
   pnpm dev
   ```

### Step 9: Test Google Sign-In

1. Go to: `http://localhost:3000`
2. Click **"Log in"** in the header
3. Click the **"Google"** button
4. You should be redirected to Google's login page
5. Sign in with your Google account
6. Grant permissions when asked
7. You'll be redirected back to your app, logged in! 🎉

---

## 🔧 Troubleshooting

### Error: "redirect_uri_mismatch"
- **Solution**: Make sure the redirect URI in Google Cloud Console exactly matches:
  ```
  http://localhost:3000/api/auth/callback/google
  ```
- Check for trailing slashes, http vs https, etc.

### Error: "Access blocked: This app's request is invalid"
- **Solution**: Complete the OAuth consent screen configuration
- Make sure you've added scopes and test users

### Google Sign-In button does nothing
- **Solution**: Check browser console for errors
- Verify your credentials are correctly in `.env.local`
- Restart your dev server after adding credentials

### Error: "Client ID not found"
- **Solution**: Double-check you copied the entire Client ID
- Make sure there are no extra spaces in `.env.local`

---

## 🌐 For Production Deployment

When you deploy to production (e.g., Vercel, Netlify):

1. **Add production URL to Google Cloud Console:**
   - Go back to Credentials → Your OAuth Client
   - Add **Authorized JavaScript origins**:
     - `https://yourdomain.com`
   - Add **Authorized redirect URIs**:
     - `https://yourdomain.com/api/auth/callback/google`

2. **Update environment variables** on your hosting platform:
   - Add the same `GOOGLE_CLIENT_ID`
   - Add the same `GOOGLE_CLIENT_SECRET`
   - Update `NEXTAUTH_URL` to your production URL

3. **Update OAuth Consent Screen:**
   - Change app domains to your production domain
   - Verify your domain ownership
   - Submit for verification if needed (for public apps)

---

## ✅ Verification Checklist

- [ ] Created Google Cloud project
- [ ] Enabled Google+ API
- [ ] Configured OAuth consent screen
- [ ] Created OAuth 2.0 credentials
- [ ] Added redirect URI: `http://localhost:3000/api/auth/callback/google`
- [ ] Copied Client ID and Secret to `.env.local`
- [ ] Restarted dev server
- [ ] Tested Google Sign-In successfully

---

## 📚 Additional Resources

- [Google Cloud Console](https://console.cloud.google.com/)
- [Google OAuth Documentation](https://developers.google.com/identity/protocols/oauth2)
- [NextAuth.js Google Provider](https://next-auth.js.org/providers/google)

---

**Need help?** If you encounter any issues, check the browser console and terminal for error messages, or refer to the troubleshooting section above.
