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

## Project context

Codex reads this repository's `AGENTS.md` for its shared project context. It points to `DESIGN.md` for UI conventions and to a tracked `STACK.md` when one exists. Product goals and feature requirements come from the task, linked issue, and—once a derived product has real requirements—its own concise `PRODUCT.md` covering goals, core scenarios, scope, and constraints. Add that file when there is actual product context to capture; this starter intentionally has no blank product specification. The owner's STACK may be supplied separately and should not be copied here if it is private.

## Development and checks

`pnpm check` runs TypeScript, Oxlint, Oxfmt, Expo dependency validation, Expo Doctor, and a production web export. Use `pnpm web` for the web development server, or `pnpm ios` / `pnpm android` to generate the CNG native project and launch a development build. `pnpm ios:build` and `pnpm android:build` use the same Expo native run commands. Unistyles includes native code, so Expo Go is not supported; build the development client first.

Choose additional verification for the changed behavior. A web browser and its developer tools, or Playwright when available and useful, can inspect web behavior. For a running native app, Expo's [agent-device guide](https://docs.expo.dev/agents/agent-device/) describes optional device inspection from an agent terminal. It works with a development build or Expo Go and does not add a package to the app. When needed, install the CLI with `pnpm add -g agent-device@latest`, then check readiness with `agent-device doctor` and read the installed version's `agent-device help workflow`. It requires local platform tools for local simulators/emulators, or a separately configured remote device environment. This is task-selected tooling, not a required project setup or test suite.

## Expo knowledge for Codex

Use the current [Expo documentation for Codex](https://docs.expo.dev/agents/codex/) and [official Expo Skills](https://docs.expo.dev/skills/) for Expo-specific work. The official Expo Codex plugin provides Expo Skills and connects the Expo MCP Server for current documentation and Expo Services context. Check whether it is available in Codex's `/plugins` interface or with `codex plugin list`. If it is not installed and it would help, install it with `codex plugin add expo2@openai-curated-remote`; connecting an Expo account is a separate, user-directed step. Do not add a second MCP setup when the plugin already provides it. The plugin and Expo account connection are optional; use the official docs directly when they are unavailable.

The SPA build is written to `dist/` with a PWA manifest. Configure the static host to rewrite unknown routes to `/index.html`; `public/_redirects` supplies this rule on hosts that support that file.

## Build and distribute a derived app

This template is not linked to an Expo project, store listing, signing account, or hosting provider. Before building a product, replace the example app name, slug, URL scheme, iOS bundle identifier, Android package, icons, and web settings in `app.config.ts`. Keep the identifiers unique and stable after the first store release.

### Native builds

`eas.json` uses Expo's standard [development, preview, and production profiles](https://docs.expo.dev/build/eas-json/). From the project root, after installing dependencies:

```sh
# Optional: authenticate and associate this product with an Expo project.
npx --yes eas-cli@latest login
npx --yes eas-cli@latest init

# Internal preview: Android APK and iOS device build.
npx --yes eas-cli@latest build --platform all --profile preview

# Store artifacts: Android AAB and iOS App Store build.
npx --yes eas-cli@latest build --platform all --profile production
```

`init` creates or links an EAS project and updates the app config with its project ID; do this only for a derived product that will use EAS. The development profile includes `expo-dev-client` and is for development distribution, not store submission. `pnpm ios` builds/runs locally for an iOS Simulator on macOS with Xcode; it does not create a signed device or App Store build. A signed iOS device/store build needs Apple signing credentials. Android preview APKs install directly on a device or emulator; Google Play store delivery uses the production AAB.

For local native work, use the existing `pnpm ios` and `pnpm android` commands. To produce a local release, run `pnpm exec expo prebuild` and build the generated projects in Xcode or Android Studio; `ios/` and `android/` remain generated and ignored. EAS also supports one-platform-at-a-time local builds:

```sh
npx --yes eas-cli@latest build --platform ios --profile production --local
npx --yes eas-cli@latest build --platform android --profile production --local
```

EAS [`--local`](https://docs.expo.dev/build-reference/local-builds/) requires Node.js, pnpm, an authenticated Expo account, and an existing EAS project; it can download EAS-managed credentials. iOS additionally needs macOS, Xcode, fastlane, and CocoaPods; Android needs the Android SDK and NDK. It does not use cloud build minutes, but it still depends on EAS for project lookup and, when selected, managed credentials. Keep local signing credentials private. For a fully local path, build/sign the generated native projects directly with Xcode or Android Studio instead.

EAS-managed signing is convenient but ties credential storage to Expo. During the first product build, choose managed credentials or configure local signing; never commit certificates, keys, service-account files, or `.env` secrets. EAS Build does not publish an app. Optional uploads can be started explicitly after reviewing the selected artifact and destination:

```sh
npx --yes eas-cli@latest submit --platform ios
npx --yes eas-cli@latest submit --platform android
```

Submission uploads a build to App Store Connect or Google Play Console; it does not complete store review or publicly release the app. The store consoles still need product metadata, privacy details, screenshots, and a deliberate release action. Apple App Store distribution and TestFlight require an [Apple Developer Program membership](https://developer.apple.com/programs/) (currently USD 99/year, with regional pricing). [Google Play developer registration](https://support.google.com/googleplay/android-developer/answer/6112435) currently costs USD 25 once. A [free Apple developer account](https://developer.apple.com/support/compare-memberships/) can run apps from Xcode on personal devices with limits, but does not replace store membership.

The EAS Free plan currently costs USD 0/month and includes 15 Android and 15 iOS cloud builds per month, with a low-priority queue. Quotas and plan terms change; verify [current Expo pricing](https://expo.dev/pricing) before relying on them. If a cloud quota is exhausted, use `eas build --local` or native Xcode/Android Studio builds. No cloud build, paid plan, account, or store operation is required by this template.

The app version in `app.config.ts` is the user-facing release version. With `appVersionSource: "local"`, iOS `buildNumber` and Android `versionCode` are the build-number source of truth in Git; increment each platform's number for every uploaded build and commit the change before building. EAS does not keep a separate remote counter or modify these values. This keeps local and EAS builds aligned, at the cost of manually tracking each platform's next build number. See Expo's [version management guide](https://docs.expo.dev/build-reference/app-versions/) when changing this convention.

### Web builds

```sh
pnpm web:export
```

Upload the generated `dist/` directory to any static HTTPS host and connect a domain you control. Configure unknown paths to serve `/index.html` so direct links and browser refresh work; `public/_redirects` already provides this fallback on hosts that support that file. Hosting is intentionally unconfigured and can be moved without changing the app build.

## Replace before shipping

Change the example bundle identifiers in `app.config.ts`, the URL scheme, app name/slug, icons, and web origin/settings to the product's values. No external services or credentials are configured.
