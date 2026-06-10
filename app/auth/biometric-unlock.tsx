import {
  View,
  Text,
  Pressable,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import React, { useEffect, useState } from "react";
import { BiometricCapability } from "@/src/features/biometric/biometricTypes";
import {
  clearDemoSession,
  getAuthToken,
} from "@/src/services/secureSessionService";
import { router } from "expo-router";
import {
  authenticateWithBiometric,
  getBiometricCapability,
} from "@/src/features/biometric/biometricService";
import { Screen } from "@/src/components/ui/Screen";
import { AppText } from "@/src/components/ui/AppText";
import { colors, spacing } from "@/src/theme";
import { AppCard } from "@/src/components/ui/AppCard";
import { AppButton } from "@/src/components/ui/AppButton";

export default function BiometricUnlockScreen() {
  const [capability, setCapability] = useState<BiometricCapability | null>(
    null,
  );
  const [error, setError] = useState<string | null>(null);
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  useEffect(() => {
    async function loadCapability() {
      const token = await getAuthToken();

      if (!token) {
        router.replace("/auth/mock-login");
        return;
      }

      const result = await getBiometricCapability();
      setCapability(result);
    }

    loadCapability();
  }, []);

  async function handleUnlock() {
    setError(null);
    setIsAuthenticating(true);

    const result = await authenticateWithBiometric();

    setIsAuthenticating(false);

    if (!result.success) {
      setError(result.error ?? "Không thể mở khóa.");
      return;
    }

    router.replace("/home");
  }

  async function handleResetSession() {
    await clearDemoSession();
    router.replace("/auth/mock-login");
  }

  return (
    <Screen center>
      <AppText variant="title" style={styles.title}>
        Mở khóa ứng dụng
      </AppText>

      <AppText
        variant="body"
        color={colors.textMuted}
        style={styles.description}>
        Dùng FaceID, nhận diện gương mặt hoặc vân tay để mở khóa phiên đăng nhập
        hiện tại.
      </AppText>

      <AppCard style={styles.card}>
        <CapabilityRow
          label="Biometric hardware"
          value={capability?.hasHardware ? "Có" : "Không"}
        />

        <CapabilityRow
          label="Đã cài biometric"
          value={capability?.isEnrolled ? "Có" : "Không"}
        />

        <CapabilityRow
          label="Hỗ trợ"
          value={
            capability?.supportedTypes.length
              ? capability.supportedTypes.join(", ")
              : "Chưa xác định"
          }
        />
      </AppCard>

      {error ? (
        <AppText variant="caption" color={colors.error} style={styles.error}>
          {error}
        </AppText>
      ) : null}

      <AppButton
        title="Mở khóa bằng biometric"
        onPress={handleUnlock}
        loading={isAuthenticating}
        style={styles.primaryButton}
      />

      <AppButton
        title="Reset demo session"
        variant="outline"
        onPress={handleResetSession}
      />
    </Screen>
  );
}

type CapabilityRowProps = {
  label: string;
  value: string;
};

function CapabilityRow({ label, value }: CapabilityRowProps) {
  return (
    <AppText variant="body" color={colors.textSecondary} style={styles.row}>
      {label}:{" "}
      <AppText variant="bodyStrong" color={colors.textPrimary}>
        {value}
      </AppText>
    </AppText>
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
    marginBottom: spacing.xl,
  },
  row: {
    marginBottom: spacing.sm,
  },
  error: {
    marginBottom: spacing.lg,
  },
  primaryButton: {
    marginBottom: spacing.md,
  },
});
