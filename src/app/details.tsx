import { Link } from 'expo-router';
import { Text, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

export default function DetailsScreen() {
  return (
    <View style={styles.page}>
      <Text style={styles.title}>Routing works.</Text>
      <Link href="/" style={styles.link}>
        Back to home
      </Link>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  page: {
    alignItems: 'center',
    backgroundColor: theme.colors.background,
    flex: 1,
    gap: theme.spacing.md,
    justifyContent: 'center',
    padding: theme.spacing.md,
  },
  title: {
    color: theme.colors.text,
    fontSize: 28,
    fontWeight: '700',
  },
  link: {
    color: theme.colors.accent,
    fontSize: 16,
    padding: theme.spacing.sm,
  },
}));
