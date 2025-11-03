import { Stack } from 'expo-router';

import { AppDataProvider } from '@/context/AppDataContext';

export default function MainLayout() {
  return (
    <AppDataProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="dashboard" />
        <Stack.Screen name="clients" />
        <Stack.Screen name="orders" />
        <Stack.Screen name="payments" />
        <Stack.Screen name="settings" />
      </Stack>
    </AppDataProvider>
  );
}
