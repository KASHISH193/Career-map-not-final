export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  receiverId: string;
  content: string;
  timestamp: Date;
  type: 'text' | 'image' | 'file';
  status?: 'sent' | 'delivered' | 'read';
}

export interface ChatRoom {
  id: string;
  participants: string[];
  messages: ChatMessage[];
  lastActivity: Date;
  unreadCount?: number;
}

export interface TypingIndicator {
  userId: string;
  isTyping: boolean;
}

export interface ChatUser {
  id: string;
  name: string;
  avatar: string;
  isOnline: boolean;
  lastSeen?: Date;
}

export interface ConnectResponse {
  success: boolean;
  roomId: string;
  participant: ChatUser;
}
