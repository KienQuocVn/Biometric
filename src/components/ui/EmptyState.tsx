import { StyleSheet, View } from "react-native";
import { colors, spacing } from "../../theme";
import { AppText } from "./AppText";

type EmptyStateProps = {
  title: string;
  message?: string;
};

export function EmptyState({ title, message }: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <AppText variant="subtitle" center>
        {title}
      </AppText>

      {message ? (
        <AppText
          variant="body"
          color={colors.textMuted}
          center
          style={styles.message}>
          {message}
        </AppText>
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
});
