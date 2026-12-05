import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { DataProvider, openAppDataLayer } from '../src/ui/data';
import { colors } from '../src/ui/theme';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <DataProvider openDataLayer={openAppDataLayer}>
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: colors.background },
          }}
        >
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="capture" options={{ presentation: 'modal' }} />
          <Stack.Screen name="new-task" options={{ presentation: 'modal' }} />
          <Stack.Screen name="new-reminder" options={{ presentation: 'modal' }} />
          <Stack.Screen name="new-habit" options={{ presentation: 'modal' }} />
        </Stack>
      </DataProvider>
    </SafeAreaProvider>
  );
}
