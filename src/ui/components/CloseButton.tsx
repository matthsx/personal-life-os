import { Pressable, StyleSheet, Text } from 'react-native';
import { colors, minTouchTarget, radii } from '../theme';

export function CloseButton({ onPress }: { onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Fechar"
      onPress={onPress}
      style={styles.button}
    >
      <Text style={styles.icon}>✕</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: minTouchTarget,
    height: minTouchTarget,
    borderRadius: radii.pill,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: { fontSize: 16, color: colors.navy },
});
