import { type ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { colors, radii, spacing } from '../theme';

type CardProps = {
  children: ReactNode;
  /** "muted" is used for finished items: softer, never alarming. */
  tone?: 'default' | 'muted';
  style?: StyleProp<ViewStyle>;
};

export function Card({ children, tone = 'default', style }: CardProps) {
  return <View style={[styles.card, tone === 'muted' && styles.muted, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: radii.card,
    padding: spacing.xl,
  },
  muted: { backgroundColor: 'rgba(255,255,255,0.55)' },
});
