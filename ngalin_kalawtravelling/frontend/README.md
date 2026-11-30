# Ngalin Kalaw frontend

A self-contained React and Vite app. Run commands from this directory.

```sh
npm ci
npm run dev
```

Open [http://127.0.0.1:5176/](http://127.0.0.1:5176/). The fixed port identifies this app when several frontends are running.

```text
src/
  App.jsx                 Site entry point
  main.jsx                React bootstrap
  index.css               App-wide browser defaults
  features/kalaw-ui/
    KalawSite.jsx         Providers, layout, overlays, and page assembly
    KalawView.jsx         URL-to-page selection
    components/           Shared UI grouped by purpose
    pages/                Complete pages and catalogs
    providers/            UI state and API callbacks
    navigation/           Links and browser navigation
    data/                 Sample catalog and content
    i18n/                 English and Myanmar translations
    assets/               Bundled images and videos
    styles/               Tailwind source and CSS build script
    styles.css            Compiled styles scoped to .kalaw-ui
    utils/                Class and route helpers
    index.js              Component exports
```

All UI dependencies are installed through this app's package.json. Import the feature with `./features/kalaw-ui/index.js` and its compiled stylesheet once in App.jsx.

The app runs with the bundled sample catalog. Authentication, bookings, reviews, and remote data changes require API callbacks passed to KalawSite. [UI integration details](src/features/kalaw-ui/read.md)

Language, guest favorites, and trip plans are saved in browser storage using the `ngalin-kalaw` prefix.

## Build

```sh
npm run build
npm run preview -- --host 127.0.0.1
```

The production files are written to dist/. Configure the production host to serve index.html for page routes such as /stays and /experiences.

After changing Tailwind utility classes or the theme source, regenerate the scoped CSS before building.

```sh
npm run build:styles
npm run build
```
