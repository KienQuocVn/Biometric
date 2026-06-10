export type ChatMessage = {
    id: string;
    roomId: string;
    senderId: string;
    senderName: string;
    content: string;
    createdAt: string;
    isMine: boolean;
};