import { AppColors } from '@/constants/theme';
import { Stack } from 'expo-router';
import { useAppearance } from '@/hooks/use-appearance';

export default function RolesLayout() {
  const { palette } = useAppearance();
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: palette.background },
      }}
    >
      <Stack.Screen name="admin" />
      <Stack.Screen name="admin-tutorials" />
      <Stack.Screen name="admin-reviews" />
      <Stack.Screen name="trainer" />
      <Stack.Screen name="member" />
      <Stack.Screen name="settings" />
      <Stack.Screen name="appearance" />
    </Stack>
  );
}
