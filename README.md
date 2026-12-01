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

## Replace before shipping

Change the example bundle identifiers in `app.config.ts`, the URL scheme, app name/slug, icons, and web origin/settings to the product's values. No external services or credentials are configured.
