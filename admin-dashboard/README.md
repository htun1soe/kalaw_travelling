# Kalaw Travelling super-admin dashboard

A standalone React and Vite app for the home gallery, home stories, trending stories, and housing listings. It has its own dependencies and can be installed and built independently of the public site.

## Set up a development super-admin

Configure the local database and app key in `backend/.env`, then apply the migrations with `php backend/artisan migrate` from the repository root. The migrations create `super_admin` in the `kalaw_admins` schema. [Database setup](../docs/DATABASE.md)

With `APP_ENV=local`, set `SUPER_ADMIN_USERNAME` and `SUPER_ADMIN_PASSWORD` in `backend/.env`. Use letters, digits, underscores, or hyphens for the username and at least 12 characters for the password. Laravel creates or updates the development account when a sign-in is submitted and stores the password hash. Changing these values updates the same row on the next sign-in attempt. Production uses separately provisioned accounts in `super_admin` through the same guard.

## Run locally

Start Laravel on `127.0.0.1:8000` with `php artisan serve --host=127.0.0.1 --port=8000` from `backend/`. Use Node.js 22.12 or newer and run the following from the repository root.

```sh
cd admin-dashboard
npm ci
npm run dev
```

Open **http://127.0.0.1:3001** and enter the development username and password from `backend/.env`. The Overview shows recorded public home visits. Choose Daily for hourly counts, Monthly for daily counts, or Yearly for monthly counts. Use the arrows or date field to inspect an earlier period in Myanmar time. Sample collection edits reset on reload or sign-out.

The login page uses a photograph of Pangetkon in the Shan Hills, © Vyacheslav Argenberg / [Vascoplanet](http://www.vascoplanet.com/). The bundled image was resized and converted to WebP and is cropped to fit the screen. [Original photograph](https://commons.wikimedia.org/wiki/File:Pangetkon,_Shan_Hills,_Myanmar,_Landscape_with_a_tree_amidst_green_hills,_remote_location_in_rural_Myanmar_near_Kalaw_village.jpg) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

To demo sample screens without an account, start the development server with `VITE_AUTH_MODE=preview npm run dev` and choose **Preview dashboard**. Production builds require super-admin sign-in.

## Build and check

```sh
npm run lint
npm run build
npm run preview
```

Deploy the contents of `admin-dashboard/dist/` to the document root for `superadmin.kalawtravelling.com`. The included Apache rules serve `/login`, `/logins` and `/dashboard/*`, and forward `/api/*` to the Laravel entry point on the same origin. The visitor housing pages live on `kalawtravelling.com/housing`. The admin editor remains at `/dashboard/housing`. [Production setup](../README.md#publish-the-two-sites)

## Session API

The Laravel session expires after 30 idle minutes through SESSION_LIFETIME=30. Requests that use the session renew that timeout. On the next private API request after expiry, the dashboard returns to sign-in. Successful login rotates the session ID, and logout invalidates the session. [Session management](../docs/SESSIONS.md)

The browser uses same-origin `/api` requests. Vite proxies them to `API_PROXY_TARGET` during development, defaulting to `http://127.0.0.1:8000`. The dashboard sends session cookies and the `X-CSRF-TOKEN` header for writes. [Vite config](vite.config.js), [API client](src/services/api.js).

| Endpoint | Expected response |
| --- | --- |
| `GET /api/auth/csrf` | `200` with `{ "token": "…" }` |
| `POST /api/auth/login` with `{ "username": "…", "password": "…" }` | `200` with `{ "username": "…", "role": "super_admin" }` and a session cookie |
| `GET /api/auth/me` | `200` with the same user object, `401` for a missing session, or `403` for an account without super-admin access |
| `POST /api/auth/logout` | `204` after ending the session |

Use `auth:superadmin` and `can:access-super-admin` for future dashboard-only API routes. For venue-scoped actions, use Laravel policies that check the user's restaurant or hotel assignments. Super-admins pass these policy checks across the app.

## Login attempt protection

[Security implementation and verification](../docs/SECURITY.md)

The login form at /login also opens through /logins. It posts username and password to POST /api/auth/login through the existing session and CSRF flow.

Laravel limits all login submissions to five per minute per IP. Five failed attempts for one normalized username within five minutes start a 60-second account cooldown across IPs. Unknown usernames and incorrect passwords receive the same failure message. A successful sign-in clears the account's failure history. Blocked requests return HTTP 429 with Retry-After. Requests during a cooldown keep its original expiry.

Configure these values in backend/.env, then refresh Laravel's configuration cache when configuration caching is used.

```dotenv
SUPER_ADMIN_LOGIN_PER_IP_PER_MINUTE=5
SUPER_ADMIN_LOGIN_ACCOUNT_MAX_FAILURES=5
SUPER_ADMIN_LOGIN_ACCOUNT_WINDOW_SECONDS=300
SUPER_ADMIN_LOGIN_ACCOUNT_COOLDOWN_SECONDS=60
```

The limiter uses Laravel's configured cache and atomic account locks. Deployments with multiple Laravel instances need a shared cache store for cross-instance counters and locks.

The form disables submission while a request is pending or a server-specified countdown is active. When the countdown expires, the user can submit again manually. Laravel enforces the limits for direct API requests as well.

Private session and admin APIs require both auth:superadmin and can:access-super-admin. The CSRF and credential-check endpoints provide the entry points for a signed-out user.
