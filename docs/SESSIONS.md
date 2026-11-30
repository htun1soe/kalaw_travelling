# Session management

Updated November 30, 2026.

Kalaw Travelling uses Laravel sessions for the React super-admin dashboard. The current implementation has a 30-minute idle lifetime, session renewal through server requests, session rotation at sign-in, and invalidation at logout. Additional session flows can be recorded in the future session management section below.

## Current session flow

| Area | Current implementation |
| --- | --- |
| Account type | Super-admin dashboard account |
| Sign-in page | /login, also available through the /logins alias |
| Laravel guard | superadmin |
| Account model | `App\Security\SuperAdmin` |
| Admin permission | access-super-admin |
| Storage | File sessions in backend/storage/framework/sessions |
| Idle lifetime | 30 minutes through SESSION_LIFETIME=30 |
| Browser transport | Encrypted HttpOnly session cookie |
| React session state | Current user held in App state and restored through GET /api/auth/me |

The session lifetime setting applies to sessions managed by this Laravel backend, including the admin session. Idle time is measured between requests that use Laravel's session middleware. The next request renews a valid session's lifetime. [Session configuration](../backend/config/session.php) · [Authentication configuration](../backend/config/auth.php)

## Login and session restoration

1. React obtains a CSRF token from GET /api/auth/csrf before submitting credentials.
2. The API client sends POST /api/auth/login with the username, password, session cookie, and X-CSRF-TOKEN header.
3. Laravel applies the IP limiter and account cooldown, then checks the superadmin guard and admin permission.
4. Successful sign-in regenerates the session ID and CSRF token and returns the administrator's username and role.
5. React stores the current user in App state and redirects to the requested dashboard page or /dashboard.
6. When the dashboard loads again, React calls GET /api/auth/me to restore the current user from the server session.

The API client uses credentials set to include and obtains a fresh CSRF token before each write. That token flow also handles the token rotation caused by sign-in. [Session controller](../backend/app/Security/SessionController.php) · [React auth service](../admin-dashboard/src/services/auth.js) · [React API client](../admin-dashboard/src/services/api.js)

## Idle expiry and renewal

SESSION_LIFETIME=30 gives the session a 30-minute idle lifetime. A valid request handled by Laravel's session middleware refreshes the stored session activity and cookie expiry.

After more than 30 idle minutes, the file-session handler stops restoring the expired session data. A subsequent private admin API request requires a new sign-in. The browser's session cookie is issued with a lifetime of 1800 seconds and is renewed by session-backed requests.

When the startup session check returns HTTP 401, React renders the sign-in page. An HTTP 401 from another private API dispatches admin:session-expired, switches React to its anonymous state, and redirects to /login. That event also shows “Your session has ended. Please sign in again.” [Dashboard session state](../admin-dashboard/src/App.jsx) · [API expiry handling](../admin-dashboard/src/services/api.js)

## Logout and access control

POST /api/auth/logout ends authentication through the superadmin guard, invalidates the session data, and regenerates the CSRF token. React then clears its current user and shows the sign-in page.

Private session and admin API routes require both auth:superadmin and can:access-super-admin. Those checks run for direct API calls as well as requests from the dashboard. [Session controller](../backend/app/Security/SessionController.php) · [API routes](../backend/routes/api.php)

| Method | Endpoint | Session role |
| --- | --- | --- |
| GET | /api/auth/csrf | Obtain the CSRF token for the current session |
| POST | /api/auth/login | Authenticate and rotate the session |
| GET | /api/auth/me | Return the signed-in administrator |
| POST | /api/auth/logout | Invalidate the administrator session |

## Cookie and storage settings

The current file driver keeps session data on the server. Laravel's web middleware encrypts the session ID cookie. The browser sends that cookie with API requests, and HttpOnly restricts JavaScript access to its value.

SESSION_ENCRYPT controls encryption of the stored session payload. The current value is false. Session data uses the JSON serialization configured in Laravel. [Session configuration](../backend/config/session.php)

| Setting | Current value or configuration source | Effect |
| --- | --- | --- |
| SESSION_DRIVER | file in backend/.env | Persist session data under backend/storage/framework/sessions |
| SESSION_LIFETIME | 30 in backend/.env, backend/.env.example, and the Laravel default | Set idle lifetime in minutes |
| SESSION_EXPIRE_ON_CLOSE | false through the Laravel default | Give the cookie its configured expiry time |
| SESSION_HTTP_ONLY | true through the Laravel default | Restrict JavaScript access to the cookie |
| SESSION_SAME_SITE | lax through the Laravel default | Apply the configured browser cross-site cookie policy |
| SESSION_SECURE_COOKIE | Supplied by the deployment environment | Control HTTPS-only cookie delivery |
| SESSION_ENCRYPT | false in backend/.env | Control encryption of the stored payload |
| session.serialization | json in backend/config/session.php | Serialize session data as JSON |

The active local setup includes the following settings.

```dotenv
SESSION_DRIVER=file
SESSION_LIFETIME=30
SESSION_ENCRYPT=false
```

The admin deployment instructions configure SESSION_SECURE_COOKIE=true for its HTTPS origin. Deployments that cache Laravel configuration refresh that cache after changing environment values. [Admin deployment setup](../admin-dashboard/README.md) · [Environment template](../backend/.env.example)

## Frontend responses

| Response | Current handling |
| --- | --- |
| HTTP 200 from /api/auth/me | Restore the administrator in React state |
| HTTP 401 from /api/auth/me during startup | Render sign-in through the existing route handling |
| HTTP 403 during the startup session check | Request a super-admin sign-in |
| HTTP 401 from another private API | Dispatch admin:session-expired, clear React session state, and redirect to sign-in |
| HTTP 401 from /api/auth/login | Show the generic invalid-credentials message |
| HTTP 419 | Return the CSRF error to the caller. The login page shows its session-expired sign-in message |
| HTTP 429 during sign-in | Show the login-attempt message and use Retry-After for the form countdown |

[Dashboard routes and session state](../admin-dashboard/src/App.jsx) · [Auth service](../admin-dashboard/src/services/auth.js) · [API response handling](../admin-dashboard/src/services/api.js) · [Login feedback](../admin-dashboard/src/pages/LoginPage.jsx)

## Implementation files

| File | Responsibility |
| --- | --- |
| [backend/config/session.php](../backend/config/session.php) | Storage, lifetime, serialization, and cookie settings |
| [backend/config/auth.php](../backend/config/auth.php) | Session guard and user-provider mapping |
| [backend/app/Security/SessionController.php](../backend/app/Security/SessionController.php) | CSRF, sign-in, current session, and logout endpoints |
| [backend/app/Security/SuperAdmin.php](../backend/app/Security/SuperAdmin.php) | Administrator account and dashboard permission |
| [backend/routes/api.php](../backend/routes/api.php) | Session middleware and private API access checks |
| [admin-dashboard/src/App.jsx](../admin-dashboard/src/App.jsx) | Session restoration, current user, expiry notice, and redirects |
| [admin-dashboard/src/services/auth.js](../admin-dashboard/src/services/auth.js) | Sign-in, sign-out, and current-user requests |
| [admin-dashboard/src/services/api.js](../admin-dashboard/src/services/api.js) | Cookies, CSRF headers, and session-expired events |
| [backend/tests/Feature/SuperAdminTest.php](../backend/tests/Feature/SuperAdminTest.php) | Session rotation, idle renewal, expiry, logout, and authorization checks |

Login throttling and account cooldown details are recorded in the security document. [Admin login security](SECURITY.md)

## Verification record

The following results were recorded on November 30, 2026.

| Check | Result |
| --- | --- |
| Authentication and admin analytics regression suites | 37 tests passed with 232 assertions in a disposable MariaDB database |
| Idle renewal | A file-backed session remained valid at 29 idle minutes and its activity timestamp renewed after the request |
| Idle expiry | A request using a session file older than 30 minutes was rejected |
| Login rotation | Session ID and CSRF token changed after successful sign-in |
| Logout | Session invalidation, token regeneration, and subsequent access rejection passed |
| Live cookie | Confirmed Max-Age=1800, HttpOnly, and SameSite=lax |
| React expiry response | DOM checks confirmed that a private API HTTP 401 clears the user and redirects to sign-in |
| Formatting | Passed for the session configuration and regression test |
| Focused static analysis | Passed for the session configuration |

The expiry regression check uses isolated session files with controlled activity timestamps. React interaction checks use DOM simulation. Visual browser review remains unverified. Related project-wide verification findings are recorded in the security document. [Security verification results](SECURITY.md#verification-results)

To repeat the database-backed checks, configure TEST_DATABASE_URL in the test process for a dedicated disposable database, then run the following from backend/. The tests reset that database's schema. [Database test setup](DEVELOPMENT.md)

```sh
php artisan test tests/Feature/SuperAdminTest.php tests/Feature/HomeTrafficTest.php
```

## Future session management

Add a subsection for each additional session flow as it is designed or implemented. The following fields provide a consistent format for future entries.

| Field | Details to record |
| --- | --- |
| Flow name and purpose | The account type or user journey served by the session |
| Implementation status | The current stage and date |
| Guard and account model | The Laravel guard, provider, and model used |
| Entry and private endpoints | The sign-in, restoration, logout, and protected API routes |
| Storage and client transport | Where session state is stored and how the client sends its identifier |
| Lifetime and renewal | Idle duration, any absolute duration, and events that refresh the session |
| Rotation and invalidation | Events that change the identifier or end the session |
| Frontend behavior | Loading, restoration, expiry, error, and redirect handling |
| Implementation files | Relative links to the responsible code and configuration |
| Verification | Test coverage, observed results, date, and any remaining verification gaps |
