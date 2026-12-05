import { StyleSheet, View } from 'react-native';
import { spacing } from '../theme';
import { Chip } from './Chip';

type ChipRowProps<T extends string> = {
  options: readonly { value: T; label: string }[];
  selected: T;
  onSelect: (value: T) => void;
};

export function ChipRow<T extends string>({ options, selected, onSelect }: ChipRowProps<T>) {
  return (
    <View style={styles.row}>
      {options.map((option) => (
        <Chip
          key={option.value}
          label={option.label}
          isActive={option.value === selected}
          onPress={() => onSelect(option.value)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
});
