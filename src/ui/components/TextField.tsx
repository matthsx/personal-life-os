import { useState } from 'react';
import { StyleSheet, TextInput } from 'react-native';
import { colors, radii, spacing, typography } from '../theme';

type TextFieldProps = {
  value: string;
  onChangeText: (text: string) => void;
  placeholder: string;
  accessibilityLabel: string;
  isMultiline?: boolean;
  autoFocus?: boolean;
};

export function TextField({
  value,
  onChangeText,
  placeholder,
  accessibilityLabel,
  isMultiline = false,
  autoFocus = false,
}: TextFieldProps) {
  const [isFocused, setIsFocused] = useState(false);
  return (
    <TextInput
      accessibilityLabel={accessibilityLabel}
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor={colors.gray}
      multiline={isMultiline}
      autoFocus={autoFocus}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      textAlignVertical={isMultiline ? 'top' : 'center'}
      style={[styles.input, isMultiline && styles.multiline, isFocused && styles.focused]}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    ...typography.body,
    minHeight: 70,
    backgroundColor: colors.white,
    borderRadius: radii.card,
    borderWidth: 2,
    borderColor: 'transparent',
    paddingHorizontal: spacing.xl,
    color: colors.navy,
  },
  multiline: { minHeight: 150, paddingTop: spacing.xl, borderRadius: radii.cardLarge },
  focused: { borderColor: colors.primary },
});
