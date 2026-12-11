# SLO Kalaw Travelling: Google sign-in setup

This guide configures Google OAuth for the sign-in app in `frontend/`. The sign-in app runs on port `5174`, the main Kalaw site runs on port `5173`, and Laravel handles OAuth and customer sessions on port `8000`.

## 1. Configure Google Cloud

1. Open [Google Cloud Console](https://console.cloud.google.com/) and select or create a project.
2. Open **Google Auth Platform**. Configure the app's branding, including its name and support and developer contact emails.
3. Configure the audience:
   - Choose **External** for personal Google accounts.
   - While the app is in testing, add the Google accounts you will use under **Test users**.
4. Under **Data Access**, use the OpenID Connect scopes `openid`, `email`, and `profile`. The backend requests these scopes; no additional Google API is needed for sign-in.
5. Under **Clients**, create an OAuth client with application type **Web application**.
6. Add this exact value under **Authorized redirect URIs**:

   ```text
   http://localhost:8000/auth/google/callback
   ```

   This is the Laravel callback, not either Vite frontend URL. No authorized JavaScript origin is needed for this server-side authorization-code flow.
7. Save the client and copy its **Client ID** and **Client secret**. Keep the secret private.

## 2. Configure local environment

In `backend/.env`, set the following values. Keep the other database and Laravel settings in that file as configured for your machine.

```dotenv
APP_URL=http://localhost:8000
GOOGLE_CLIENT_ID=your-client-id
GOOGLE_CLIENT_SECRET=your-client-secret
GOOGLE_REDIRECT_URI=http://localhost:8000/auth/google/callback
GOOGLE_FRONTEND_URL=http://localhost:5174/
CORS_ALLOWED_ORIGINS=http://localhost:5173,http://localhost:5174
CORS_SUPPORTS_CREDENTIALS=true
```

In `frontend/`, create `.env.local` from `.env.example` if it does not exist, then set:

```dotenv
VITE_API_BASE_URL=http://localhost:8000
VITE_WELCOME_URL=http://localhost:5173/
```

Never put `GOOGLE_CLIENT_SECRET` in a frontend environment file or a variable with a `VITE_` prefix. Do not commit real credentials.

## 3. Start the local services

Use separate PowerShell terminals. First, from the repository root, start MariaDB and apply migrations:

```powershell
docker compose --env-file backend/.env up -d --build --wait mariadb
php backend\artisan migrate --no-interaction
```

In that terminal, start Laravel:

```powershell
php backend\artisan serve --host=127.0.0.1 --port=8000
```

Start the main site on port `5173` in another terminal:

```powershell
cd C:\Users\Dell\Downloads\kalaw_travelling\frontend
npm install
npm run dev -- --host 127.0.0.1 --port 5173
```

Start the Google sign-in app on port `5174` in a third terminal:

```powershell
cd C:\Users\Dell\Downloads\kalaw_travelling\SLO_kalawtravelling\frontend
npm install
npm run dev -- --host 127.0.0.1 --port 5174
```

If you change Laravel environment values while the server is running, stop and restart it. To clear cached Laravel configuration, run this from `backend/`:

```powershell
php artisan config:clear
```

## 4. Test Google sign-in

1. Open `http://localhost:5174/`.
2. Select **Continue with Google** and choose an account listed as a test user in Google Auth Platform.
3. Approve the requested sign-in scopes. Google should return to the SLO sign-in app with a success status, and the app should show the signed-in account.
4. Verify the customer session by opening `http://localhost:8000/api/customer/me` in the same browser. A signed-in session returns the user's ID, name, and email.

The browser flow uses `/auth/google/redirect` and `/auth/google/callback` on Laravel. The callback validates the OAuth state, exchanges the authorization code with Google, verifies the email, and starts a Laravel web session.

Google sign-in also sets Laravel's persistent remember-me cookie. It survives the regular 30-minute idle session timeout and browser restarts; the browser's cookie/site-data clearing removes it. Laravel's default remember-cookie duration is 400 days, after which the user must sign in again. Avoid using this on a shared or public computer.

## 5. Automated tests

From `backend/`, run:

```powershell
php artisan test --filter=GoogleAuthTest
```

These feature tests fake Google's token and profile responses and verify that a persistent remember cookie is issued. They require `TEST_DATABASE_URL` to point to a dedicated disposable test database; the tests reset its schema. See [the backend test setup](../docs/DEVELOPMENT.md).

## Troubleshooting

- **`redirect_uri_mismatch`**: Ensure the Google client's authorized redirect URI and `GOOGLE_REDIRECT_URI` both exactly equal `http://localhost:8000/auth/google/callback`. Do not add a trailing slash.
- **Google sign-in is not configured**: Check that the backend client ID and redirect URI are set, then run `php artisan config:clear` from `backend/` and restart Laravel.
- **The app returns an error after Google**: Check `GOOGLE_CLIENT_SECRET`, `GOOGLE_FRONTEND_URL`, database connectivity, and Laravel logs in `backend/storage/logs/laravel.log`.
- **The sign-in app cannot reach the API or restore the session**: Confirm `VITE_API_BASE_URL`, `CORS_ALLOWED_ORIGINS`, and `CORS_SUPPORTS_CREDENTIALS`; use `localhost` consistently rather than mixing it with `127.0.0.1`.

For production, use HTTPS and register the production callback URL in Google Cloud. Update the backend frontend URL and allowed origins to the deployed addresses. Keep the client secret only on the backend.
