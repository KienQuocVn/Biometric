import { ActivityIndicator, StyleSheet, View } from "react-native";
import { colors, spacing } from "../../theme";
import { AppText } from "./AppText";

type LoadingStateProps = {
  message?: string;
};

export function LoadingState({ message = "Đang tải..." }: LoadingStateProps) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" />
      <AppText
        variant="body"
        color={colors.textSecondary}
        center
        style={styles.message}>
        {message}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.xl,
  },
  message: {
    marginTop: spacing.lg,
  },
});
