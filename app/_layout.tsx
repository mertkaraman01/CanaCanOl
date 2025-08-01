import { useColorScheme } from '@/hooks/useColorScheme';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import 'expo-dev-client';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { getAuth, onAuthStateChanged, signOut } from 'firebase/auth';
import { useEffect, useState } from 'react';
import mobileAds from 'react-native-google-mobile-ads';
import 'react-native-reanimated';
import '../FirebaseConfig';
import SplashScreen from './SplashScreen'; // yol doğruysa bırak, değilse ./SplashScreen veya app/SplashScreen şeklinde düzelt

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  const [showSplash, setShowSplash] = useState(true);
  const [authChecked, setAuthChecked] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    mobileAds()
      .initialize()
      .then(adapterStatuses => {
        // Initialization complete!
      });
  }, []);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setShowSplash(false);
    }, 2500); //2.5 saniye bekle
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {      // Check Firebase Auth state once on mount
    const auth = getAuth();
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        if (user.emailVerified) {
          setIsLoggedIn(true);
        } else {
          await signOut(auth);
          setIsLoggedIn(false);
        }
      } else {
        setIsLoggedIn(false);
      }
      setAuthChecked(true);
    });
    return () => unsubscribe();
  }, []);

  if (!loaded || !authChecked) {
    return null; // Wait for fonts and auth state
  }

  if (showSplash) {
    return <SplashScreen />;
  }

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack initialRouteName={isLoggedIn ? '(tabs)' : 'signIn'}>
        <Stack.Screen name="signIn" options={{ headerShown: false }} />
        <Stack.Screen name="signUp" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="patipuanaktar" options={{ headerShown: false }} />
        <Stack.Screen name="news-detail" options={{ headerShown: false }} />
        <Stack.Screen name="+not-found" />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
