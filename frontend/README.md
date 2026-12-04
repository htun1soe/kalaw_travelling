# Kalaw Travelling client

This React app serves the visitor homepage and travel pages at the root of `kalawtravelling.com`. The Explore cards, Trending Gallery, catalogs and assets live in `src/features/kalaw-ui/`. The separate Ngalin copy is available for individual testing on port 5176.

## Local development

Run these commands in `frontend/`.

```sh
npm ci
npm run dev
```

Open the public homepage on port 5173. For housing, homepage traffic and the diagnostics page, start Laravel at `127.0.0.1:8000`. Vite forwards public API and uploaded image requests there. Set `API_PROXY_TARGET` to use a different local backend. [Homepage](http://127.0.0.1:5173/) · [Housing](http://127.0.0.1:5173/housing) · [Diagnostics](http://127.0.0.1:5173/testing/)

The travel catalog currently uses the bundled data. Customer sign-in, registration and booking submissions depend on the API callbacks documented in the component reference. [Component and API reference](src/features/kalaw-ui/read.md)

## Build

After editing Tailwind classes or the theme source, regenerate the scoped stylesheet with `npm run build:styles`. Run `npm run build` to create `dist/index.html`, `dist/testing/index.html` and the client assets. Publish this build to the client document root. [Domain and Laravel setup](../README.md#publish-the-two-sites)

For a cPanel account preview, use the account path as the build base. For example, run `CLIENT_BASE_PATH=/~ACCOUNT/ npm run build` with your hosting username in place of `ACCOUNT`. Extract the contents of `dist/` directly into `public_html/`. Use the same setting to preview that layout locally. When publishing at the root of a domain, run `npm run build`.
