import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, minTouchTarget, radii, spacing, typography } from '../theme';
import { Card } from './Card';

type TimeStepperProps = {
  hour: number;
  minute: number;
  onChange: (next: { hour: number; minute: number }) => void;
};

const MINUTE_STEP = 5;

function pad(value: number): string {
  return String(value).padStart(2, '0');
}

function wrap(value: number, size: number): number {
  return (value + size) % size;
}

function StepButton({
  label,
  onPress,
  a11y,
}: {
  label: string;
  onPress: () => void;
  a11y: string;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={a11y}
      onPress={onPress}
      style={styles.step}
    >
      <Text style={styles.stepIcon}>{label}</Text>
    </Pressable>
  );
}

export function TimeStepper({ hour, minute, onChange }: TimeStepperProps) {
  return (
    <Card style={styles.card}>
      <View style={styles.column}>
        <StepButton
          label="▲"
          a11y="Aumentar hora"
          onPress={() => onChange({ hour: wrap(hour + 1, 24), minute })}
        />
        <StepButton
          label="▼"
          a11y="Diminuir hora"
          onPress={() => onChange({ hour: wrap(hour - 1, 24), minute })}
        />
      </View>
      <Text accessibilityLabel={`Horário ${pad(hour)} e ${pad(minute)}`} style={styles.clock}>
        {pad(hour)}:{pad(minute)}
      </Text>
      <View style={styles.column}>
        <StepButton
          label="▲"
          a11y="Aumentar minutos"
          onPress={() => onChange({ hour, minute: wrap(minute + MINUTE_STEP, 60) })}
        />
        <StepButton
          label="▼"
          a11y="Diminuir minutos"
          onPress={() => onChange({ hour, minute: wrap(minute - MINUTE_STEP, 60) })}
        />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
  },
  column: { gap: spacing.xs },
  step: {
    width: minTouchTarget,
    height: minTouchTarget,
    borderRadius: radii.pill,
    backgroundColor: colors.lavender,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepIcon: { color: colors.primary, fontSize: 14 },
  clock: { ...typography.clock, color: colors.primary },
});
