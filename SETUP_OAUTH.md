# Google OAuth Setup Guide

## Step 1: Create Google OAuth Credentials

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the **Google+ API**:
   - Go to **APIs & Services** > **Library**
   - Search for "Google+ API" or "Google OAuth2 API"
   - Click **Enable**

4. Create OAuth 2.0 Credentials:
   - Go to **APIs & Services** > **Credentials**
   - Click **Create Credentials** > **OAuth client ID**
   - Select **Web application**
   - Configure:
     - **Name**: AIHR Application
     - **Authorized JavaScript origins**: 
       - `http://localhost:3000` (development)
       - `http://localhost:5000` (development)
       - Your production domain (when deploying)
     - **Authorized redirect URIs**:
       - `http://localhost:5000/api/auth/google/callback` (development)
       - `https://yourdomain.com/api/auth/google/callback` (production)
   - Click **Create**
   - Copy the **Client ID** and **Client Secret**

## Step 2: Update Environment Variables

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Add your Google OAuth credentials to `.env`:
   ```env
   GOOGLE_CLIENT_ID=your-client-id-here
   GOOGLE_CLIENT_SECRET=your-client-secret-here
   ```

3. Ensure `FRONTEND_URL` matches your frontend URL:
   ```env
   FRONTEND_URL=http://localhost:3000
   ```

## Step 3: Restart the Server

After updating the `.env` file, restart your backend server:

```bash
npm run dev
```

## Step 4: Test Google OAuth

1. Start both frontend and backend servers
2. Go to the login page
3. Click "Continue with Google"
4. You should be redirected to Google's login page
5. After authentication, you'll be redirected back to the app

## Troubleshooting

### "redirect_uri_mismatch" Error
- Make sure the redirect URI in Google Console exactly matches:
  - Development: `http://localhost:5000/api/auth/google/callback`
  - Production: `https://yourdomain.com/api/auth/google/callback`

### "invalid_client" Error
- Verify your `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` are correct
- Make sure there are no extra spaces in the `.env` file

### OAuth Not Working
- Check that Google+ API is enabled in Google Cloud Console
- Verify your `.env` file is loaded (check server logs)
- Ensure both frontend and backend are running

