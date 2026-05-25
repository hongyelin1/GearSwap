import { StyleSheet, Text, View } from 'react-native';
import { theme } from '../constants/theme';

interface PlaceholderCardProps {
  title: string;
  subtitle: string;
}

export function PlaceholderCard({ title, subtitle }: PlaceholderCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.lg,
    gap: theme.spacing.sm
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: theme.colors.text
  },
  subtitle: {
    fontSize: 15,
    color: theme.colors.mutedText,
    lineHeight: 22
  }
});
