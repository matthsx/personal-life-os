import { StyleSheet, Text } from 'react-native';
import { colors, spacing, typography } from '../theme';

/** Calm note for validation and failures: never red, never blaming. */
export function InlineMessage({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <Text accessibilityLiveRegion="polite" style={styles.text}>
      {message}
    </Text>
  );
}

const styles = StyleSheet.create({
  text: { ...typography.body, color: colors.primary, marginTop: spacing.md },
});
