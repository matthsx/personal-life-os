import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  Card,
  CloseButton,
  InlineMessage,
  PillButton,
  Screen,
  SectionLabel,
  TextField,
} from '../src/ui/components';
import { useInbox } from '../src/ui/data/hooks';
import { colors, minTouchTarget, spacing, typography } from '../src/ui/theme';

export default function CaptureScreen() {
  const router = useRouter();
  const [text, setText] = useState('');
  const { items, message, save, convertToTask } = useInbox();

  async function handleSave() {
    // Empty text is rejected by the domain (C2), which sets a calm message.
    if (await save(text)) router.back();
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
      <InlineMessage message={message} />
      <View style={styles.save}>
        <PillButton size="large" label="Guardar" onPress={handleSave} />
      </View>
      {items && items.length > 0 ? (
        <>
          <SectionLabel>{`Na caixa de entrada · ${items.length}`}</SectionLabel>
          <Card>
            {items.map((item) => (
              <View key={item.id} style={styles.inboxRow}>
                <Text style={styles.inboxItem}>{item.text}</Text>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`Virar tarefa: ${item.text}`}
                  onPress={() => convertToTask(item.id)}
                  style={styles.convert}
                >
                  <Text style={styles.convertLabel}>Virar tarefa</Text>
                </Pressable>
              </View>
            ))}
          </Card>
        </>
      ) : null}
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
  inboxRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  inboxItem: { ...typography.body, flex: 1, color: colors.navy, paddingVertical: spacing.sm },
  convert: { minHeight: minTouchTarget, justifyContent: 'center' },
  convertLabel: { ...typography.bodyStrong, fontSize: 14, color: colors.primary },
});
