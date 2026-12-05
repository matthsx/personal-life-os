import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, minTouchTarget, radii, shadows, spacing, typography } from '../theme';

export type TabBarItem = {
  key: string;
  label: string;
  isActive: boolean;
  onPress: () => void;
};

type FloatingTabBarProps = {
  /** Four items; the capture button is rendered between the first two and the last two. */
  items: TabBarItem[];
  onCapturePress: () => void;
};

function TabLabel({ item }: { item: TabBarItem }) {
  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityLabel={item.label}
      accessibilityState={{ selected: item.isActive }}
      onPress={item.onPress}
      style={styles.tab}
    >
      <Text style={[styles.tabLabel, item.isActive && styles.tabLabelActive]}>{item.label}</Text>
    </Pressable>
  );
}

export function FloatingTabBar({ items, onCapturePress }: FloatingTabBarProps) {
  const insets = useSafeAreaInsets();
  const leftItems = items.slice(0, 2);
  const rightItems = items.slice(2);
  return (
    <View
      pointerEvents="box-none"
      style={[styles.wrapper, { bottom: Math.max(insets.bottom, spacing.lg) }]}
    >
      <View style={styles.pill}>
        {leftItems.map((item) => (
          <TabLabel key={item.key} item={item} />
        ))}
        <View style={styles.centerSlot}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Captura rápida"
            onPress={onCapturePress}
            style={styles.captureButton}
          >
            <Text style={styles.plus}>+</Text>
          </Pressable>
        </View>
        {rightItems.map((item) => (
          <TabLabel key={item.key} item={item} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { position: 'absolute', left: spacing.lg, right: spacing.lg },
  pill: {
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.navy,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.sm,
    ...shadows.floating,
  },
  tab: { flex: 1, minHeight: minTouchTarget, alignItems: 'center', justifyContent: 'center' },
  tabLabel: { ...typography.caption, fontWeight: '700', fontSize: 14, color: colors.gray },
  tabLabelActive: { color: colors.lime },
  centerSlot: { width: 68, alignItems: 'center' },
  captureButton: {
    width: 52,
    height: 52,
    borderRadius: radii.pill,
    backgroundColor: colors.lime,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.lime,
    shadowOpacity: 0.6,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 0 },
  },
  plus: { fontSize: 30, fontWeight: '800', color: colors.navy, lineHeight: 34 },
});
