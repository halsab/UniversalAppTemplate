# Project context

- This repository is a minimal universal Expo app for iOS, Android, and web. Follow a tracked `STACK.md` when present and the issue or user request for scope. The owner's STACK V1.3 may be supplied separately; do not copy private source material into this template without permission.
- Expo SDK 58, Expo Router, strict TypeScript, pnpm 10.6.3, Node 24.22.3, and CNG are the foundation. Do not commit generated `ios/` or `android/` folders.
- Use `pnpm exec expo install` for Expo SDK modules. Unistyles 3 uses its Metro integration in `metro.config.cjs` and requires a development build; Expo Go does not include it.
- App identifiers in `app.config.ts` are examples and must be replaced for a real product.
- `pnpm check` runs typecheck, lint, formatting, Expo dependency/doctor checks, and web export.
- Follow `DESIGN.md` for concise UI conventions; choose product-specific components and navigation when implementing real features.
