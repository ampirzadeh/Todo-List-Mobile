import { ThemeProvider, DarkTheme as NavDarkTheme, DefaultTheme as NavLightTheme } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { adaptNavigationTheme } from 'react-native-paper';
import { Material3ThemeProvider } from '@/lib/theme';
import { useUser } from '@/lib/api';

const { DarkTheme, LightTheme } = adaptNavigationTheme({
  reactNavigationDark: NavDarkTheme,
  reactNavigationLight: NavLightTheme,
});

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const { isError, user } = useUser()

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
          <Stack.Protected guard={!!user}>
            <Stack.Screen name="(app)" />
          </Stack.Protected>
          <Stack.Protected guard={isError || !user}>
            <Stack.Screen name="(auth)" />
          </Stack.Protected>
        </Stack>

        <StatusBar style="auto" />
      </Material3ThemeProvider>
    </ThemeProvider>
  );
}
