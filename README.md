# Kalaw Travelling

[Database flow and local setup](docs/DATABASE.md) · [Table purposes and relationships](docs/DATABASE_TABLES.md) · [Schema diagram and column reference](docs/DATABASE_SCHEMA.md) · [Admin login security](docs/SECURITY.md) · [Session management](docs/SESSIONS.md)

## Sites

| Site | Source | Production URL |
| --- | --- | --- |
| Client | `frontend/` | https://kalawtravelling.com/ |
| Super-admin | `admin-dashboard/` | https://superadmin.kalawtravelling.com/login |
| Ngalin individual testing | `ngalin_kalawtravelling/frontend/` | Local development only |

The main client contains an independent copy of the Ngalin travel UI. Try changes in the Ngalin app and copy the changes you want to publish into `frontend/`. Each app has its own package lock, assets and build output.

## Project overview

### Public frontend and diagnostics

- The public React app lives in `frontend/` and builds for the root of `kalawtravelling.com`. [Public frontend](frontend/)
- The homepage footer links to `/testing/`. This page checks the Laravel API and the database connection separately. `GET /api/testing` checks the API response, and `GET /api/testing/database` runs a read-only `SELECT 1`. [Testing page](frontend/testing/index.html)
- Vite forwards local `/api/*` requests to Laravel on port `8000`. Public housing listings at `/housing` use the read-only Laravel API. The client and dashboard use same-origin API requests.

### Super-admin dashboard

- The dashboard lives in `admin-dashboard/` with its own React build and development server. The production hostname is `superadmin.kalawtravelling.com`. [Super-admin dashboard](admin-dashboard/)
- Laravel uses a dedicated session guard and CSRF protection for super-admin sign-in. It reads accounts from `kalaw_admins.super_admin`. With `APP_ENV=local`, submitting the sign-in form creates or updates the development account from `SUPER_ADMIN_USERNAME` and `SUPER_ADMIN_PASSWORD`. MariaDB stores the password hash. [Super-admin setup](admin-dashboard/README.md)
- Home Gallery, Home Stories, Trending, and Housing each define their add and edit fields in their own React component. They share the collection and editor components. [Home Gallery](admin-dashboard/src/pages/HomeGallery.jsx), [Home Stories](admin-dashboard/src/pages/HomeStories.jsx), [Trending](admin-dashboard/src/pages/Trending.jsx), [Housing](admin-dashboard/src/pages/Housing.jsx)
- Housing supports adding, editing, and removing sample listings, filtering by sale or rent, availability, and publication status, and entering property details, a map link, and photo selections. The desktop table becomes listing cards on narrow screens. Preview changes stay in the current tab and reset on reload or sign-out.

### Database

- Docker Compose builds a local MariaDB 11.8 service that listens at `127.0.0.1:3307`. A named volume holds `kalaw_db` for application data and `kalaw_admins` for super-admin accounts. [Compose configuration](compose.yaml)
- Removed SQLite from the application setup and removed the unused personal-access-token migration from fresh installs. The app uses Laravel sessions for admin sign-in.

## Run locally

For a fresh setup, create `backend/.env` from the environment template and configure the MariaDB passwords and development super-admin credentials there. Install Laravel dependencies with `composer install` from `backend/`, and generate the app key with `php artisan key:generate` if `APP_KEY` is empty. [Environment template](backend/.env.example)

From the repository root, start the database and apply migrations.

```sh
docker compose --env-file backend/.env up -d --build --wait mariadb
php backend/artisan migrate --no-interaction
```

Run each command in a separate terminal from the repository root.

```sh
php backend/artisan serve --host=127.0.0.1 --port=8000
(cd frontend && npm ci && npm run dev)
(cd admin-dashboard && npm ci && npm run dev)
# For individual testing
(cd ngalin_kalawtravelling/frontend && npm ci && npm run dev)
```

| Service | Local address |
| --- | --- |
| Public site | [http://127.0.0.1:5173/](http://127.0.0.1:5173/) |
| API and database checks | [http://127.0.0.1:5173/testing/](http://127.0.0.1:5173/testing/) |
| Super-admin sign-in | [http://127.0.0.1:3001/login](http://127.0.0.1:3001/login) |
| Ngalin testing | [http://127.0.0.1:5176/](http://127.0.0.1:5176/) |
| Laravel API | `http://127.0.0.1:8000/api/` |
| MariaDB | `127.0.0.1:3307` |

## Publish the two sites

1. Check the PHP version available for your domains. The locked Laravel production dependencies require **PHP 8.4.1 or newer**. Z.com Myanmar's shared-hosting FAQ lists PHP 8.2 as its maximum. Confirm your account supports the required version before deploying Laravel there. [Dependency lock](backend/composer.lock) · [Z.com hosting details](https://hosting.z.com/mm/en/share-hosting/)
2. In the hosting panel, give `kalawtravelling.com` and `superadmin.kalawtravelling.com` separate document roots. For example, use `/home/ACCOUNT/public_html` and `/home/ACCOUNT/superadmin_html`. Point both DNS names to the hosting destination and enable HTTPS for both.
3. Run `npm ci && npm run build` in `frontend/` and in `admin-dashboard/`. Upload the **contents** of `frontend/dist/` to the client root and the contents of `admin-dashboard/dist/` to the super-admin root. Include each build's hidden `.htaccess` and retain the account's PHP handler directives if cPanel added them. Each site's entry page is `/index.html`.
4. On a compatible PHP host, install `backend/` in a private directory outside both document roots, for example `/home/ACCOUNT/apps/kalaw/backend`. Use `composer install --no-dev --optimize-autoloader`, configure the production database connections, app key and admin account, and apply the migrations. Set `APP_ENV=production`, `APP_DEBUG=false`, `APP_URL=https://kalawtravelling.com`, `SESSION_SECURE_COOKIE=true` and `SESSION_DOMAIN=null`. The last setting keeps the admin session cookie on the admin host. [Database setup](docs/DATABASE.md) · [Admin accounts](admin-dashboard/README.md)
5. On Apache with PHP, place the following `index.php` in **each** document root. Replace the example with the absolute path to your private installation. The rewrite files send each site’s API routes and `/up` to that entry point and serve the matching React app for page links. Map `storage/` in each document root to `backend/storage/app/public/` with a host-supported symbolic link or directory alias for uploaded housing photos.

   ```php
   <?php
   require '/home/ACCOUNT/apps/kalaw/backend/public/index.php';
   ```

6. Open `https://kalawtravelling.com/`, refresh a client page such as `/dining`, and check `/testing/`. On `https://superadmin.kalawtravelling.com/`, visiting `/dashboard` in a signed-out browser should open `/login`. The super-admin session endpoints live under `/api/auth/` on the admin origin.

## Earlier verification (November 20, 2026)

- Verified fresh Docker initialization for both schemas and ran nine targeted Laravel tests covering diagnostics and super-admin access.
- Verified live super-admin sign-in, session restoration, and sign-out in the browser.
- Built and linted both React apps. Browser checks covered all four category routes, preview saves, Housing filters, and mobile listing cards.

[Database setup](docs/DATABASE.md) · [Database test setup](docs/DEVELOPMENT.md)


## For Htwin Soe ဆက်လုပ်ရန်။

- Use housing.jsx for super-admin dashboard for housing adding.
- Link housing category in super-admin to databse base using backend.
- Use database schema kalaw_db. and table housing.
- Columns must be include id,title,area,price,description.
- Another table be the housing_contact , in which , the columns be name, phonenumber, and address.
- Adding contact section must be dynamically adding in super_admin dashboard's housing component.
- Make also react frontend for client , including galleries and data from kalaw_db. Don't add map.
- ကျန်တာအဆင် ပြေသလိုလုပ်လိုက်။
-  Admin schema is only for admin logins and authentication.
- Use kalaw_db schema for get and post data between fronend and backend.

## For Shuen Lae OO ဆက်လုပ်ရန်။

- Refine the previous homepage according to last meeting . telegram ထဲက အတိုင်းလုပ် လို့ရပါတယ်။
- SLO dir ထဲမှာ  develop  လုပ်ရန်။
- Use Home.jsx , Navbar.jsx , Hero.jsx for hero-section , Trending.jsx for trending section, ကျန်တာအဆင် ပြေသလိုလုပ်ရန်။
- only front-end အရင်လုပ်ပါ။  ပုံ ေတွနဲ့ video ကို  mock data ထည့်စမ်းပါ။
-.../src/ အောက်မှာ navbar dir တခု  home_page dir တခု ေအာက်မှာ ရေးရန်။

## chank ko 

-restaurent and hotel data တွေအတွက် data ပိုင်း  analysis and handling လုပ်ရန်
