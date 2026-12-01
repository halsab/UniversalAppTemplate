# Project context

- This repository is a minimal universal Expo app for iOS, Android, and web. Follow a tracked `STACK.md` when present; otherwise use the owner's separately supplied STACK and the issue or user request for scope. Do not copy private source material into this template without permission.
- Use the user's request, linked issue, and `PRODUCT.md` (when the product has real requirements) for product goals, core scenarios, scope, and constraints. A derived product should add its own concise `PRODUCT.md` when those requirements are known; do not invent or require an empty specification here.
- Expo SDK 58, Expo Router, strict TypeScript, pnpm 10.6.3, Node 24.22.3, and CNG are the foundation. Do not commit generated `ios/` or `android/` folders.
- Use `pnpm exec expo install` for Expo SDK modules. Unistyles 3 uses its Metro integration in `metro.config.cjs` and requires a development build; Expo Go does not include it.
- App identifiers in `app.config.ts` are examples and must be replaced for a real product.
- `pnpm check` runs typecheck, lint, formatting, Expo dependency/doctor checks, and web export. Use `pnpm web` for web or `pnpm ios` / `pnpm android` for native development builds; see `README.md` for setup and command details.
- Follow `DESIGN.md` for concise UI conventions; choose product-specific components and navigation when implementing real features.
- Prefer current, SDK-matched official Expo documentation and the optional official Expo Codex plugin/Skills for Expo-specific work. `README.md` describes how to check or enable them and how to inspect a running app when the task benefits from it.
