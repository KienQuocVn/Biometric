import { View, Text, ActivityIndicator } from "react-native";
import { useEffect, useState } from "react";
import { router } from "expo-router";
import { getAuthToken } from "@/src/services/secureSessionService";
import { LoadingState } from "@/src/components/ui/LoadingState";

export default function HomeScreen() {
  const [checking, setChecking] = useState(true);
  useEffect(() => {
    async function bootstrap() {
      const token = await getAuthToken();
      if (token) {
        router.replace("/auth/biometric-unlock");
      } else {
        router.replace("/auth/mock-login");
      }
      setChecking(false);
    }
    bootstrap();
  }, []);
  if (!checking) {
    return null;
  }

  return <LoadingState message="Đang kiểm tra phiên đăng nhập..." />;
}
