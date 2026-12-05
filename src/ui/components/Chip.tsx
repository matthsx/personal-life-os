import { Pressable, StyleSheet, Text } from 'react-native';
import { colors, minTouchTarget, radii, spacing, typography } from '../theme';

type ChipProps = {
  label: string;
  isActive: boolean;
  onPress: () => void;
  accessibilityLabel?: string;
};

export function Chip({ label, isActive, onPress, accessibilityLabel }: ChipProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ selected: isActive }}
      onPress={onPress}
      style={[styles.chip, isActive ? styles.active : styles.inactive]}
    >
      <Text style={[styles.label, isActive ? styles.activeLabel : styles.inactiveLabel]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    minHeight: minTouchTarget,
    paddingHorizontal: spacing.xl,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  active: { backgroundColor: colors.primary },
  inactive: { backgroundColor: colors.white },
  label: { ...typography.bodyStrong, fontSize: 15 },
  activeLabel: { color: colors.white },
  inactiveLabel: { color: colors.textSecondary },
});
