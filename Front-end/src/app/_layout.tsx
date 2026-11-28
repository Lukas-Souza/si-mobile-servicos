import { Stack } from "expo-router";
import "react-native-reanimated";
import { AuthProvider } from "@/src/contexts/auth-context";
import { DashboardDataProvider } from "@/src/contexts/dashboard-data-context";

export default function RootLayout() {
  return (
    <AuthProvider>
      <DashboardDataProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="login" options={{ headerShown: false }} />
          <Stack.Screen name="register" options={{ headerShown: false }} />
          <Stack.Screen name="dashboard-details" />
        </Stack>
      </DashboardDataProvider>
    </AuthProvider>
  );
}
