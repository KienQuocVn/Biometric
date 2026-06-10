import { router } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AppText } from "../../src/components/ui/AppText";
import type { CallParticipant } from "../../src/features/calls/callTypes";
import { mockParticipants } from "../../src/features/calls/mockParticipants";
import { colors, radius, spacing } from "../../src/theme";
import { ChatMessage } from "@/src/features/chat/chatTypes";

export default function DemoVideoCallScreen() {
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoEnabled, setIsVideoEnabled] = useState(true);
  const [isSpeakerEnabled, setIsSpeakerEnabled] = useState(true);

  function handleEndCall() {
    router.replace("/home");
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <AppText variant="subtitle">Demo Video Call</AppText>

        <AppText variant="caption" color={colors.textMuted}>
          UI demo only — chưa dùng camera/WebRTC thật
        </AppText>
      </View>

      <View style={styles.content}>
        <View style={styles.mainVideoPanel}>
          <AppText variant="title" center>
            {isVideoEnabled ? "📹" : "🚫"}
          </AppText>

          <AppText variant="subtitle" center style={styles.previewTitle}>
            {isVideoEnabled ? "Local Video Preview" : "Camera Off"}
          </AppText>

          <AppText
            variant="body"
            color={colors.textMuted}
            center
            style={styles.previewText}>
            Đây là khu vực preview video. Sau này có thể thay bằng camera thật
            hoặc WebRTC video stream.
          </AppText>
        </View>

        <View style={styles.participantGrid}>
          {mockParticipants.map((participant) => (
            <ParticipantTile
              key={participant.id}
              participant={
                participant.id === "user_demo_001"
                  ? {
                      ...participant,
                      isMuted,
                      isVideoEnabled,
                    }
                  : participant
              }
            />
          ))}
        </View>
      </View>

      <View style={styles.controls}>
        <CallControlButton
          label={isMuted ? "Unmute" : "Mute"}
          icon={isMuted ? "🔇" : "🎙️"}
          active={isMuted}
          onPress={() => setIsMuted((current) => !current)}
        />

        <CallControlButton
          label={isVideoEnabled ? "Camera" : "Camera Off"}
          icon={isVideoEnabled ? "📹" : "🚫"}
          active={!isVideoEnabled}
          onPress={() => setIsVideoEnabled((current) => !current)}
        />

        <CallControlButton
          label={isSpeakerEnabled ? "Speaker" : "Phone"}
          icon={isSpeakerEnabled ? "🔊" : "📱"}
          active={isSpeakerEnabled}
          onPress={() => setIsSpeakerEnabled((current) => !current)}
        />

        <Pressable
          onPress={handleEndCall}
          style={({ pressed }) => [
            styles.endCallButton,
            pressed ? styles.endCallButtonPressed : null,
          ]}>
          <AppText variant="bodyStrong">Kết thúc</AppText>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

type MessageBubbleProps = {
  message: ChatMessage;
};

type ParticipantTileProps = {
  participant: CallParticipant;
};

function ParticipantTile({ participant }: ParticipantTileProps) {
  return (
    <View style={styles.participantTile}>
      <View style={styles.avatarCircle}>
        <AppText variant="subtitle" center>
          {participant.displayName.charAt(0)}
        </AppText>
      </View>

      <AppText variant="captionStrong" center style={styles.participantName}>
        {participant.displayName}
      </AppText>

      <AppText variant="caption" color={colors.textMuted} center>
        {participant.role === "host" ? "Host" : "Guest"}
      </AppText>

      <View style={styles.statusRow}>
        <AppText variant="caption" color={colors.textMuted}>
          {participant.isMuted ? "Muted" : "Mic On"}
        </AppText>

        <AppText variant="caption" color={colors.textMuted}>
          {participant.isVideoEnabled ? "Video On" : "Video Off"}
        </AppText>
      </View>
    </View>
  );
}

type CallControlButtonProps = {
  label: string;
  icon: string;
  active?: boolean;
  onPress: () => void;
};

function CallControlButton({
  label,
  icon,
  active = false,
  onPress,
}: CallControlButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.controlButton,
        active ? styles.controlButtonActive : null,
        pressed ? styles.controlButtonPressed : null,
      ]}>
      <AppText variant="subtitle" center>
        {icon}
      </AppText>

      <AppText variant="caption" color={colors.textSecondary} center>
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.surface,
  },
  content: {
    flex: 1,
    padding: spacing.xl,
  },
  mainVideoPanel: {
    flex: 1,
    minHeight: 280,
    borderRadius: radius["2xl"],
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: "#020617",
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.xl,
    marginBottom: spacing.lg,
  },
  previewTitle: {
    marginTop: spacing.lg,
  },
  previewText: {
    marginTop: spacing.sm,
  },
  participantGrid: {
    flexDirection: "row",
    gap: spacing.md,
  },
  participantTile: {
    flex: 1,
    borderRadius: radius.xl,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    alignItems: "center",
  },
  avatarCircle: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: "#1E293B",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.sm,
  },
  participantName: {
    marginBottom: spacing.xs,
  },
  statusRow: {
    marginTop: spacing.sm,
    gap: spacing.xs,
  },
  controls: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    padding: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.surface,
  },
  controlButton: {
    flex: 1,
    minHeight: 70,
    borderRadius: radius.lg,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.sm,
  },
  controlButtonActive: {
    borderColor: colors.primary,
  },
  controlButtonPressed: {
    backgroundColor: "#1E293B",
  },
  endCallButton: {
    flex: 1,
    minHeight: 70,
    borderRadius: radius.lg,
    backgroundColor: colors.danger,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.sm,
  },
  endCallButtonPressed: {
    backgroundColor: colors.dangerPressed,
  },
});
