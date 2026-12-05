import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import { ChipRow, FormScreen, SectionLabel, TextField } from '../src/ui/components';
import { colors, spacing, typography } from '../src/ui/theme';

const FREQUENCY_OPTIONS = [
  { value: 'daily', label: 'Todo dia' },
  { value: 'weekly', label: 'Vezes na semana' },
] as const;

export default function NewHabitScreen() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [frequency, setFrequency] = useState<(typeof FREQUENCY_OPTIONS)[number]['value']>('daily');

  return (
    <FormScreen
      title="Novo hábito"
      saveLabel="Salvar hábito"
      onClose={() => router.back()}
      onSave={() => name.trim().length > 0 && router.back()}
    >
      <TextField
        value={name}
        onChangeText={setName}
        placeholder="Qual hábito quer cultivar?"
        accessibilityLabel="Nome do hábito"
      />
      <SectionLabel>Com que frequência</SectionLabel>
      <ChipRow options={FREQUENCY_OPTIONS} selected={frequency} onSelect={setFrequency} />
      <Text style={styles.note}>Sem cobrança: dia sem registro é só um dia em branco.</Text>
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  note: { ...typography.caption, fontSize: 15, color: colors.textSecondary, marginTop: spacing.xl },
});
