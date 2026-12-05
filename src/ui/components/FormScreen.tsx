import { type ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../theme';
import { CloseButton } from './CloseButton';
import { PillButton } from './PillButton';
import { Screen } from './Screen';

type FormScreenProps = {
  title: string;
  saveLabel: string;
  onClose: () => void;
  onSave: () => void;
  children: ReactNode;
  subtitle?: string;
};

export function FormScreen({
  title,
  subtitle,
  saveLabel,
  onClose,
  onSave,
  children,
}: FormScreenProps) {
  return (
    <Screen footer={<PillButton size="large" label={saveLabel} onPress={onSave} />}>
      <CloseButton onPress={onClose} />
      <View style={styles.header}>
        <Text accessibilityRole="header" style={styles.title}>
          {title}
        </Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
      {children}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { marginTop: spacing.xl, marginBottom: spacing.xl },
  title: { ...typography.title, color: colors.navy },
  subtitle: { ...typography.body, color: colors.textSecondary, marginTop: spacing.sm },
});
