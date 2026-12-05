import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { DataLayer } from '../../data';
import { PillButton } from '../components/PillButton';
import { colors, spacing, typography } from '../theme';

type DataState = { status: 'loading' } | { status: 'error' } | { status: 'ready'; data: DataLayer };

type DataContextValue = {
  data: DataLayer;
  /** Increments after every write so read hooks reload (D2). */
  revision: number;
  notifyChange: () => void;
};

const DataContext = createContext<DataContextValue | null>(null);

type DataProviderProps = {
  /** Must be a stable function reference: it runs once per attempt. */
  openDataLayer: () => Promise<DataLayer>;
  children: ReactNode;
};

export function DataProvider({ openDataLayer, children }: DataProviderProps) {
  const [state, setState] = useState<DataState>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    let isCancelled = false;
    openDataLayer().then(
      (data) => {
        if (!isCancelled) setState({ status: 'ready', data });
      },
      () => {
        if (!isCancelled) setState({ status: 'error' });
      },
    );
    return () => {
      isCancelled = true;
    };
  }, [openDataLayer, attempt]);

  function retry() {
    setState({ status: 'loading' });
    setAttempt((current) => current + 1);
  }

  const notifyChange = useCallback(() => setRevision((current) => current + 1), []);
  const readyData = state.status === 'ready' ? state.data : null;
  const value = useMemo(
    () => (readyData ? { data: readyData, revision, notifyChange } : null),
    [readyData, revision, notifyChange],
  );

  if (!value) {
    return (
      <View style={styles.center}>
        {state.status === 'error' ? (
          <>
            <Text style={styles.title}>Não consegui abrir seus dados agora</Text>
            <Text style={styles.message}>
              Nada foi apagado. Tente de novo; se continuar, feche e abra o app.
            </Text>
            <PillButton label="Tentar de novo" onPress={retry} />
          </>
        ) : (
          <Text style={styles.message}>Abrindo seu espaço…</Text>
        )}
      </View>
    );
  }
  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useDataContext(): DataContextValue {
  const value = useContext(DataContext);
  if (!value) throw new Error('useDataContext deve ser usado dentro de DataProvider.');
  return value;
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.lg,
    padding: spacing.xxl,
    backgroundColor: colors.background,
  },
  title: { ...typography.heading, color: colors.navy, textAlign: 'center' },
  message: { ...typography.body, color: colors.textSecondary, textAlign: 'center' },
});
