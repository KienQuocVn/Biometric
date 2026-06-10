import type { ReactNode } from "react";
import type { PressableProps, ViewStyle } from "react-native";
import { ActivityIndicator, Pressable, StyleSheet } from "react-native";
import { colors, radius, spacing } from "../../theme";
import { AppText } from "./AppText";

type AppButtonVariant = "primary" | "danger" | "outline" | "ghost";

type AppButtonProps = PressableProps & {
  title: string;
  variant?: AppButtonVariant;
  loading?: boolean;
  disabled?: boolean;
  leftIcon?: ReactNode;
  style?: ViewStyle;
};

export function AppButton({
  title,
  variant = "primary",
  loading = false,
  disabled = false,
  leftIcon,
  style,
  ...props
}: AppButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <Pressable
      {...props}
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.base,
        getButtonStyle(variant),
        pressed && !isDisabled ? getPressedStyle(variant) : null,
        isDisabled ? styles.disabled : null,
        style,
      ]}>
      {loading ? (
        <ActivityIndicator
          color={variant === "outline" ? colors.textPrimary : "#FFFFFF"}
        />
      ) : (
        <>
          {leftIcon}
          <AppText
            variant="bodyStrong"
            color={
              variant === "outline" || variant === "ghost"
                ? colors.textPrimary
                : "#FFFFFF"
            }>
            {title}
          </AppText>
        </>
      )}
    </Pressable>
  );
}

function getButtonStyle(variant: AppButtonVariant): ViewStyle {
  switch (variant) {
    case "danger":
      return {
        backgroundColor: colors.danger,
      };
    case "outline":
      return {
        backgroundColor: "transparent",
        borderWidth: 1,
        borderColor: "#334155",
      };
    case "ghost":
      return {
        backgroundColor: "transparent",
      };
    case "primary":
    default:
      return {
        backgroundColor: colors.primary,
      };
  }
}

function getPressedStyle(variant: AppButtonVariant): ViewStyle {
  switch (variant) {
    case "danger":
      return {
        backgroundColor: colors.dangerPressed,
      };
    case "outline":
      return {
        backgroundColor: "#1E293B",
      };
    case "ghost":
      return {
        backgroundColor: "#0F172A",
      };
    case "primary":
    default:
      return {
        backgroundColor: colors.primaryPressed,
      };
  }
}

const styles = StyleSheet.create({
  base: {
    minHeight: 54,
    borderRadius: radius.lg,
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.lg,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: spacing.sm,
  },
  disabled: {
    backgroundColor: colors.disabled,
    borderColor: colors.disabled,
  },
});
