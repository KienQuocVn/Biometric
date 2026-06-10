import * as SecureStore from 'expo-secure-store';
import { STORAGE_KEYS } from '../constants/storageKeys';

export type DemoUserProfile = {
    id: string;
    email: string;
    displayName: string;
};

export async function saveDemoSession(): Promise<void> {
    const demoToken = "958080a4428a1859866c1ad6b4d712b3";

    const demoUser: DemoUserProfile = {
        id: "user_demo_001",
        email: "mario@gmail.com",
        displayName: "Mario",
    };

    await SecureStore.setItemAsync(STORAGE_KEYS.authToken, demoToken);
    await SecureStore.setItemAsync(
        STORAGE_KEYS.userProfile,
        JSON.stringify(demoUser),
    );
}

export async function getAuthToken(): Promise<string | null> {
    return SecureStore.getItemAsync(STORAGE_KEYS.authToken);
}

export async function getDemoUserProfile(): Promise<DemoUserProfile | null> {
    const value = await SecureStore.getItemAsync(STORAGE_KEYS.userProfile);

    if (!value) {
        return null;
    }

    try {
        return JSON.parse(value) as DemoUserProfile;
    } catch {
        return null;
    }
}

export async function clearDemoSession(): Promise<void> {
    await SecureStore.deleteItemAsync(STORAGE_KEYS.authToken);
    await SecureStore.deleteItemAsync(STORAGE_KEYS.userProfile);
}