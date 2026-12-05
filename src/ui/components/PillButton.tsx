import { Pressable, StyleSheet, Text } from 'react-native';
import { colors, minTouchTarget, radii, spacing, typography } from '../theme';

type PillButtonProps = {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
  size?: 'regular' | 'large';
  accessibilityLabel?: string;
};

export function PillButton({
  label,
  onPress,
  variant = 'primary',
  size = 'regular',
  accessibilityLabel,
}: PillButtonProps) {
  const isPrimary = variant === 'primary';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        size === 'large' && styles.large,
        isPrimary ? styles.primary : styles.secondary,
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.label, isPrimary ? styles.primaryLabel : styles.secondaryLabel]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: minTouchTarget,
    paddingHorizontal: spacing.xxl,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  large: { minHeight: 56 },
  primary: { backgroundColor: colors.lime },
  secondary: { backgroundColor: colors.translucentWhite },
  pressed: { opacity: 0.8 },
  label: { ...typography.bodyStrong },
  primaryLabel: { color: colors.navy },
  secondaryLabel: { color: colors.white },
});
