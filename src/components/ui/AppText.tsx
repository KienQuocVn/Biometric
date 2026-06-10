import type { ReactNode } from "react";
import type { TextProps, TextStyle } from "react-native";
import { Text } from "react-native";
import { colors, typography } from "../../theme";

type AppTextVariant =
  | "title"
  | "subtitle"
  | "body"
  | "bodyStrong"
  | "caption"
  | "captionStrong";

type AppTextProps = TextProps & {
  children: ReactNode;
  variant?: AppTextVariant;
  color?: string;
  center?: boolean;
  weight?: TextStyle["fontWeight"];
};

export function AppText({
  children,
  variant = "body",
  color = colors.textPrimary,
  center = false,
  weight,
  style,
  ...props
}: AppTextProps) {
  return (
    <Text
      {...props}
      style={[
        typography[variant],
        {
          color,
          textAlign: center ? "center" : "left",
        },
        weight ? { fontWeight: weight } : null,
        style,
      ]}>
      {children}
    </Text>
  );
}
