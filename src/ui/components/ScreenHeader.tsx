import { type ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../theme';

type ScreenHeaderProps = {
  title: string;
  eyebrow?: string;
  subtitle?: string;
  /** Optional trailing control, e.g. a small "new" button. */
  action?: ReactNode;
};

export function ScreenHeader({ title, eyebrow, subtitle, action }: ScreenHeaderProps) {
  return (
    <View style={styles.row}>
      <View style={styles.texts}>
        {eyebrow ? <Text style={styles.eyebrow}>{eyebrow}</Text> : null}
        <Text accessibilityRole="header" style={styles.title}>
          {title}
        </Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
      {action}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' },
  texts: { flex: 1 },
  eyebrow: { ...typography.label, fontSize: 11, color: colors.textSecondary },
  title: { ...typography.title, color: colors.navy },
  subtitle: {
    ...typography.caption,
    fontSize: 15,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
});
