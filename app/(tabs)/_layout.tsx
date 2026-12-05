import { Tabs, useRouter } from 'expo-router';
import { FloatingTabBar } from '../../src/ui/components';

const TAB_LABELS: Record<string, string> = {
  index: 'Hoje',
  tasks: 'Tarefas',
  reminders: 'Lembretes',
  habits: 'Hábitos',
};

export default function TabsLayout() {
  const router = useRouter();
  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={({ state, navigateToTab }) => (
        <FloatingTabBar
          onCapturePress={() => router.push('/capture')}
          items={state.routes.map((route, index) => ({
            key: route.key,
            label: TAB_LABELS[route.name] ?? route.name,
            isActive: state.index === index,
            onPress: () => navigateToTab(route.key),
          }))}
        />
      )}
    >
      <Tabs.Screen name="index" options={{ title: 'Hoje' }} />
      <Tabs.Screen name="tasks" options={{ title: 'Tarefas' }} />
      <Tabs.Screen name="reminders" options={{ title: 'Lembretes' }} />
      <Tabs.Screen name="habits" options={{ title: 'Hábitos' }} />
    </Tabs>
  );
}
