import { DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';

import { AuthProvider } from '@/auth';
import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { AppColors } from '@/constants/colors';

SplashScreen.preventAutoHideAsync();

// Ildizda Stack: tablar (tadbirlar, statistika) + ularning ustidan ochiladigan sahifalar
export default function RootLayout() {
  return (
    <AuthProvider>
    <ThemeProvider value={DefaultTheme}>
      <AnimatedSplashOverlay />
      <Stack
        screenOptions={{
          headerTintColor: AppColors.text,
          headerTitleStyle: { fontWeight: '700' },
          headerBackTitle: 'Orqaga',
          headerTransparent: false,
          headerStyle: { backgroundColor: AppColors.white },
          contentStyle: { backgroundColor: AppColors.bg },
        }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="event/[id]" options={{ title: 'Tadbir' }} />
        <Stack.Screen name="add" options={{ title: "Tadbir qo'shish" }} />
        <Stack.Screen name="login" options={{ title: 'Kirish' }} />
        <Stack.Screen name="server" options={{ title: 'Server manzili' }} />
      </Stack>
    </ThemeProvider>
    </AuthProvider>
  );
}
