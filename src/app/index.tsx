import { Button, Host } from '@expo/ui';
import { Link } from 'expo-router';
import { useState } from 'react';
import { Text, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

export default function HomeScreen() {
  const [pressCount, setPressCount] = useState(0);

  return (
    <View style={styles.page}>
      <View style={styles.card}>
        <Text style={styles.title}>Your app starts here.</Text>
        <Text style={styles.description}>One Expo project for iOS, Android, and web.</Text>
        <Host matchContents style={styles.buttonHost}>
          <Button
            label={pressCount === 0 ? 'Try the native button' : `Pressed ${pressCount} times`}
            onPress={() => setPressCount((count) => count + 1)}
            variant="filled"
          />
        </Host>
        <Link href="/details" style={styles.link}>
          Open the routed screen
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  page: {
    alignItems: 'center',
    backgroundColor: theme.colors.background,
    flex: 1,
    justifyContent: 'center',
    padding: theme.spacing.md,
  },
  card: {
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    borderRadius: 24,
    borderWidth: 1,
    gap: theme.spacing.md,
    maxWidth: 560,
    padding: theme.spacing.xl,
    width: '100%',
  },
  title: {
    color: theme.colors.text,
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
  },
  description: {
    color: theme.colors.textMuted,
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
  },
  buttonHost: {
    alignSelf: 'center',
  },
  link: {
    color: theme.colors.accent,
    fontSize: 16,
    fontWeight: '600',
    padding: theme.spacing.sm,
  },
}));
