import { Platform } from "react-native";

export const shadows = {
    card: Platform.select({
        ios: {
            shadowColor: "#000000",
            shadowOpacity: 0.2,
            shadowRadius: 12,
            shadowOffset: {
                width: 0,
                height: 8,
            },
        },
        android: {
            elevation: 4,
        },
        default: {},
    }),
} as const