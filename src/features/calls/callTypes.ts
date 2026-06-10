export type CallParticipant = {
    id: string;
    displayName: string;
    role: "host" | "guest";
    isMuted: boolean;
    isVideoEnabled: boolean;
};