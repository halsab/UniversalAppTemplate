import type { ExpoConfig } from 'expo/config';

const config: ExpoConfig = {
  name: 'UniversalAppTemplate',
  slug: 'universal-app-template',
  version: '0.1.0',
  scheme: 'universalapptemplate',
  orientation: 'portrait',
  userInterfaceStyle: 'automatic',
  icon: './assets/icon.png',
  ios: {
    bundleIdentifier: 'com.example.universalapptemplate',
    buildNumber: '1',
    supportsTablet: true,
  },
  android: {
    package: 'com.example.universalapptemplate',
    versionCode: 1,
    adaptiveIcon: {
      backgroundColor: '#F5F5F5',
      foregroundImage: './assets/android-icon-foreground.png',
      backgroundImage: './assets/android-icon-background.png',
      monochromeImage: './assets/android-icon-monochrome.png',
    },
  },
  web: {
    output: 'single',
    name: 'UniversalAppTemplate',
    shortName: 'Universal',
    display: 'standalone',
    startUrl: '/',
    scope: '/',
    lang: 'en',
    themeColor: '#3157D5',
    backgroundColor: '#F5F5F5',
    favicon: './assets/favicon.png',
  },
  plugins: [
    'expo-router',
    'expo-dev-client',
    [
      'expo-build-properties',
      {
        ios: { deploymentTarget: '26.0' },
        android: { minSdkVersion: 31 },
      },
    ],
  ],
  experiments: {
    typedRoutes: true,
  },
};

export default config;
