# Foundation acceptance and iOS dependency audit

Status as of 1 December 2026. This report uses the owner-provided STACK V1.3 as technical input; the full document is not copied into this repository.

## Changes

- CI now installs the pinned pnpm 10.6.3 before `setup-node` configures the pnpm cache. Both actions remain pinned to commit SHAs.
- `.npmrc` explicitly selects pnpm's isolated linker, which was already the effective layout in the installed workspace.
- `.gitignore` excludes local `.env` files while allowing a checked-in `.env.example`.
- The example app identifiers remain clearly marked in `README.md` and `app.config.ts`.

## Verification evidence

| Area                       | Evidence                                                                                                                                                                                                                                                                                                                                                                                                          | Result                                                                           |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Node and pnpm              | Local runtime reports Node 24.22.3 and pnpm 10.6.3; `package.json` and `.node-version` pin these versions.                                                                                                                                                                                                                                                                                                        | Confirmed                                                                        |
| pnpm layout                | Installed dependencies resolve through pnpm's isolated `.pnpm` store; `.npmrc` now records that choice.                                                                                                                                                                                                                                                                                                           | Confirmed                                                                        |
| iOS CNG, Pods, and runtime | Generated `ios/Podfile.lock` records CocoaPods 1.16.2; generated app target is iOS 26.0. Existing installed development build launched on the iPhone 18 Pro Simulator (iOS 27.2) and rendered the home screen.                                                                                                                                                                                                    | Runtime smoke check passed; no fresh Xcode build or minimum-version device check |
| Android                    | Generated project has API 31 minimum and an existing debug APK. Existing build launched on the Android 12 / API 31 emulator; JS mounted and the native button and route worked.                                                                                                                                                                                                                                   | Runtime smoke check passed; no physical-device check                             |
| Web                        | `pnpm check` completed a web production export; existing `dist/index.html` was already dated 1 Dec 2026.                                                                                                                                                                                                                                                                                                          | Passed                                                                           |
| Expo Doctor and CI checks  | Disposable clean source copy and hosted [GitHub Actions run 46628259532](https://github.com/halsab/UniversalAppTemplate/actions/runs/46628259532) both passed frozen install and `pnpm check`: TypeScript, Oxlint, Oxfmt, Expo dependency check, Expo Doctor (20/20), and web export. The earlier run linked from issue #2 failed in `actions/setup-node`; dependency installation and `pnpm check` were skipped. | Passed; hosted run completed in 38 seconds                                       |
| Deployment targets         | `app.config.ts` generates iOS 26.0 and Android API 31, matching the supplied STACK target values.                                                                                                                                                                                                                                                                                                                 | Configuration confirmed; iOS minimum-version coverage not tested                 |

## Native runtime smoke check

On 1 December 2026, reused the development builds already installed in the running iPhone 18 Pro Simulator (iOS 27.2) and Android Emulator (Android 12, API 31). No native rebuild was needed. The home screen rendered on both platforms. On Android, the existing Metro server occupied port 8081, so a temporary Metro server ran on 8082 with `adb reverse tcp:8082 tcp:8082`; the `ReactNativeJS` log reported `Running "main"`. Tapping the native button changed its label to `Pressed 1 times`; tapping the route link displayed `Routing works.`; Android Back returned to the home screen.

The home screen was visible on iOS. An attempted external `universalapptemplate:///details` deep link produced the expected iOS confirmation dialog; it was not accepted, so the routed screen and button interaction were not verified on iOS. iOS 27.2 logged a non-fatal deprecation notice for `UIApplication.statusBarFrame`; no app crash was observed. Screenshots were temporary and were not added to the repository.

The web export contains the SPA fallback in `dist/_redirects` (`/* /index.html 200`). No production web host is configured, so deployed-host routing was not exercised.

The generated `ios/` and `android/` directories, lockfiles, and build outputs remain ignored by Git under the CNG workflow. They are local evidence only and are regenerated from the committed JS lockfile and Expo configuration.

## Installed iOS dependency inventory

Resolved versions come from `pnpm-lock.yaml` and the generated `ios/Podfile.lock`:

| Package                                             |        Resolved version | Native role / source in generated Pods lock                                                     |
| --------------------------------------------------- | ----------------------: | ----------------------------------------------------------------------------------------------- |
| Expo / React Native                                 | Expo 58.1.0 / RN 0.88.1 | React Native core is split into local podspecs; generated RN Core facades are under `ios/build` |
| `expo-modules-core`                                 |                  58.2.0 | Local podspec from pnpm store                                                                   |
| `@expo/ui`                                          |                 58.0.30 | Local podspec from pnpm store                                                                   |
| `expo-dev-client` and Expo Router                   |       58.0.22 / 58.0.33 | Local podspecs from pnpm store; Router brings native screens                                    |
| `react-native-screens`                              |                  4.30.1 | Local podspec from pnpm store                                                                   |
| `react-native-reanimated` / `react-native-worklets` |          4.7.1 / 0.13.0 | Local podspecs; Worklets is also a peer/native dependency in the Expo UI and Reanimated graph   |
| `react-native-unistyles`                            |                   3.9.0 | Local `Unistyles.podspec`; depends on Nitro Modules and Reanimated                              |
| `react-native-nitro-modules`                        |                  0.37.2 | Local `NitroModules.podspec`, reached by Unistyles                                              |

The generated lock has `EXTERNAL SOURCES` paths into the installed pnpm packages and React Native source tree. It has no `SPEC REPOS`, git checkout sources, or remote podspec sources. Thus this exact dependency set does not currently require new CocoaPods Trunk publications. The [CocoaPods plan](https://blog.cocoapods.org/CocoaPods-Specs-Repo/) schedules Trunk to become read-only on 2 December 2026; this affects future publication of new pod versions/specs, not CocoaPods itself or already available specs and local podspecs. The checked-in `pnpm-lock.yaml` is the reproducible source for npm packages; generated `Podfile.lock` is intentionally not committed under CNG.

## Swift Package Manager readiness

React Native 0.88 and Expo SDK 58 provide a preview path for SwiftPM generation/autolinking. Expo's [SDK 58 release notes](https://expo.dev/changelog/sdk-58) still describe CocoaPods as the default supported path and the Expo integration as a preview. This is not a production-ready end-to-end migration for this dependency set.

The installed versions of Unistyles 3.9.0, Nitro Modules 0.37.2, Expo UI 58.0.30, Expo Dev Client 58.0.22, and Expo Router 58.0.33 expose local podspecs in the installed packages; no `Package.swift` was present for those packages. The same check found no package manifest for the installed Screens, Reanimated, or Worklets package roots. React Native 0.88 does include a Swift package manifest for `ReactNativeDependencies`, and the local CNG build generated `ios/build/generated/ios/Package.swift` for React Codegen. Those files demonstrate partial upstream preparation, not that the app's complete native graph resolves or builds through SwiftPM.

**Recommendation:** keep CocoaPods as the supported iOS and EAS Build path for this template. Reassess after Expo removes the preview label and every installed native dependency (especially Unistyles/Nitro, Expo UI, Dev Client, Router/screens, Reanimated/Worklets) has stable SwiftPM support validated together in a disposable CNG project. Keep `pnpm-lock.yaml` authoritative for JS package versions; if the official generator produces a SwiftPM app graph, verify how `Package.resolved` is preserved across clean CNG and EAS builds before deciding where it belongs. Do not hand-maintain generated iOS projects or introduce a custom generator to work around missing packages.

## Remaining work and limits

- GitHub Actions reported a non-blocking Node.js 20 deprecation annotation for the pinned `pnpm/action-setup` v4.2.0 action; the runner forced Node 24 and the step and job passed. Refresh the action's SHA pin when adopting a release that declares the newer runtime.
- The iOS result verifies an already-installed development build, not a fresh Xcode compile or a physical iPhone. The Android result verifies an emulator on API 31, not a physical device or Android versions below the configured minimum.
- Deployed web-host routing and refresh were not exercised; the static export and SPA fallback rule are present, but no production host is configured.
