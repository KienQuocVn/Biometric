import { colors } from "@/src/theme";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.textPrimary,
        headerTitleStyle: { fontWeight: "700" },
        contentStyle: { backgroundColor: colors.background },
      }}>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="auth/mock-login" options={{ title: "Demo Login" }} />
      <Stack.Screen
        name="auth/biometric-unlock"
        options={{ title: "Biometric Unlock", headerBackVisible: false }}
      />
      <Stack.Screen
        name="home"
        options={{ title: "Communication Hub", headerBackVisible: false }}
      />
      <Stack.Screen
        name="chat/demo-room"
        options={{
          title: "Demo Chat",
        }}
      />
      
      <Stack.Screen
        name="call/demo-room"
        options={{
          title: "Video Call",
        }}
      />
    </Stack>
  );
}
