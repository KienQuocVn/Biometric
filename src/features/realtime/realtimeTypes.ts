export type RealtimeEventType =
    | "chat.message"
    | "presence.joined"
    | "presence.left"
    | "call.ready"
    | "call.offer"
    | "call.answer"
    | "call.ice_candidate"
    | "call.end";

export type RealtimeEnvelope<TPayload = unknown> = {
    type: RealtimeEventType;
    roomId: string;
    senderId: string;
    targetId?: string;
    payload: TPayload;
    createdAt: string;
};

export type ChatMessagePayload = {
    messageId: string;
    content: string;
    senderName: string;
};

export type PresencePayload = {
    userId: string;
    displayName: string;
};

export type CallOfferPayload = {
    sdp: string;
};

export type CallAnswerPayload = {
    sdp: string;
};

export type CallIceCandidatePayload = {
    candidate: unknown;
};