import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import { ChipRow, FormScreen, InlineMessage, SectionLabel, TextField } from '../src/ui/components';
import { useHabits } from '../src/ui/data/hooks';
import { colors, spacing, typography } from '../src/ui/theme';

type FrequencyOption = 'daily' | 'weekly';

const FREQUENCY_OPTIONS = [
  { value: 'daily', label: 'Todo dia' },
  { value: 'weekly', label: 'Vezes na semana' },
] as const;

const TIMES_OPTIONS = ['1', '2', '3', '4', '5', '6', '7'].map((value) => ({
  value,
  label: value,
}));

export default function NewHabitScreen() {
  const router = useRouter();
  const { create, message } = useHabits();
  const [name, setName] = useState('');
  const [frequency, setFrequency] = useState<FrequencyOption>('daily');
  const [times, setTimes] = useState('3');

  async function handleSave() {
    const habitFrequency =
      frequency === 'daily'
        ? ({ kind: 'daily' } as const)
        : ({ kind: 'timesPerWeek', times: Number(times) } as const);
    if (await create({ title: name, frequency: habitFrequency })) router.back();
  }

  return (
    <FormScreen
      title="Novo hábito"
      saveLabel="Salvar hábito"
      onClose={() => router.back()}
      onSave={handleSave}
    >
      <TextField
        value={name}
        onChangeText={setName}
        placeholder="Qual hábito quer cultivar?"
        accessibilityLabel="Nome do hábito"
      />
      <InlineMessage message={message} />
      <SectionLabel>Com que frequência</SectionLabel>
      <ChipRow options={FREQUENCY_OPTIONS} selected={frequency} onSelect={setFrequency} />
      {frequency === 'weekly' ? (
        <>
          <SectionLabel>Quantas vezes por semana</SectionLabel>
          <ChipRow options={TIMES_OPTIONS} selected={times} onSelect={setTimes} />
        </>
      ) : null}
      <Text style={styles.note}>Sem cobrança: dia sem registro é só um dia em branco.</Text>
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  note: { ...typography.caption, fontSize: 15, color: colors.textSecondary, marginTop: spacing.xl },
});
