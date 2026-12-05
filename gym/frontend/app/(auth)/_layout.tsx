import { Stack } from 'expo-router';
import { useAppearance } from '@/hooks/use-appearance';

export default function AuthLayout() {
  const { palette } = useAppearance();
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: palette.background },
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="welcome" />
      <Stack.Screen name="login" />
      <Stack.Screen name="register" />
      <Stack.Screen name="forgot-password" />
      <Stack.Screen name="verification" />
    </Stack>
  );
}
