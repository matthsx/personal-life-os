import { Tabs } from 'expo-router';

export default function RootLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="index" options={{ title: 'Hoje' }} />
      <Tabs.Screen name="tasks" options={{ title: 'Tarefas' }} />
      <Tabs.Screen name="reminders" options={{ title: 'Lembretes' }} />
      <Tabs.Screen name="habits" options={{ title: 'Hábitos' }} />
    </Tabs>
  );
}
