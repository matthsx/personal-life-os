import { StyleSheet, Text } from 'react-native';
import { colors, spacing, typography } from '../theme';

export function SectionLabel({ children }: { children: string }) {
  return (
    <Text accessibilityRole="header" style={styles.label}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  label: {
    ...typography.label,
    color: colors.textSecondary,
    marginTop: spacing.xxl,
    marginBottom: spacing.md,
  },
});
