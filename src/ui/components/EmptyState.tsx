import { StyleSheet, Text } from 'react-native';
import { colors, radii, spacing, typography } from '../theme';
import { Card } from './Card';

type EmptyStateProps = { icon: string; title: string; message: string };

export function EmptyState({ icon, title, message }: EmptyStateProps) {
  return (
    <Card style={styles.card}>
      <Text accessibilityElementsHidden style={styles.icon}>
        {icon}
      </Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    borderRadius: radii.cardLarge,
    paddingVertical: 48,
    marginTop: spacing.xl,
  },
  icon: { fontSize: 40, marginBottom: spacing.md },
  title: { ...typography.heading, fontSize: 20, color: colors.navy, marginBottom: spacing.sm },
  message: {
    ...typography.caption,
    fontSize: 15,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});
