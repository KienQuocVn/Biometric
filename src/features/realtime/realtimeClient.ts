import { REALTIME_CONFIG } from "../../config/realtimeConfig";
import type { RealtimeEnvelope } from "./realtimeTypes";

type RealtimeListener = (event: RealtimeEnvelope) => void;

export type RealtimeClientOptions = {
    roomId: string;
    userId: string;
    displayName: string;
};

export class RealtimeClient {
    private socket: WebSocket | null = null;
    private listeners = new Set<RealtimeListener>();

    connect(options: RealtimeClientOptions) {
        const encodedDisplayName = encodeURIComponent(options.displayName);

        const url =
            `${REALTIME_CONFIG.wsBaseUrl}` +
            `?roomId=${options.roomId}` +
            `&userId=${options.userId}` +
            `&displayName=${encodedDisplayName}`;

        this.socket = new WebSocket(url);

        this.socket.onopen = () => {
            console.log("Realtime connected");
        };

        this.socket.onmessage = (message) => {
            try {
                const event = JSON.parse(message.data) as RealtimeEnvelope;
                this.listeners.forEach((listener) => listener(event));
            } catch (error) {
                console.log("Invalid realtime message", error);
            }
        };

        this.socket.onerror = (error) => {
            console.log("Realtime error", error);
        };

        this.socket.onclose = () => {
            console.log("Realtime disconnected");
        };
    }

    send<TPayload>(event: Omit<RealtimeEnvelope<TPayload>, "createdAt">) {
        if (!this.socket || this.socket.readyState !== WebSocket.OPEN) {
            console.log("Realtime socket is not open");
            return;
        }

        this.socket.send(
            JSON.stringify({
                ...event,
                createdAt: new Date().toISOString(),
            }),
        );
    }

    subscribe(listener: RealtimeListener) {
        this.listeners.add(listener);

        return () => {
            this.listeners.delete(listener);
        };
    }

    disconnect() {
        this.socket?.close();
        this.socket = null;
        this.listeners.clear();
    }
}