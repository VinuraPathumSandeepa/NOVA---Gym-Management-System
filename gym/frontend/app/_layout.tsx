import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { AppearanceProvider, useAppearance } from '@/hooks/use-appearance';
import { NotificationProvider } from '@/hooks/use-notification';
import { NotificationDisplay } from '@/components/notification-display';

export const unstable_settings = {
  anchor: '(auth)',
};

function RootNavigation() {
  const { scheme, palette } = useAppearance();
  const baseTheme = scheme === 'dark' ? DarkTheme : DefaultTheme;
  const navigationTheme = {
    ...baseTheme,
    colors: { ...baseTheme.colors, primary: palette.accent, background: palette.background,
      card: palette.surface, text: palette.text, border: palette.border },
  };

  return (
    <NotificationProvider>
      <ThemeProvider value={navigationTheme}>
        <Stack screenOptions={{ contentStyle: { backgroundColor: palette.background } }}>
          <Stack.Screen name="(auth)" options={{ headerShown: false }} />
          <Stack.Screen name="(member-onboarding)" options={{ headerShown: false }} />
          <Stack.Screen name="(roles)" options={{ headerShown: false }} />
        </Stack>
        <NotificationDisplay />
        <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} backgroundColor={palette.background} />
      </ThemeProvider>
    </NotificationProvider>
  );
}

export default function RootLayout() {
  return <AppearanceProvider><RootNavigation /></AppearanceProvider>;
}
