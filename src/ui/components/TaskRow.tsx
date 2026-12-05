import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, minTouchTarget, radii, spacing, typography } from '../theme';

type TaskRowProps = {
  title: string;
  isDone: boolean;
  onToggle: () => void;
  detail?: string;
};

export function TaskRow({ title, detail, isDone, onToggle }: TaskRowProps) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityLabel={title}
      accessibilityState={{ checked: isDone }}
      onPress={onToggle}
      style={styles.row}
    >
      <View style={[styles.circle, isDone && styles.circleDone]} />
      <View style={styles.texts}>
        <Text style={[styles.title, isDone && styles.titleDone]}>{title}</Text>
        {detail ? <Text style={[styles.detail, isDone && styles.detailDone]}>{detail}</Text> : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { minHeight: minTouchTarget, flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  circle: {
    width: 14,
    height: 14,
    borderRadius: radii.pill,
    borderWidth: 2,
    borderColor: colors.navy,
  },
  circleDone: { backgroundColor: colors.gray, borderColor: colors.gray },
  texts: { flex: 1 },
  title: { ...typography.bodyStrong, color: colors.navy },
  titleDone: { color: colors.gray, textDecorationLine: 'line-through' },
  detail: { ...typography.caption, color: colors.textSecondary, marginTop: 2 },
  detailDone: { color: colors.gray },
});
