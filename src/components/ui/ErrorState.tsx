import { StyleSheet, View } from "react-native";
import { colors, spacing } from "../../theme";
import { AppButton } from "./AppButton";
import { AppText } from "./AppText";

type ErrorStateProps = {
  title?: string;
  message: string;
  actionTitle?: string;
  onAction?: () => void;
};

export function ErrorState({
  title = "Có lỗi xảy ra",
  message,
  actionTitle,
  onAction,
}: ErrorStateProps) {
  return (
    <View style={styles.container}>
      <AppText variant="subtitle" center>
        {title}
      </AppText>

      <AppText
        variant="body"
        color={colors.textMuted}
        center
        style={styles.message}>
        {message}
      </AppText>

      {actionTitle && onAction ? (
        <AppButton
          title={actionTitle}
          onPress={onAction}
          style={styles.button}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: spacing.xl,
    alignItems: "center",
    justifyContent: "center",
  },
  message: {
    marginTop: spacing.sm,
  },
  button: {
    marginTop: spacing.xl,
    alignSelf: "stretch",
  },
});
