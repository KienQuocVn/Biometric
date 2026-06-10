import { CallParticipant } from "./callTypes";

export const mockParticipants: CallParticipant[] = [
    {
        id: "user_demo_001",
        displayName: "You",
        role: "host",
        isMuted: false,
        isVideoEnabled: true,
    },
    {
        id: "user_demo_guest",
        displayName: "Demo Guest",
        role: "guest",
        isMuted: true,
        isVideoEnabled: true,
    },
];