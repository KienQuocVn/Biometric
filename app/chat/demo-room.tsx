import { useRef, useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AppText } from "../../src/components/ui/AppText";
import type { ChatMessage } from "../../src/features/chat/chatTypes";
import {
  DEMO_ROOM_ID,
  mockMessages,
} from "../../src/features/chat/mockMessages";
import { colors, radius, spacing } from "../../src/theme";

export default function DemoChatRoomScreen() {
  const [messages, setMessages] = useState<ChatMessage[]>(mockMessages);
  const [inputValue, setInputValue] = useState("");
  const listRef = useRef<FlatList<ChatMessage>>(null);

  function handleSendMessage() {
    const trimmedValue = inputValue.trim();

    if (!trimmedValue) {
      return;
    }

    const newMessage: ChatMessage = {
      id: `msg_${Date.now()}`,
      roomId: DEMO_ROOM_ID,
      senderId: "user_demo_001",
      senderName: "You",
      content: trimmedValue,
      createdAt: new Date().toISOString(),
      isMine: true,
    };

    setMessages((currentMessages) => [...currentMessages, newMessage]);
    setInputValue("");

    setTimeout(() => {
      listRef.current?.scrollToEnd({ animated: true });
    }, 50);
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={90}>
        <View style={styles.header}>
          <AppText variant="subtitle">Demo Room</AppText>

          <AppText variant="caption" color={colors.textMuted}>
            Local chat only — chưa dùng backend realtime
          </AppText>
        </View>

        <FlatList
          ref={listRef}
          data={messages}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.messageList}
          renderItem={({ item }) => <MessageBubble message={item} />}
          onContentSizeChange={() => {
            listRef.current?.scrollToEnd({ animated: true });
          }}
        />

        <View style={styles.inputBar}>
          <TextInput
            value={inputValue}
            onChangeText={setInputValue}
            placeholder="Nhập tin nhắn..."
            placeholderTextColor={colors.textMuted}
            multiline
            style={styles.input}
          />

          <Pressable
            onPress={handleSendMessage}
            style={({ pressed }) => [
              styles.sendButton,
              pressed ? styles.sendButtonPressed : null,
            ]}>
            <AppText variant="bodyStrong">Gửi</AppText>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

type MessageBubbleProps = {
  message: ChatMessage;
};

function MessageBubble({ message }: MessageBubbleProps) {
  return (
    <View
      style={[
        styles.messageRow,
        message.isMine ? styles.myMessageRow : styles.otherMessageRow,
      ]}>
      <View
        style={[
          styles.messageBubble,
          message.isMine ? styles.myBubble : styles.otherBubble,
        ]}>
        {!message.isMine ? (
          <AppText variant="captionStrong" color={colors.textSecondary}>
            {message.senderName}
          </AppText>
        ) : null}

        <AppText
          variant="body"
          color={colors.textPrimary}
          style={styles.messageText}>
          {message.content}
        </AppText>

        <AppText
          variant="caption"
          color={message.isMine ? "#DBEAFE" : colors.textMuted}
          style={styles.timestamp}>
          {formatTime(message.createdAt)}
        </AppText>
      </View>
    </View>
  );
}

function formatTime(value: string): string {
  const date = new Date(value);

  return date.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  keyboardView: {
    flex: 1,
  },
  header: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.surface,
  },
  messageList: {
    padding: spacing.xl,
    gap: spacing.md,
  },
  messageRow: {
    flexDirection: "row",
  },
  myMessageRow: {
    justifyContent: "flex-end",
  },
  otherMessageRow: {
    justifyContent: "flex-start",
  },
  messageBubble: {
    maxWidth: "82%",
    borderRadius: radius.xl,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  myBubble: {
    backgroundColor: colors.primary,
    borderBottomRightRadius: radius.sm,
  },
  otherBubble: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderBottomLeftRadius: radius.sm,
  },
  messageText: {
    marginTop: spacing.xs,
  },
  timestamp: {
    marginTop: spacing.xs,
    alignSelf: "flex-end",
  },
  inputBar: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: spacing.md,
    padding: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.surface,
  },
  input: {
    flex: 1,
    minHeight: 48,
    maxHeight: 120,
    borderRadius: radius.lg,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    color: colors.textPrimary,
    fontSize: 16,
    lineHeight: 22,
  },
  sendButton: {
    minHeight: 48,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  sendButtonPressed: {
    backgroundColor: colors.primaryPressed,
  },
});
