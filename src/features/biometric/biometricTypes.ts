export type BiometricCapability = {
    hasHardware: boolean;
    isEnrolled: boolean;
    supportedTypes: string[];
};

export type BiometricAuthResult = {
    success: boolean;
    error?: string;
};