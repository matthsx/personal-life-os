import { type ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, spacing, tabBarClearance } from '../theme';

type ScreenProps = {
  children: ReactNode;
  /** Reserve room for the floating tab bar (main tab screens only). */
  hasTabBar?: boolean;
  /** Pinned footer outside the scroll area, e.g. the primary "save" button. */
  footer?: ReactNode;
};

export function Screen({ children, hasTabBar = false, footer }: ScreenProps) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.root, { paddingTop: insets.top + spacing.xl }]}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[
          styles.content,
          { paddingBottom: hasTabBar ? tabBarClearance + insets.bottom : spacing.xxl },
        ]}
      >
        {children}
      </ScrollView>
      {footer ? (
        <View style={[styles.footer, { paddingBottom: insets.bottom + spacing.lg }]}>{footer}</View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: spacing.xl },
  footer: { paddingHorizontal: spacing.xl, paddingTop: spacing.md },
});
