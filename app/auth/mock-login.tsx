import { View, Text, Pressable, StyleSheet } from "react-native";
import React from "react";
import { saveDemoSession } from "@/src/services/secureSessionService";
import { router } from "expo-router";
import { Screen } from "@/src/components/ui/Screen";
import { AppText } from "@/src/components/ui/AppText";
import { colors, spacing } from "@/src/theme";
import { AppCard } from "@/src/components/ui/AppCard";
import { AppButton } from "@/src/components/ui/AppButton";

export default function MockLoginScreen() {
  async function handleMockLogin() {
    await saveDemoSession();
    router.replace("/auth/biometric-unlock");
  }
  return (
    <Screen center>
      <AppText variant="title" style={styles.title}>
        Biometric Mobile
      </AppText>

      <AppText
        variant="body"
        color={colors.textMuted}
        style={styles.description}>
        Đây là màn hình đăng nhập giả để test biometric trước. Sau này phần này
        có thể được thay bằng backend khi cần.
      </AppText>

      <AppCard style={styles.card}>
        <AppText variant="subtitle" style={styles.cardTitle}>
          Local Demo Session
        </AppText>

        <AppText
          variant="body"
          color={colors.textMuted}
          style={styles.cardText}>
          App sẽ lưu một session giả bằng SecureStore, sau đó yêu cầu mở khóa
          bằng FaceID, gương mặt hoặc vân tay.
        </AppText>

        <AppButton title="Demo Login" onPress={handleMockLogin} />
      </AppCard>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    marginBottom: spacing.md,
  },
  description: {
    marginBottom: spacing.xl,
  },
  card: {
    gap: spacing.lg,
  },
  cardTitle: {
    marginBottom: spacing.xs,
  },
  cardText: {
    marginBottom: spacing.sm,
  },
});
