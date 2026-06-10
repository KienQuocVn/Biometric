import { router } from "expo-router";
import { StyleSheet, View } from "react-native";
import { AppButton } from "../src/components/ui/AppButton";
import { AppCard } from "../src/components/ui/AppCard";
import { AppText } from "../src/components/ui/AppText";
import { Screen } from "../src/components/ui/Screen";
import { clearDemoSession } from "../src/services/secureSessionService";
import { colors, spacing } from "../src/theme";

export default function HomeScreen() {
  async function handleLogout() {
    await clearDemoSession();
    router.replace("/auth/mock-login");
  }

  return (
    <Screen scroll>
      <View style={styles.header}>
        <AppText variant="title">Communication Hub</AppText>

        <AppText
          variant="body"
          color={colors.textMuted}
          style={styles.subtitle}>
          Bạn đã mở khóa thành công bằng biometric. Bây giờ app sẽ tập trung vào
          trải nghiệm chat và video call.
        </AppText>
      </View>

      <AppCard style={styles.featureCard}>
        <View style={styles.featureIcon}>
          <AppText variant="title" center>
            💬
          </AppText>
        </View>

        <AppText variant="subtitle" style={styles.featureTitle}>
          Demo Chat Room
        </AppText>

        <AppText
          variant="body"
          color={colors.textMuted}
          style={styles.featureDescription}>
          Giao diện chat local dùng mock data. Có message bubble, sender,
          timestamp và input để gửi tin nhắn giả lập.
        </AppText>

        <AppButton
          title="Mở Chat"
          onPress={() => router.push("/chat/demo-room")}
        />
      </AppCard>

      <AppCard style={styles.featureCard}>
        <View style={styles.featureIcon}>
          <AppText variant="title" center>
            📹
          </AppText>
        </View>

        <AppText variant="subtitle" style={styles.featureTitle}>
          Video Call Demo
        </AppText>

        <AppText
          variant="body"
          color={colors.textMuted}
          style={styles.featureDescription}>
          Giao diện video call trước. Có preview area, participant tiles, mute,
          camera và end call controls. Chưa dùng WebRTC thật.
        </AppText>

        <AppButton
          title="Mở Video Call"
          onPress={() => router.push("/call/demo-room")}
        />
      </AppCard>

      <AppCard style={styles.infoCard}>
        <AppText variant="subtitle" style={styles.featureTitle}>
          MVP Status
        </AppText>

        <InfoRow label="Biometric Auth" value="Done" />
        <InfoRow label="Chat UI" value="Local Demo" />
        <InfoRow label="Video Call UI" value="Local Demo" />
        <InfoRow label="Backend" value="Skipped" />
      </AppCard>

      <AppButton
        title="Logout"
        variant="danger"
        onPress={handleLogout}
        style={styles.logoutButton}
      />
    </Screen>
  );
}

type InfoRowProps = {
  label: string;
  value: string;
};

function InfoRow({ label, value }: InfoRowProps) {
  return (
    <View style={styles.infoRow}>
      <AppText variant="body" color={colors.textSecondary}>
        {label}
      </AppText>

      <AppText variant="bodyStrong" color={colors.textPrimary}>
        {value}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    marginBottom: spacing.xl,
  },
  subtitle: {
    marginTop: spacing.md,
  },
  featureCard: {
    marginBottom: spacing.lg,
  },
  featureIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#1E293B",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.lg,
  },
  featureTitle: {
    marginBottom: spacing.sm,
  },
  featureDescription: {
    marginBottom: spacing.xl,
  },
  infoCard: {
    marginBottom: spacing.lg,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  logoutButton: {
    marginTop: spacing.sm,
    marginBottom: spacing.xl,
  },
});
