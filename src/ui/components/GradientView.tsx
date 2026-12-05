import { type ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

type GradientViewProps = {
  from: string;
  to: string;
  style?: StyleProp<ViewStyle>;
  children?: ReactNode;
};

const BAND_COUNT = 32;

function hexToRgb(hex: string): [number, number, number] {
  const value = parseInt(hex.slice(1), 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

function mix(from: string, to: string, ratio: number): string {
  const [fromR, fromG, fromB] = hexToRgb(from);
  const [toR, toG, toB] = hexToRgb(to);
  const channel = (start: number, end: number) => Math.round(start + (end - start) * ratio);
  return `rgb(${channel(fromR, toR)},${channel(fromG, toG)},${channel(fromB, toB)})`;
}

/**
 * Vertical gradient built from stacked bands, so no native dependency is needed.
 * Swap for expo-linear-gradient if that dependency is ever approved.
 */
export function GradientView({ from, to, style, children }: GradientViewProps) {
  return (
    <View style={[styles.container, style]}>
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        {Array.from({ length: BAND_COUNT }, (_, index) => (
          <View
            key={index}
            style={{ flex: 1, backgroundColor: mix(from, to, index / (BAND_COUNT - 1)) }}
          />
        ))}
      </View>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { overflow: 'hidden' },
});
