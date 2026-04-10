import { useEffect } from 'react';
import { Stack, useRouter, useSegments } from 'expo-router';
import { subscribeToAuthChanges } from '../services/authService';
import { useAuthStore } from '../store/authStore';

export default function RootLayout() {
  const { user, isLoading } = useAuthStore();
  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    const unsub = subscribeToAuthChanges();
    return unsub;
  }, []);

  useEffect(() => {
    if (isLoading) return;
    const inAuth = segments[0] === '(auth)';
    if (!user && !inAuth) router.replace('/(auth)/login');
    if (user && inAuth) router.replace('/(tabs)');
  }, [user, isLoading]);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(auth)" />
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="task/[id]" options={{ presentation: 'modal' }} />
    </Stack>
  );
}