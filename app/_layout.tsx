import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { DataProvider, openAppDataLayer } from '../src/ui/data';
import {
  appNotificationPermissions,
  appNotificationReconciler,
  NotificationsProvider,
} from '../src/ui/notifications';
import { UndoProvider } from '../src/ui/undo/UndoProvider';
import { colors } from '../src/ui/theme';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <DataProvider openDataLayer={openAppDataLayer}>
        <NotificationsProvider
          reconciler={appNotificationReconciler}
          permissions={appNotificationPermissions}
        >
          <UndoProvider>
            <Stack
              screenOptions={{
                headerShown: false,
                contentStyle: { backgroundColor: colors.background },
              }}
            >
              <Stack.Screen name="(tabs)" />
              <Stack.Screen name="capture" options={{ presentation: 'modal' }} />
              <Stack.Screen name="new-task" options={{ presentation: 'modal' }} />
              <Stack.Screen name="edit-task" options={{ presentation: 'modal' }} />
              <Stack.Screen name="new-reminder" options={{ presentation: 'modal' }} />
              <Stack.Screen name="new-habit" options={{ presentation: 'modal' }} />
            </Stack>
          </UndoProvider>
        </NotificationsProvider>
      </DataProvider>
    </SafeAreaProvider>
  );
}
