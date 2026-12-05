import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  Card,
  CloseButton,
  PillButton,
  Screen,
  SectionLabel,
  TextField,
} from '../src/ui/components';
import { sampleInbox } from '../src/ui/sampleData';
import { colors, spacing, typography } from '../src/ui/theme';

export default function CaptureScreen() {
  const router = useRouter();
  const [text, setText] = useState('');
  const hasText = text.trim().length > 0;

  // Saving is wired to the data layer in a later task; an empty item is never accepted (C2).
  function handleSave() {
    if (!hasText) return;
    router.back();
  }

  return (
    <Screen>
      <CloseButton onPress={() => router.back()} />
      <Text accessibilityRole="header" style={styles.title}>
        O que passou pela sua cabeça?
      </Text>
      <Text style={styles.subtitle}>Escreva do jeito que vier. Você organiza depois.</Text>
      <TextField
        isMultiline
        autoFocus
        value={text}
        onChangeText={setText}
        placeholder="Ex.: ligar para a clínica"
        accessibilityLabel="Texto da captura"
      />
      <View style={styles.save}>
        <PillButton size="large" label="Guardar" onPress={handleSave} />
      </View>
      <SectionLabel>{`Na caixa de entrada · ${sampleInbox.length}`}</SectionLabel>
      <Card>
        {sampleInbox.map((item) => (
          <Text key={item} style={styles.inboxItem}>
            {item}
          </Text>
        ))}
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { ...typography.title, color: colors.navy, marginTop: spacing.xl },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: spacing.sm,
    marginBottom: spacing.xl,
  },
  save: { marginTop: spacing.lg },
  inboxItem: { ...typography.body, color: colors.navy, paddingVertical: spacing.sm },
});
