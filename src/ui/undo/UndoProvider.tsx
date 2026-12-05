import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, minTouchTarget, radii, shadows, spacing, typography } from '../theme';

const UNDO_WINDOW_MS = 7000;

type PendingUndo = { message: string; undo: () => Promise<unknown> };

type UndoContextValue = {
  offerUndo: (message: string, undo: () => Promise<unknown>) => void;
};

const UndoContext = createContext<UndoContextValue | null>(null);

/** Shows a short "Desfazer" bar after a deletion; it disappears by itself. */
export function UndoProvider({ children }: { children: ReactNode }) {
  const [pending, setPending] = useState<PendingUndo | null>(null);
  const insets = useSafeAreaInsets();

  const offerUndo = useCallback((message: string, undo: () => Promise<unknown>) => {
    setPending({ message, undo });
  }, []);

  useEffect(() => {
    if (!pending) return;
    const timer = setTimeout(() => setPending(null), UNDO_WINDOW_MS);
    return () => clearTimeout(timer);
  }, [pending]);

  const value = useMemo(() => ({ offerUndo }), [offerUndo]);

  async function handleUndo() {
    if (!pending) return;
    const { undo } = pending;
    setPending(null);
    await undo();
  }

  return (
    <UndoContext.Provider value={value}>
      {children}
      {pending ? (
        <View pointerEvents="box-none" style={[styles.wrapper, { bottom: insets.bottom + 96 }]}>
          <View style={styles.bar} accessibilityLiveRegion="polite">
            <Text style={styles.message}>{pending.message}</Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Desfazer"
              onPress={handleUndo}
              style={styles.action}
            >
              <Text style={styles.actionLabel}>Desfazer</Text>
            </Pressable>
          </View>
        </View>
      ) : null}
    </UndoContext.Provider>
  );
}

export function useUndo(): UndoContextValue {
  const value = useContext(UndoContext);
  if (!value) throw new Error('useUndo deve ser usado dentro de UndoProvider.');
  return value;
}

const styles = StyleSheet.create({
  wrapper: { position: 'absolute', left: spacing.lg, right: spacing.lg },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.navy,
    borderRadius: radii.pill,
    paddingLeft: spacing.xl,
    paddingRight: spacing.sm,
    ...shadows.floating,
  },
  message: { ...typography.body, color: colors.white, flex: 1 },
  action: { minHeight: minTouchTarget, paddingHorizontal: spacing.lg, justifyContent: 'center' },
  actionLabel: { ...typography.bodyStrong, color: colors.lime },
});
