import { StyleSheet, View } from 'react-native';
import type { Weekday } from '../../domain/validation';
import { WEEKDAY_SHORT_LABELS } from '../data/dates';
import { spacing } from '../theme';
import { Chip } from './Chip';

type WeekdayPickerProps = {
  selected: readonly Weekday[];
  onChange: (next: Weekday[]) => void;
};

export function WeekdayPicker({ selected, onChange }: WeekdayPickerProps) {
  function toggle(day: Weekday) {
    onChange(selected.includes(day) ? selected.filter((d) => d !== day) : [...selected, day]);
  }
  return (
    <View style={styles.row}>
      {WEEKDAY_SHORT_LABELS.map((label, index) => {
        const day = index as Weekday;
        return (
          <Chip
            key={label}
            label={label}
            isActive={selected.includes(day)}
            onPress={() => toggle(day)}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
});
