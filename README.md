# UniversalAppTemplate

A minimal Expo foundation for iOS, Android, and web, using Expo Router, strict TypeScript, Unistyles, and pnpm.

## Requirements

- Node.js `24.22.3` (see `.node-version`)
- pnpm `10.6.3` (pinned in `package.json`)
- Xcode 26.4 or newer for iOS builds
- Android Studio/JDK for Android builds

Install and check the project:

```sh
corepack enable
pnpm install --frozen-lockfile
pnpm check
```

Start the web app with `pnpm web`. For native development, generate the CNG projects and launch a development build with `pnpm ios` or `pnpm android`. Unistyles includes native code, so Expo Go is not supported; build the development client first with `pnpm ios:build` or `pnpm android:build`.

`pnpm check` runs TypeScript, Oxlint, Oxfmt, Expo dependency validation, Expo Doctor, and a production web export. The SPA build is written to `dist/` with a PWA manifest. Configure the static host to rewrite unknown routes to `/index.html`; `public/_redirects` supplies this rule on hosts that support that file.

## Replace before shipping

Change the example bundle identifiers in `app.config.ts`, the URL scheme, app name/slug, icons, and web origin/settings to the product's values. No external services or credentials are configured.
