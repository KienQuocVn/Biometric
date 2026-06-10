import * as LocalAuthentication from 'expo-local-authentication';
import { BiometricAuthResult, BiometricCapability } from './biometricTypes';
import { Platform } from 'react-native';

function mapAuthenticationType(
    type: LocalAuthentication.AuthenticationType,
): string {
    switch (type) {
        case LocalAuthentication.AuthenticationType.FINGERPRINT:
            return "Fingerprint";
        case LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION:
            return "Facial Recognition";
        case LocalAuthentication.AuthenticationType.IRIS:
            return "Iris";
        default:
            return "Unknown";
    }
}

export async function getBiometricCapability(): Promise<BiometricCapability> {
    const hasHardware = await LocalAuthentication.hasHardwareAsync();
    const isEnrolled = await LocalAuthentication.isEnrolledAsync();
    const supportedAuthenticationTypes =
        await LocalAuthentication.supportedAuthenticationTypesAsync();

    return {
        hasHardware,
        isEnrolled,
        supportedTypes: supportedAuthenticationTypes.map(mapAuthenticationType),
    };
}

export async function authenticateWithBiometric(): Promise<BiometricAuthResult> {
    const hasHardware = await LocalAuthentication.hasHardwareAsync();

    if (!hasHardware) {
        return {
            success: false,
            error: "Thiết bị này không có phần cứng biometric.",
        };
    }

    const isEnrolled = await LocalAuthentication.isEnrolledAsync();

    if (!isEnrolled) {
        return {
            success: false,
            error: "Thiết bị chưa cài đặt FaceID, gương mặt hoặc vân tay.",
        };
    }

    const result = await LocalAuthentication.authenticateAsync({
        promptMessage: "Mở khóa ứng dụng",
        cancelLabel: "Hủy",
        fallbackLabel: "Dùng mật mã",
        disableDeviceFallback: false,
        biometricsSecurityLevel: Platform.OS === "android" ? "weak" : undefined,
    });

    if (result.success) {
        return {
            success: true,
        };
    }

    return {
        success: false,
        error: mapAuthenticationError(result.error),
    };
}

function mapAuthenticationError(error?: string): string {
    switch (error) {
        case "not_enrolled":
            return "Thiết bị chưa cài biometric.";
        case "user_cancel":
            return "Người dùng đã hủy xác thực.";
        case "system_cancel":
            return "Hệ thống đã hủy xác thực.";
        case "lockout":
            return "Biometric đang bị khóa do thử sai quá nhiều lần.";
        case "authentication_failed":
            return "Xác thực không thành công.";
        case "passcode_not_set":
            return "Thiết bị chưa cài mật mã.";
        case "not_available":
            return "Biometric không khả dụng trên thiết bị này.";
        default:
            return "Không thể xác thực biometric.";
    }
}