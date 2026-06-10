import type { ChatMessage } from "./chatTypes";

export const DEMO_ROOM_ID = "demo-room-001";

export const mockMessages: ChatMessage[] = [
    {
        id: "msg_001",
        roomId: DEMO_ROOM_ID,
        senderId: "user_demo_mentor",
        senderName: "Demo Mentor",
        content: "Chào mừng bạn đến với phòng chat demo.",
        createdAt: new Date(Date.now() - 1000 * 60 * 8).toISOString(),
        isMine: false,
    },
    {
        id: "msg_002",
        roomId: DEMO_ROOM_ID,
        senderId: "user_demo_001",
        senderName: "You",
        content: "Biometric unlock đã hoạt động rất tốt.",
        createdAt: new Date(Date.now() - 1000 * 60 * 6).toISOString(),
        isMine: true,
    },
    {
        id: "msg_003",
        roomId: DEMO_ROOM_ID,
        senderId: "user_demo_mentor",
        senderName: "Demo Mentor",
        content:
            "Bây giờ ta có thể xây UI chat và video call trước khi cần backend.",
        createdAt: new Date(Date.now() - 1000 * 60 * 4).toISOString(),
        isMine: false,
    },
];