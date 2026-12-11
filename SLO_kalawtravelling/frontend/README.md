# Kalaw Travel frontend

## Google sign-in setup

The sign-in page uses the Laravel backend for Google's OAuth authorization-code flow. The backend verifies the Google profile and creates a local user on the first sign-in.

1. In Google Cloud Console, create an OAuth client ID for a web application. Add the backend callback URL to its authorized redirect URIs, for example `http://localhost:8000/auth/google/callback`.
2. Copy the frontend environment file to `.env.local`. For local development, use:

   ```dotenv
   VITE_API_BASE_URL=http://localhost:8000
   VITE_WELCOME_URL=http://localhost:5173/
   ```

   The sign-in app should run at `http://localhost:5174/`; the main Kalaw homepage runs at `http://localhost:5173/`.
3. Set these values in `backend/.env`:

   ```dotenv
   GOOGLE_CLIENT_ID=your-google-oauth-client-id
   GOOGLE_CLIENT_SECRET=your-google-oauth-client-secret
   GOOGLE_REDIRECT_URI=http://localhost:8000/auth/google/callback
   GOOGLE_FRONTEND_URL=http://localhost:5174/
   CORS_ALLOWED_ORIGINS=http://localhost:5173,http://localhost:5174
   CORS_SUPPORTS_CREDENTIALS=true
   ```

4. Configure the same callback URL in Google Cloud Console, then clear cached Laravel configuration with `php artisan config:clear`.
5. Run the main frontend on port `5173` and this sign-in frontend on port `5174`. For production, set `VITE_WELCOME_URL` to the public homepage and update the Google callback, `GOOGLE_FRONTEND_URL`, API base URL, and allowed CORS origins to the deployed addresses. Keep the Google client secret only in the backend environment.

For frontend and backend hosted on different sites, configure the backend session cookie with `SESSION_SAME_SITE=none` and `SESSION_SECURE_COOKIE=true` so the browser can send the authenticated session to the API.
