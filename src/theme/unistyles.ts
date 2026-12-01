import { StyleSheet } from 'react-native-unistyles';

const lightTheme = {
  colors: {
    accent: '#3157D5',
    background: '#F5F5F5',
    border: '#D9DDE5',
    surface: '#FFFFFF',
    text: '#171A21',
    textMuted: '#5D6472',
  },
  spacing: { sm: 8, md: 16, lg: 24, xl: 40 },
};

const darkTheme = {
  colors: {
    accent: '#AFC1FF',
    background: '#111318',
    border: '#343944',
    surface: '#1A1D24',
    text: '#F4F5F8',
    textMuted: '#B3B8C4',
  },
  spacing: lightTheme.spacing,
};

type AppThemes = {
  light: typeof lightTheme;
  dark: typeof darkTheme;
};

declare module 'react-native-unistyles' {
  export interface UnistylesThemes extends AppThemes {}
}

StyleSheet.configure({
  themes: { light: lightTheme, dark: darkTheme },
  settings: { adaptiveThemes: true },
});
