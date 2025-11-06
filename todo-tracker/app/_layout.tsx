import { ThemeProvider, DarkTheme as NavDarkTheme, DefaultTheme as NavLightTheme } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { authClient } from "@/lib/auth-client";

import { useColorScheme } from '@/hooks/use-color-scheme';
import { adaptNavigationTheme } from 'react-native-paper';
import { Material3ThemeProvider } from '@/lib/theme';

const { DarkTheme, LightTheme } = adaptNavigationTheme({
  reactNavigationDark: NavDarkTheme,
  reactNavigationLight: NavLightTheme,
});

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const { data: session } = authClient.useSession();
  const isAuthenticated = !!session;

  return (
    <ThemeProvider
      value={
        colorScheme === 'light'
          ? LightTheme
          : DarkTheme
      }
    >
      <Material3ThemeProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Protected guard={isAuthenticated}>
            <Stack.Screen name="(app)" />
          </Stack.Protected>
          <Stack.Protected guard={!isAuthenticated}>
            <Stack.Screen name="(auth)" />
          </Stack.Protected>
        </Stack>

        <StatusBar style="auto" />
      </Material3ThemeProvider>
    </ThemeProvider>
  );
}
