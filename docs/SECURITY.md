# Super admin login security

Updated November 30, 2026.

The Kalaw Travelling admin dashboard uses React and Laravel session authentication. Laravel enforces submission limits and account cooldowns before checking credentials. React displays the server's retry information and prevents duplicate form submissions.

## Changes implemented

- Extended the existing IP limiter with configurable limits and a consistent HTTP 429 response.
- Added account failure tracking across IP addresses, a temporary cooldown, and an atomic lock around each account's credential check.
- Applied the same generic credential failure message to unknown accounts and incorrect passwords.
- Added an explicit admin permission check during sign-in and on the logout endpoint.
- Added Retry-After handling, a countdown, duplicate submission protection, and timer cleanup to the existing React login form.
- Added a /logins route that opens the existing /login page and preserves the requested dashboard destination.
- Added regression tests for throttling, successful retry, and direct access to private admin APIs.

## Authentication flow

The form accepts a username and password. It submits through the existing auth service to POST /api/auth/login. Before a write request, the API client obtains a CSRF token from GET /api/auth/csrf, sends it as X-CSRF-TOKEN, and includes session cookies. Sign-in checks the superadmin guard and the access-super-admin gate, then regenerates the session and returns the authenticated administrator. React redirects to the requested dashboard page or /dashboard. [React auth service](../admin-dashboard/src/services/auth.js) · [Session controller](../backend/app/Security/SessionController.php)

```mermaid
flowchart TD
    Form[React login form] --> CSRF[Get CSRF token]
    CSRF --> IP[POST /api/auth/login and IP limiter]
    IP --> Account[Account lock and cooldown check]
    Account --> Auth[Credential and admin permission checks]
    Auth -->|Success| Session[Regenerate session and return administrator]
    Session --> Dashboard[Dashboard redirect]
    Auth -->|Failure| Failed[Record failure and return HTTP 401]
    IP -->|Limit reached| Limited[HTTP 429 with Retry-After]
    Account -->|Cooldown or lock contention| Limited
```

The superadmin guard uses the SuperAdmin model and its dedicated database connection. Authorization checks the model's dashboard permission. The development account is synchronized from environment configuration when APP_ENV is local. [Guard configuration](../backend/config/auth.php) · [SuperAdmin model](../backend/app/Security/SuperAdmin.php) · [Development account](../backend/app/Security/DevelopmentAccount.php)

## Session lifetime and logout

The session reference covers the current flow and provides a format for additional session management. [Session management](SESSIONS.md)

SESSION_LIFETIME is set to 30 minutes in the active backend environment, environment template, and default session configuration. This is the Laravel idle timeout and applies to the backend's sessions, including super-admin sessions. Requests that use the session refresh its lifetime. Activity is measured through those server requests. [Session configuration](../backend/config/session.php)

The current file driver stores session data in backend/storage/framework/sessions. The browser receives an encrypted HttpOnly session cookie with SameSite set to lax and sends it with API requests. JavaScript uses credentials set to include when calling the API.

Successful sign-in regenerates the session ID and CSRF token. Protected API requests check the superadmin session guard and admin permission. After 30 minutes without a session-backed request, Laravel expires the session. The next protected API request is denied, and React clears the user state and returns to sign-in when it receives the session-expired response. Reloading the dashboard also checks the current session. [Session controller](../backend/app/Security/SessionController.php) · [React API client](../admin-dashboard/src/services/api.js) · [Dashboard session state](../admin-dashboard/src/App.jsx)

The dashboard detects server expiry through API requests and session checks. Logout explicitly ends the superadmin guard session, invalidates stored session data, and regenerates the CSRF token. [Laravel session documentation](https://laravel.com/docs/13.x/session)

## Server enforced limits

### Submissions from one IP

The named super-admin-login limiter permits five submissions per minute from an IP by default. Successful sign-ins and submissions that fail validation also consume this allowance. Further submissions receive HTTP 429 and a Retry-After header until the window expires. [Limiter registration](../backend/app/Providers/AppServiceProvider.php)

### Failures for one account

Usernames are normalized to lowercase before account tracking. Counters use a SHA-256 hash of the normalized username in their cache keys. Failures for that account accumulate across IP addresses.

Five failed credential checks within a five-minute window start a 60-second cooldown. The fifth failed check returns the generic HTTP 401 response and starts the cooldown. Subsequent credential checks receive HTTP 429 until it expires, including requests that contain the correct password. Blocked requests keep the original cooldown expiry.

A successful sign-in clears earlier account failures. Failure history also expires when its configured window ends. Unknown accounts receive the same tracking, cooldown, and error messages as existing accounts. [Account limiter](../backend/app/Security/LoginRateLimiter.php)

### Concurrent requests

An atomic cache lock serializes credential checks for the same normalized account. The lock is released after each attempt and has a 30-second lease. A request that encounters an active account lock receives HTTP 429 with Retry-After set to one second.

The limiter and its locks use the configured Laravel limiter cache store, falling back to the default cache store. That store must support atomic locks. The current local configuration uses the file cache. Multiple Laravel instances require a shared cache for counters and locks to apply across those instances. [Cache configuration](../backend/config/cache.php) · [Account lock implementation](../backend/app/Security/LoginRateLimiter.php)

## Responses and frontend behavior

| Condition | Server response | Login form behavior |
| --- | --- | --- |
| Successful login | HTTP 200 with username and role | Completes the existing dashboard redirect and session handling |
| Unknown account or incorrect password | HTTP 401 with `Invalid email or password.` | Shows `Invalid email or password.` |
| Credential validation failure | HTTP 422 | Shows `Invalid email or password.` |
| IP limit, account cooldown, or account lock contention | HTTP 429 with `Too many login attempts. Please try again shortly.` and Retry-After | Shows the same message and a countdown when the header supplies a future retry time |
| Invalid or expired CSRF token | HTTP 419 | Shows the existing session-expired sign-in message |

The form disables submission while a request is pending. A request ref also rejects duplicate submit events before React renders the disabled button. During a countdown, the submit handler and button both block another attempt. When the countdown expires, the user can submit manually.

The API client parses Retry-After as seconds or an HTTP date. A 429 response without usable retry information shows the rate-limit message and allows a manual retry. The countdown interval stops at expiry and is cleared when the component unmounts. [Login component](../admin-dashboard/src/pages/LoginPage.jsx) · [API client](../admin-dashboard/src/services/api.js)

## Private admin API access

Each endpoint below requires both auth:superadmin and can:access-super-admin. The web middleware supplies the session and CSRF checks. The authorization applies when an API client calls these URLs directly. [API routes](../backend/routes/api.php)

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | /api/auth/me | Restore the current administrator session |
| POST | /api/auth/logout | End the administrator session |
| GET | /api/admin/overview | Read admin visitor analytics |
| POST | /api/admin/housing | Create a housing listing |
| PUT | /api/admin/housing/{housing} | Update a housing listing |
| DELETE | /api/admin/housing/{housing} | Delete a housing listing |

A missing super-admin session receives HTTP 401. An authenticated identity that fails the admin gate receives HTTP 403. Regular web-user sessions fail the super-admin guard. State-changing requests with invalid CSRF tokens can receive HTTP 419 before the authentication check.

GET /api/auth/csrf and POST /api/auth/login provide the entry points for signing in. Public housing reads use GET /api/housing and GET /api/housing/{housing}.

## Configuration

The following variables belong in backend/.env. Login-limit values are converted to integers and clamped to at least one. SESSION_LIFETIME controls the Laravel session idle timeout. [Configuration](../backend/config/superadmin.php) · [Environment template](../backend/.env.example)

| Variable | Default | Meaning |
| --- | --- | --- |
| SESSION_LIFETIME | 30 | Idle lifetime of Laravel sessions in minutes |
| SUPER_ADMIN_LOGIN_PER_IP_PER_MINUTE | 5 | Submissions from one IP per minute |
| SUPER_ADMIN_LOGIN_ACCOUNT_MAX_FAILURES | 5 | Account failures that start a cooldown |
| SUPER_ADMIN_LOGIN_ACCOUNT_WINDOW_SECONDS | 300 | Window for accumulating account failures |
| SUPER_ADMIN_LOGIN_ACCOUNT_COOLDOWN_SECONDS | 60 | Account cooldown duration |

```dotenv
SESSION_LIFETIME=30
SUPER_ADMIN_LOGIN_PER_IP_PER_MINUTE=5
SUPER_ADMIN_LOGIN_ACCOUNT_MAX_FAILURES=5
SUPER_ADMIN_LOGIN_ACCOUNT_WINDOW_SECONDS=300
SUPER_ADMIN_LOGIN_ACCOUNT_COOLDOWN_SECONDS=60
```

Deployments that cache Laravel configuration need to refresh that cache after updating environment values.

## Security directory

The authentication classes live in backend/app/Security and use the App\Security namespace.

```text
backend/app/Security/
  DevelopmentAccount.php   Local development account synchronization
  LoginRateLimiter.php     Account failure tracking, cooldowns, and locks
  SessionController.php    CSRF tokens, sign-in, session restoration, and sign-out
  SuperAdmin.php           Admin account model and dashboard permission
```

Laravel loads the account model through config/auth.php. Routes import the session controller, and AppServiceProvider registers the gate and IP limiter using the Security classes.

## Implementation files

| File | Change |
| --- | --- |
| [admin-dashboard/src/pages/LoginPage.jsx](../admin-dashboard/src/pages/LoginPage.jsx) | Generic error messages, request guard, countdown, and timer cleanup |
| [admin-dashboard/src/services/api.js](../admin-dashboard/src/services/api.js) | Preserve and parse Retry-After in API errors |
| [admin-dashboard/src/App.jsx](../admin-dashboard/src/App.jsx) | Add the /logins alias |
| [backend/app/Providers/AppServiceProvider.php](../backend/app/Providers/AppServiceProvider.php) | Configure the existing IP limiter and its 429 response |
| [backend/app/Security/LoginRateLimiter.php](../backend/app/Security/LoginRateLimiter.php) | Track account failures, enforce cooldowns, and coordinate concurrent attempts |
| [backend/app/Security/SessionController.php](../backend/app/Security/SessionController.php) | Apply account throttling, generic failures, and the login permission check |
| [backend/app/Security/DevelopmentAccount.php](../backend/app/Security/DevelopmentAccount.php) | Group local account synchronization under the Security namespace |
| [backend/app/Security/SuperAdmin.php](../backend/app/Security/SuperAdmin.php) | Group the admin account model and dashboard permission under Security |
| [backend/config/auth.php](../backend/config/auth.php) | Resolve the superadmin provider through the relocated model |
| [backend/config/session.php](../backend/config/session.php) | Set the default idle session lifetime to 30 minutes |
| [backend/config/superadmin.php](../backend/config/superadmin.php) | Read login protection settings |
| [backend/.env.example](../backend/.env.example) | Document default environment settings |
| [backend/routes/api.php](../backend/routes/api.php) | Require the admin gate on logout alongside its session guard |
| [backend/tests/Feature/SuperAdminTest.php](../backend/tests/Feature/SuperAdminTest.php) | Cover login protection, session expiry, and direct API authorization |
| [backend/tests/Feature/HomeTrafficTest.php](../backend/tests/Feature/HomeTrafficTest.php) | Use the relocated admin model in analytics authorization tests |
| [admin-dashboard/README.md](../admin-dashboard/README.md) | Explain configuration and login behavior |

## Verification results

Verification was completed on November 30, 2026.

| Check | Result |
| --- | --- |
| Authentication and admin analytics regression suites | 37 tests passed with 232 assertions against a disposable MariaDB database |
| Successful login, session restoration, and logout | Passed in Laravel tests and live HTTP checks through the admin API proxy |
| Session idle expiry and renewal | File-backed request tests passed for renewal at 29 idle minutes, rejection after 30 idle minutes, and logout invalidation |
| Live session cookie | Confirmed Max-Age of 1800 seconds, HttpOnly, and SameSite lax |
| Dashboard session expiry handling | DOM checks confirmed that a private API HTTP 401 clears the user state and redirects to sign-in |
| Invalid credentials and generic errors | Passed for existing and unknown accounts |
| IP limiting and Retry-After | Live requests received HTTP 429 and a retry delay |
| Retry after cooldown | Live sign-in succeeded after the server's retry delay expired |
| Account failures across IPs | Passed with different request IPs and username case variants |
| Direct private API requests | Signed-out and regular-user sessions were denied across all six private endpoints |
| Admin permission independent of the guard | All six endpoints rejected a regular user placed into the superadmin guard during tests |
| React submission and countdown behavior | Passed DOM checks for duplicates, exact messages, expiry, manual retry, and unmount cleanup |
| React routing and session handling | Passed DOM checks for /logins, the requested dashboard redirect, and session restoration |
| Frontend lint and production build | Passed |
| PHP formatting and focused static analysis | Passed for the changed Laravel files, with a 512 MB analysis memory limit |
| Full backend test suite | The recorded run had 40 passes and one welcome-page failure caused by missing backend/public/build/manifest.json |
| Project-wide static analysis | Reported issues in unchanged Housing code and backend/config/sanctum.php |

React interaction verification used DOM simulation. Visual browser review remains unverified. Disposable test databases and their database users were removed after the test runs.

### Repeat the focused checks

Set TEST_DATABASE_URL in the test process environment to a dedicated disposable database before running the database-backed suite. The tests reset that database's schema. [Database test setup](DEVELOPMENT.md)

From backend/, run the focused authentication suite.

```sh
php artisan test tests/Feature/SuperAdminTest.php
```

From admin-dashboard/, run the existing frontend checks.

```sh
npm run lint
npm run build
```
