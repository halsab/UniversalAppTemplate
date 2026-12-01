# UI conventions

These are defaults for product work, not a component catalogue or a requirement to make every platform look alike. Build only the UI a real feature needs; keep platform differences where they improve the experience.

## Platform and layout

- **Mobile first:** start with the iOS and Android task, then adapt content to wider windows and the web. Use responsive layouts and sensible content widths rather than scaling a phone screen indefinitely.
- **Native first:** use Expo Router and ready-made `@expo/ui` controls for standard navigation and controls when their API fits the feature and target platforms. Keep their natural sizing, appearance, feedback, and accessibility behavior.
- **Product UI:** compose unique content and interactions with React Native and the existing Unistyles setup. Use the existing semantic theme tokens and adaptive light/dark themes; add tokens only for a demonstrated product need.
- **Progressive native enhancement:** use stable system capabilities where they help. Prefer system-provided Liquid Glass on iOS and Material 3, including Expressive features where available, on Android; do not imitate either platform's appearance on the other. Check the installed SDK's API availability and provide a usable fallback when needed.
- **Insets and input:** fit content around system bars, cutouts, home indicators, and the on-screen keyboard on native. On web, account for browser safe-area environment values where needed. Choose safe-area handling for the screen rather than adding a blanket wrapper.
- **Navigation:** use Expo Router routes and links. Choose tabs, stacks, and other navigation for the product flow when it exists; the starter's route is only a routing example.

## Accessibility and web

- Keep controls operable with platform assistive technology and provide clear labels, roles, focus order, and sufficiently large touch targets. Respect text scaling and reduced-motion preferences.
- On web, use semantic elements and links, visible keyboard focus, keyboard operation, and responsive layouts. Preserve browser URL and history behavior.
- Add loading, empty, error, and disabled states as required by the feature, not as speculative starter UI.

## Working style

Build small, complete feature slices that one developer can understand and maintain. Add a reusable component, platform-specific implementation, or extra tooling when a real feature justifies its cost. Avoid speculative wrappers, component libraries, UI catalogues, and design-system infrastructure. Review the rendered result on affected platforms when practical; a web export alone does not establish native behavior.
